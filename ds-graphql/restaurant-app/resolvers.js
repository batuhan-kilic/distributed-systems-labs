const { v4: uuidv4 } = require('uuid');
const data = require('./data');

module.exports = {
  Query: {
    restaurants: (_, { location, cuisineType }) => {
      return data.restaurants.filter(r =>
        (!location || r.address.toLowerCase().includes(location.toLowerCase())) &&
        (!cuisineType || r.cuisineType === cuisineType)
      );
    },
    openOrders: (_, { restaurantId }) => {
      return data.orders.filter(order => order.restaurantId === restaurantId && order.status === 'PENDING');
    }
  },
  Mutation: {
    placeOrder: (_, { customerId, restaurantId, items }) => {
      const orderId = uuidv4();
      let totalPrice = 0;

      for (const item of items) {
        const ingredient = data.ingredients.find(i => i.ingredientId === item.ingredientId);
        if (ingredient) {
          totalPrice += ingredient.itemPrice * item.quantity;
        }
      }

      const order = {
        orderId,
        customerId,
        restaurantId,
        items,
        totalPrice,
        status: "PENDING"
      };

      data.orders.push(order);
      return order;
    },
    cancelOrder: (_, { orderId }) => {
      const order = data.orders.find(o => o.orderId === orderId);
      if (order && order.status === "PENDING") {
        order.status = "CANCELLED";
        return true;
      }
      return false;
    }
  }
};