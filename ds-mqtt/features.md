# Supported Features

### Device registration:
- Each wearable registers on startup, advertising it's patient ID.
### Periodic data publishing:
- Wearables send HR (heart rate) and SpO2 (oxygen levels) every 10 seconds.
### Heartbeat:
- If a device fails to publish for a specified amount of time, the monitor raises an "offline" alert.
### Threshold alerts:
- If HR or SpO2 crosses critical bounds, the monitor publishes a high-priority alert.
### On-demand status:
- A client can request the latest vitals of any patient.
### Alerts dispatch:
- Alerts are published to a dedicated topic so that a dashboard can pick them up.

<br></br>
<br></br>

# Messages and their Topics

| Topic                       | Direction                 | Payload                                                                                     | Description                                               |
| --------------------------- | ------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| commands/register         | device -> monitor          | { "device_id":"wearable-A12", "patient_id":"pat-42" }                                              | Device announces itself                                   |
| data/<device_id>/hr       | device -> monitor          | { "time": 1684700000, "bpm": 85 }                                                                  | Heart-rate reading                                        |
| data/<device_id>/spo2     | device -> monitor          | { "time": 1684700000, "percent": 97 }                                                              | Oxygen saturation reading                                 |
| commands/status_request   | any -> monitor             | { "requester":"nurse-station", "device_id":"wearable-A12" }                                        | "What's the latest vitals?"                               |
| responses/status          | monitor -> requester       | { "device_id":"wearable-A12", "last_hr":85, "last_spo2":97, "time":1684700000 }                    | Reply to status request                                   |
| alerts/critical           | monitor -> subscribers     | { "device_id":"wearable-A12", "type":"HR_HIGH","value":125,"time":1684700123 }                     | Critical-level alert                                      |
| alerts/offline            | monitor -> subscribers     | { "device_id":"wearable-A12", "type":"NO_DATA","since":1684700600 }                                | No data received since grace period                       |