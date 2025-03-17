const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

// "Datenbank"
let customers = [
  { customerId: "c1", name: "Thomas Frankhauser", email: "frankhauser@example.com", phoneNumber: "123456789", address: "Musterstraße 1, 12345 Musterstadt" }
];

let restaurants = [
  { restaurantId: "r1", name: "Pizza Palace", address: "Hauptstraße 10", cuisineType: "Italian" },
  { restaurantId: "r2", name: "Sushi World", address: "Marktplatz 5", cuisineType: "Japanese" }
];

let ingredent = [
  { ingredentId: "f1", name: "Margherita Pizza", itemPrice: 9.99, restaurantId: "r1", category: "Pizza" },
  { ingredentId: "f2", name: "Sushi Set", itemPrice: 14.99, restaurantId: "r2", category: "Sushi" }
];

let orders = {};
let orderCounter = 1;
let orderItems = [];

// JSON-RPC API Endpoint

app.post("/rpc", (req, res) => {
  const { jsonrpc, method, params, id } = req.body;

  if (jsonrpc !== "2.0" || !method || id === undefined) {
    return res.json({ jsonrpc: "2.0", error: { code: -32600, message: "Invalid Request" }, id: null });
  }

  let result;

  switch (method) {
    case "getRestaurants":
      result = restaurants.filter(r => (!params.location || r.address.includes(params.location)) && (!params.cuisine || r.cuisineType === params.cuisine));
      break;
    
    case "placeOrder":
      if (!params.customerId || !params.restaurantId || !params.items) {
        return res.json({ jsonrpc: "2.0", error: { code: -32602, message: "Invalid params" }, id });
      }
      let orderId = `o${orderCounter++}`;
      orders[orderId] = { orderId, ...params, status: "pending", orderDate: new Date().toISOString() };
      params.items.forEach(item => orderItems.push({ orderId, ingredentId: item.ingredentId, quantity: item.quantity }));
      result = { orderId, status: "pending", estimatedDelivery: "30 minutes" };
      break;

    case "getOpenOrdersForRestaurant":
      if (!params.restaurantId) {
        return res.json({ jsonrpc: "2.0", error: { code: -32602, message: "Invalid params" }, id });
      }
      result = Object.values(orders).filter(order => order.restaurantId === params.restaurantId && order.status === "pending");
      break;

    case "cancelOrder":
      if (!params.orderId || !orders[params.orderId]) {
        return res.json({ jsonrpc: "2.0", error: { code: -32602, message: "Order not found" }, id });
      }
      if (orders[params.orderId].status !== "pending") {
        return res.json({ jsonrpc: "2.0", error: { code: -32603, message: "Order cannot be canceled" }, id });
      }
      delete orders[params.orderId];
      result = { message: "Order canceled successfully" };
      break;

    default:
      return res.json({ jsonrpc: "2.0", error: { code: -32601, message: "Method not found" }, id });
  }

  res.json({ jsonrpc: "2.0", result, id });
});

app.listen(port, () => {
  console.log(`JSON-RPC API läuft auf http://localhost:${port}/rpc`);
});
