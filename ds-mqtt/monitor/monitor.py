import time
import json
from collections import defaultdict
import paho.mqtt.client as mqtt
import os

BROKER = os.getenv("EMQX_HOST", "emqx")
TH_HR = 120      # bpm threshold (high)
TH_HR_LOW = 50   # bpm threshold (low)
TH_SPO2 = 90     # percent threshold
TIMEOUT = 30     # seconds before offline alert

last_seen = defaultdict(lambda: {"hr": None, "spo2": None, "ts": time.time()})

def on_message(client, userdata, msg):
    topic = msg.topic
    payload = json.loads(msg.payload)
    dev = topic.split("/")[1]
    now = payload.get("time", int(time.time()))

    if topic.endswith("/hr"):
        bpm = payload["bpm"]
        last_seen[dev].update(hr=bpm, ts=now)
        if bpm > TH_HR:
            client.publish(
                topic="alerts/critical",
                payload=json.dumps({"device_id": dev, "type": "HR_HIGH", "value": bpm, "time": now}),
                qos=2
            )
        elif bpm < TH_HR_LOW:
            client.publish(
                topic="alerts/critical",
                payload=json.dumps({"device_id": dev, "type": "HR_LOW", "value": bpm, "time": now}),
                qos=2
            )

    if topic.endswith("/spo2"):
        sp = payload["percent"]
        last_seen[dev].update(spo2=sp, ts=now)
        if sp < TH_SPO2:
            client.publish(
                topic="alerts/critical",
                payload=json.dumps({"device_id": dev, "type": "SPO2_LOW", "value": sp, "time": now}),
                qos=2
            )

    if topic == "commands/status_request":
        req = payload
        dev_req = req["device_id"]
        resp = {
            "device_id": dev_req,
            "last_hr": last_seen[dev_req]["hr"],
            "last_spo2": last_seen[dev_req]["spo2"],
            "time": last_seen[dev_req]["ts"]
        }
        client.publish(
            topic="responses/status",
            payload=json.dumps(resp),
            qos=1
        )

client = mqtt.Client(
    client_id="monitor",
    callback_api_version=mqtt.CallbackAPIVersion.VERSION2
)
client.on_message = on_message
client.connect(BROKER, 1883)
client.loop_start()

client.subscribe([
    ("data/+/hr", 1),
    ("data/+/spo2", 1),
    ("commands/status_request", 1)
])

while True:
    now = time.time()
    for dev, info in last_seen.items():
        if now - info["ts"] > TIMEOUT:
            alert = {"device_id": dev, "type": "NO_DATA", "since": int(info["ts"])}
            client.publish(
                topic="alerts/offline",
                payload=json.dumps(alert),
                qos=2
            )
            last_seen[dev]["ts"] = now
    time.sleep(TIMEOUT)
