const db = require("../models");
const crud = require("./crud.controller.js");

module.exports = {
  goods: crud(db.goods),
  orders: crud(db.orders),
  priceLists: crud(db.priceLists),
  warehouses: crud(db.warehouses),
  stocks: crud(db.stocks),
  customers: crud(db.customers),
  employees: crud(db.employees),
  orderItems: crud(db.orderItems),
  priceItems: crud(db.priceItems),
  reservations: crud(db.reservations),
  orderEvents: crud(db.orderEvents)
};
