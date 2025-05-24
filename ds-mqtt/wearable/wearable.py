# wearable.py
import os
import time
import json
import paho.mqtt.client as mqtt

BROKER = os.getenv("EMQX_HOST", "emqx")
DEV = os.getenv("DEVICE_ID")
PAT = os.getenv("PATIENT_ID")
POLL = 5  # seconds between readings

client = mqtt.Client(
    client_id=DEV,
    callback_api_version=mqtt.CallbackAPIVersion.VERSION2
)
client.connect(BROKER, 1883)
client.loop_start()

client.publish(
    topic="commands/register",
    payload=json.dumps({"device_id": DEV, "patient_id": PAT}),
    qos=1
)

while True:
    ts = int(time.time())
    hr = 45 + int(95 * os.urandom(1)[0] / 255)
    spo2 = 85 + int(15 * os.urandom(1)[0] / 255)

    client.publish(
        topic=f"data/{DEV}/hr",
        payload=json.dumps({"time": ts, "bpm": hr}),
        qos=1
    )
    client.publish(
        topic=f"data/{DEV}/spo2",
        payload=json.dumps({"time": ts, "percent": spo2}),
        qos=1
    )

    time.sleep(POLL)