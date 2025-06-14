import pika, json, time

def callback(ch, method, props, body):
    order = json.loads(body)
    print(f"⚙️  Packing order {order['orderId']}")
    time.sleep(5)  # Simuliere Packdauer
    ch.basic_ack(delivery_tag=method.delivery_tag)

def main():
    conn = pika.BlockingConnection(pika.ConnectionParameters('rabbitmq'))
    ch   = conn.channel()
    ch.queue_declare(queue='orders', durable=True)
    ch.basic_qos(prefetch_count=1)
    ch.basic_consume(queue='orders', on_message_callback=callback)
    print("🚀 Waiting for orders…")
    ch.start_consuming()

if __name__ == "__main__":
    main()
