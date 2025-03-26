const customers = require('../index').customers;

// Alle Kunden abrufen
module.exports.customersController_createCustomer = function (req, res) {
	console.log(customers);
    res.json(customers);
};

// Neuen Kunden erstellen
module.exports.createCustomer = function (req, res) {
    const newCustomer = req.body;
    customers.push(newCustomer);
    res.status(201).json(newCustomer);
};
