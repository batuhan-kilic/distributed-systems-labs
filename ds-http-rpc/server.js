// server.js
const express = require('express');
const app = express();
const port = 3000;

// Middleware um JSON zu parsen
app.use(express.json());

// Statische Daten für Restaurants und Bestellungen
let restaurants = [
  { restaurantId: "r1", name: "La Spaghetti", address: "Hauptstraße 5", cuisineType: "Italian" },
  { restaurantId: "r2", name: "Naruto Goku Sushi", address: "Max-Planck-Straße 39", cuisineType: "Asian" }
];

let orders = [
  { orderId: 1, customerId: "c1", restaurantId: "r1", totalPrice: 15.99, status: "Completed", orderDate: "2025-03-25T14:30:00.000Z" },
  { orderId: 2, customerId: "c2", restaurantId: "r2", totalPrice: 22.50, status: "Pending", orderDate: "2025-03-25T15:00:00.000Z" }
];

// Endpunkt für Restaurants
app.get('/restaurants', (req, res) => {
  res.json(restaurants);
});

// Endpunkt für Bestellungen
app.get('/orders', (req, res) => {
  res.json(orders);
});

// Server starten
app.listen(port, () => {
  console.log(`Server läuft auf http://localhost:${port}`);
});
