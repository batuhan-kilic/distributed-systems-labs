'use strict';


/**
 * Alle Kunden abrufen
 *
 * returns Customer
 **/
exports.customersGET = function() {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "phoneNumber" : "phoneNumber",
  "address" : "address",
  "customerId" : "customerId",
  "name" : "name",
  "email" : "email"
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Neuen Kunden erstellen
 *
 * body Customer  (optional)
 * no response value expected for this operation
 **/
exports.customersPOST = function(body) {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}


/**
 * Liste aller Bestellungen abrufen
 *
 * returns Order
 **/
exports.ordersGET = function() {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "orderId" : 0,
  "totalPrice" : 6.027456183070403,
  "customerId" : "customerId",
  "restaurantId" : "restaurantId",
  "orderDate" : "2000-01-23T04:56:07.000+00:00",
  "status" : "status"
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Bestellung stornieren
 *
 * orderId Integer 
 * no response value expected for this operation
 **/
exports.ordersOrderIdDELETE = function(orderId) {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}


/**
 * Einzelne Bestellung abrufen
 *
 * orderId Integer 
 * returns Order
 **/
exports.ordersOrderIdGET = function(orderId) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "orderId" : 0,
  "totalPrice" : 6.027456183070403,
  "customerId" : "customerId",
  "restaurantId" : "restaurantId",
  "orderDate" : "2000-01-23T04:56:07.000+00:00",
  "status" : "status"
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Neue Bestellung aufgeben
 *
 * body Order  (optional)
 * no response value expected for this operation
 **/
exports.ordersPOST = function(body) {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}


/**
 * Liste aller Restaurants abrufen
 *
 * location String Standortfilter (optional)
 * cuisineType String Küchentyp-Filter (optional)
 * returns Restaurant
 **/
exports.restaurantsGET = function(location,cuisineType) {
  return new Promise(function(resolve, reject) {
    var examples = {};
    examples['application/json'] = {
  "address" : "address",
  "name" : "name",
  "cuisineType" : "cuisineType",
  "restaurantId" : "restaurantId"
};
    if (Object.keys(examples).length > 0) {
      resolve(examples[Object.keys(examples)[0]]);
    } else {
      resolve();
    }
  });
}


/**
 * Neues Restaurant hinzufügen
 *
 * body Restaurant  (optional)
 * no response value expected for this operation
 **/
exports.restaurantsPOST = function(body) {
  return new Promise(function(resolve, reject) {
    resolve();
  });
}

