const controllers = require("../controllers");
const mount = require("./resource.routes.js");

module.exports = (app) => {
  require("./goodsgroup.routes.js")(app);
  require("./goods.routes.js")(app);
  mount(app, "orders", controllers.orders);
  mount(app, "price-lists", controllers.priceLists);
  mount(app, "warehouses", controllers.warehouses);
  mount(app, "stocks", controllers.stocks);
  mount(app, "customers", controllers.customers);
  mount(app, "employees", controllers.employees);
  mount(app, "order-items", controllers.orderItems);
  mount(app, "price-items", controllers.priceItems, ["id_price_list", "id_goods"]);
  mount(app, "reservations", controllers.reservations, ["id_item", "id_stock"]);
  mount(app, "order-events", controllers.orderEvents);
  require("./additional-queries.routes.js")(app);
};
