const customers = [
    { customerId: "c1", name: "Thomas Fankhauser", email: "fankhauser@example.com", phoneNumber: "123456789", address: "Musterstraße 1, 12345 Musterstadt" },
    { customerId: "c2", name: "Yasin Atabey", email: "yatabey@example.com", phoneNumber: "987654321", address: "Beispielweg 2, 56789 Beispieldorf" }
];

const restaurants = [
    { restaurantId: "r1", name: "La Spaghetti", address: "Hauptstraße 5", cuisineType: "Italian" },
	{ restaurantId: "r2", name: "Naruto Goku Sushi", address: "Max-Planck-Straße 39", cuisineType: "Asian" }
];

const orders = [
    { orderId: 1, customerId: "c1", restaurantId: "r1", totalPrice: 25.50, status: "open", orderDate: "2024-03-25T10:00:00Z" },
    { orderId: 2, customerId: "c2", restaurantId: "r2", totalPrice: 18.75, status: "completed", orderDate: "2024-03-24T15:30:00Z" }
];

const orderItems = [
  { orderItemId: "oi1", orderId: 1, ingredientId: "i1", quantity: 2 },
  { orderItemId: "oi2", orderId: 2, ingredientId: "i2", quantity: 1 }
];

const deliveryPersons = [
  { deliveryPersonId: 1, orderId: 1, name: "Andreas Heil", phoneNumber: "5551234" },
  { deliveryPersonId: 2, orderId: 2, name: "Jörg Winckler", phoneNumber: "5555678" }
];

const ingredients = [
  { ingredientId: "i1", name: "Tomato Sauce", itemPrice: 1.50, restaurantId: "r1", category: "Sauce" },
  { ingredientId: "i2", name: "Salmon", itemPrice: 5.00, restaurantId: "r2", category: "Fish" }
];

module.exports = {
  customers,
  orders,
  restaurants,
  orderItems,
  deliveryPersons,
  ingredients
};