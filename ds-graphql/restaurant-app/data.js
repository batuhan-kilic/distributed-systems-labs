module.exports = {
  customers: [
    { customerId: "c1", name: "Fankhauser", email: "fankhauser@mail.com", phoneNumber: "123", address: "Berlin" }
  ],
  restaurants: [
    { restaurantId: "r1", name: "Pizza Palace", address: "Berlin", cuisineType: "ITALIAN" }
  ],
  ingredients: [
    { ingredientId: "i1", name: "Mozzarella", itemPrice: 1.5, restaurantId: "r1", category: "Cheese" },
    { ingredientId: "i2", name: "Tomato Sauce", itemPrice: 1.0, restaurantId: "r1", category: "Sauce" }
  ],
  orders: []
};