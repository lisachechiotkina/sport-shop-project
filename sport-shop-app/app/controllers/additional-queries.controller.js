const db = require("../models");
const { QueryTypes } = db.Sequelize;
const { parseId } = require("./query-parameter.js");

function parseBrand(value) {
  const brand = value.trim();
  return brand && !brand.includes("\0") && [...brand].length <= 100 ? brand : null;
}

function select(model, sql, parameter = "id", parse = parseId) {
  return async (req, res) => {
    const value = parse(req.params[parameter]);
    if (value === null) {
      return res.status(400).json({ message: `Недопустимое значение параметра ${parameter}.` });
    }

    const rows = await db.sequelize.query(sql, {
      type: QueryTypes.SELECT,
      replacements: { [parameter]: value },
      model,
      mapToModel: true
    });
    return res.json(rows);
  };
}

exports.goodsByCategory = select(db.goods,
  "SELECT * FROM goods WHERE id_category = :id ORDER BY id");

exports.goodsByBrand = select(db.goods,
  "SELECT * FROM goods WHERE lower(brand) = lower(:brand) ORDER BY id",
  "brand", parseBrand);

exports.itemsByPriceList = select(db.priceItems,
  "SELECT * FROM price_items WHERE id_price_list = :id ORDER BY id_goods");

exports.ordersByCustomer = select(db.orders,
  "SELECT * FROM orders WHERE id_customer = :id ORDER BY id");

exports.itemsByOrder = select(db.orderItems,
  "SELECT * FROM order_items WHERE id_order = :id ORDER BY id");

exports.stocksByWarehouse = select(db.stocks,
  "SELECT * FROM stocks WHERE id_warehouse = :id ORDER BY id");

exports.eventsByOrder = select(db.orderEvents,
  "SELECT * FROM order_events WHERE id_order = :id ORDER BY event_at, id");
