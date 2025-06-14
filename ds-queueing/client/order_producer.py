import pika, json, time, uuid

def make_connection():
    return pika.BlockingConnection(pika.ConnectionParameters('rabbitmq'))

def main():
    conn = make_connection()
    ch   = conn.channel()
    ch.queue_declare(queue='orders', durable=True)

    try:
        while True:
            order = {
                "orderId": str(uuid.uuid4()),
                "createdAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                "items": [{"sku":"BOX-XL","quantity":1},
                          {"sku":"BOX-S","quantity":1}],
                "destination": {"name":"Max Mustermann","address":"Musterstraße 1, 12345 Musterstadt", "contact": "+4901701234567"},
            }
            ch.basic_publish(
                exchange='',
                routing_key='orders',
                body=json.dumps(order),
                properties=pika.BasicProperties(delivery_mode=2)  # persistent
            )
            print(f"→ Sent order {order['orderId']}")
            time.sleep(3)
    except KeyboardInterrupt:
        conn.close()

if __name__ == "__main__":
    main()
