const orders = require('../index').orders;

// Liste aller Bestellungen abrufen (optional gefiltert nach Restaurant und Status)
module.exports.getOrders = function (req, res) {
    const { restaurantId, status } = req.query;
    let filteredOrders = orders;

    if (restaurantId) {
        filteredOrders = filteredOrders.filter(o => o.restaurantId === restaurantId);
    }
    if (status) {
        filteredOrders = filteredOrders.filter(o => o.status.toLowerCase() === status.toLowerCase());
    }

    res.json(filteredOrders);
};

// Neue Bestellung aufgeben
module.exports.createOrder = function (req, res) {
    const newOrder = req.body;
    orders.push(newOrder);
    res.status(201).json(newOrder);
};

// Einzelne Bestellung abrufen
module.exports.getOrderById = function (req, res) {
    const orderId = parseInt(req.params.orderId);
    const order = orders.find(o => o.orderId === orderId);

    if (!order) {
        return res.status(404).json({ message: 'Bestellung nicht gefunden' });
    }
    res.json(order);
};

// Bestellung stornieren
module.exports.cancelOrder = function (req, res) {
    const orderId = parseInt(req.params.orderId);
    const orderIndex = orders.findIndex(o => o.orderId === orderId);

    if (orderIndex === -1) {
        return res.status(404).json({ message: 'Bestellung nicht gefunden' });
    }
    orders.splice(orderIndex, 1);
    res.status(204).send();
};
