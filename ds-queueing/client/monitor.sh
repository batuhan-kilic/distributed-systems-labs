#!/usr/bin/env bash
# monitor.sh

RABBIT_HOST=${RABBITMQ_HOST:-rabbitmq}
RABBIT_USER=${RABBITMQ_USER:-guest}
RABBIT_PASS=${RABBITMQ_PASS:-guest}
QUEUE_NAME=${QUEUE_NAME:-orders}

echo "Starte Order-Monitor (Queue: $QUEUE_NAME @ $RABBIT_HOST)..."
while true; do
  count=$(curl -s -u "$RABBIT_USER:$RABBIT_PASS" \
    "http://$RABBIT_HOST:15672/api/queues/%2f/$QUEUE_NAME" \
    | jq '.messages_ready + .messages_unacknowledged')
  echo "$(date +'%H:%M:%S')  Offene Orders: $count"
  sleep 1
done