const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(
  dbConfig.DB,
  dbConfig.USER,
  dbConfig.PASSWORD,
  {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    port: dbConfig.port,
    pool: {
      max: dbConfig.pool.max,
      min: dbConfig.pool.min,
      acquire: dbConfig.pool.acquire,
      idle: dbConfig.pool.idle
    }
  }
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Регистрация моделей
db.goodsGroup = require("./goods-group.model.js")(sequelize, Sequelize);
db.goods = require("./goods.model.js")(sequelize, Sequelize);
db.orders = require("./order.model.js")(sequelize, Sequelize);
db.priceLists = require("./price-list.model.js")(sequelize, Sequelize);
db.warehouses = require("./warehouse.model.js")(sequelize, Sequelize);
db.stocks = require("./stock.model.js")(sequelize, Sequelize);
db.customers = require("./customer.model.js")(sequelize, Sequelize);
db.employees = require("./employee.model.js")(sequelize, Sequelize);
db.orderItems = require("./order-item.model.js")(sequelize, Sequelize);
db.priceItems = require("./price-item.model.js")(sequelize, Sequelize);
db.reservations = require("./reservation.model.js")(sequelize, Sequelize);
db.orderEvents = require("./order-event.model.js")(sequelize, Sequelize);

// Связи между моделями
function connect(parent, child, key) {
  parent.hasMany(child, {
    foreignKey: key,
    onDelete: "RESTRICT"
  });

  child.belongsTo(parent, {
    foreignKey: key,
    onDelete: "RESTRICT"
  });
}

connect(db.goodsGroup, db.goods, "id_category");

connect(db.goods, db.stocks, "id_goods");
connect(db.warehouses, db.stocks, "id_warehouse");

connect(db.customers, db.orders, "id_customer");
connect(db.employees, db.orders, "id_employee");
connect(db.priceLists, db.orders, "id_price_list");

connect(db.orders, db.orderItems, "id_order");
connect(db.goods, db.orderItems, "id_goods");

connect(db.priceLists, db.priceItems, "id_price_list");
connect(db.goods, db.priceItems, "id_goods");

connect(db.orderItems, db.reservations, "id_item");
connect(db.stocks, db.reservations, "id_stock");

connect(db.orders, db.orderEvents, "id_order");
connect(db.employees, db.orderEvents, "id_employee");

module.exports = db;