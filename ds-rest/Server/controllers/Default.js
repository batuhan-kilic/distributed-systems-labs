'use strict';

var utils = require('../utils/writer.js');

const {
  customers,
  orders,
  restaurants,
  orderItems,
  deliveryPersons,
  ingredients
} = require('../dataStore');

module.exports.getCustomers = function(req, res, next) {
  res.json(customers);
};

module.exports.createCustomer = function(req, res, next) {
  const newCustomer = req.body;
  customers.push(newCustomer);
  res.status(201).json(newCustomer);
};

module.exports.getOrders = function(req, res, next) {
  const { restaurantId, status } = req.query;
  let result = orders;
  if (restaurantId) {
    result = result.filter(o => o.restaurantId === restaurantId);
  }
  if (status) {
    result = result.filter(o => o.status.toLowerCase() === status.toLowerCase());
  }
  res.json(result);
};

module.exports.createOrder = function(req, res, next) {
  const newOrder = req.body;
  orders.push(newOrder);
  res.status(201).json(newOrder);
};

module.exports.getOrderById = function(req, res, next, orderId) {
  const id = parseInt(orderId, 10);
  const order = orders.find(o => o.orderId === id);
  if (!order) {
    return res.status(404).json({ message: 'Bestellung nicht gefunden' });
  }
  res.json(order);
};

module.exports.cancelOrder = function(req, res, next, orderId) {
  const id = parseInt(orderId, 10);
  const index = orders.findIndex(o => o.orderId === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Bestellung nicht gefunden' });
  }
  orders.splice(index, 1);
  res.status(204).send(); // 204: kein Inhalt
};

module.exports.createOrder = function createOrder(req, res, next) {
  Promise.resolve()
    .then(() => {
      const newOrder = req.body;
      orders.push(newOrder);
      res.status(201).json(newOrder);
    })
    .catch((error) => res.status(500).json({ message: error.message }));
};


module.exports.getRestaurants = function(req, res, next) {
  const { cuisineType } = req.query;
  let result = restaurants;
  if (cuisineType) {
    result = result.filter(r => 
      r.cuisineType.toLowerCase() === cuisineType.toLowerCase());
  }
  res.json(result);
};

module.exports.createRestaurant = function(req, res, next) {
  const newRestaurant = req.body;
  restaurants.push(newRestaurant);
  res.status(201).json(newRestaurant);
};
