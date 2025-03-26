const restaurants = require('../index').restaurants;

// Liste aller Restaurants abrufen, mit optionaler Filterung nach Standort und Küchentyp
module.exports.getRestaurants = function (req, res) {
    const { location, cuisineType } = req.query;
    let filteredRestaurants = restaurants;

    if (cuisineType) {
        filteredRestaurants = filteredRestaurants.filter(r => r.cuisineType.toLowerCase() === cuisineType.toLowerCase());
    }

    res.json(filteredRestaurants);
};

// Neues Restaurant hinzufügen
module.exports.createRestaurant = function (req, res) {
    const newRestaurant = req.body;
    restaurants.push(newRestaurant);
    res.status(201).json(newRestaurant);
};
