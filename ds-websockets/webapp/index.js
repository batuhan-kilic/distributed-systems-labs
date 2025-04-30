const express = require('express');
const expressWs = require('express-ws');
const path = require('path');

const app = express();
expressWs(app);

app.use(express.static(path.join(__dirname)));

let orderIdCounter = 1;
const orders = {};
const orderTimeouts = {};

// Helper to format date as dd.MM.yyyy
function formatDate(date) {
    const d = String(date.getDate()).padStart(2, '0');
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const y = date.getFullYear();
    return `${d}.${m}.${y}`;
}

// WebSocket endpoint
app.ws('/socket', (ws) => {
    ws.on('message', (msg) => {
        let data;
        try {
            data = JSON.parse(msg);
        } catch (err) {
            console.error('Invalid JSON:', msg);
            return;
        }

        switch (data.type) {
            case 'place_order': {
                const id = orderIdCounter++;
                const date = formatDate(new Date());
                const order = {
                    orderId: id,
                    customerId: data.customerId,
                    items: data.items,
                    status: 'accepted',
                    orderDate: date,
                };
                orders[id] = order;

                // Send order confirmation
                ws.send(JSON.stringify({
                    type: 'order_confirmation',
                    orderId: id,
                    orderDate: date,
                }));

                // Schedule status updates
                const statuses = ['accepted', 'preparing', 'out_for_delivery', 'delivered'];
                const delays = [5000, 10000, 5000, 2000]; // ms
                let accumulated = 0;
                orderTimeouts[id] = [];

                statuses.forEach((status, idx) => {
                    accumulated += delays[idx];
                    const timeout = setTimeout(() => {
                        if (orders[id].status === 'cancelled') return;
                        orders[id].status = status;
                        ws.send(JSON.stringify({
                            type: 'order_status_update',
                            orderId: id,
                            status: status,
                            orderDate: date,
                        }));
                    }, accumulated);
                    orderTimeouts[id].push(timeout);
                });
                break;
            }

            case 'cancel_order': {
                const { orderId } = data;
                const order = orders[orderId];
                if (
                    order &&
                    order.status !== 'out_for_delivery' &&
                    order.status !== 'delivered' &&
                    order.status !== 'cancelled'
                ) {
                    orderTimeouts[orderId]?.forEach(clearTimeout);
                    order.status = 'cancelled';
                    const cancelDate = formatDate(new Date());
                    ws.send(JSON.stringify({
                        type: 'cancel_confirmation',
                        orderId: orderId,
                        status: 'cancelled',
                        orderDate: cancelDate,
                    }));
                }
                break;
            }

            case 'get_restaurant_orders': {
                const { restaurantId } = data;
                // For simplicity only one restaurant
                const openOrders = Object.values(orders).filter((o) =>
                    ['accepted', 'preparing'].includes(o.status)
                );
                ws.send(JSON.stringify({
                    type: 'restaurant_orders',
                    restaurantId: restaurantId,
                    orders: openOrders,
                }));
                break;
            }

            default:
                console.warn('Unknown message type:', data.type);
        }
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
