const queries = require("../controllers/additional-queries.controller.js");

module.exports = (app) => {
  app.get("/api/goods/by-category/:id", queries.goodsByCategory);
  app.get("/api/goods/by-brand/:brand", queries.goodsByBrand);
  app.get("/api/price-lists/:id/items", queries.itemsByPriceList);
  app.get("/api/customers/:id/orders", queries.ordersByCustomer);
  app.get("/api/orders/:id/items", queries.itemsByOrder);
  app.get("/api/warehouses/:id/stocks", queries.stocksByWarehouse);
  app.get("/api/orders/:id/events", queries.eventsByOrder);
};
