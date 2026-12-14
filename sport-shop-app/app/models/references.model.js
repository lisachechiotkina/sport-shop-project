function connect(parent, child, foreignKey) {
  parent.hasMany(child, { foreignKey, onDelete: "RESTRICT" });
  child.belongsTo(parent, { foreignKey, onDelete: "RESTRICT" });
}

module.exports = (db) => {
  db.goodsGroup.hasMany(db.goodsGroup, {
    as: "subgroups",
    foreignKey: "baseGoodsGroup",
    onDelete: "SET NULL"
  });
  db.goodsGroup.belongsTo(db.goodsGroup, {
    foreignKey: "baseGoodsGroup",
    onDelete: "SET NULL"
  });

  connect(db.goodsGroup, db.goods, "id_category");

  connect(db.priceLists, db.priceItems, "id_price_list");
  connect(db.goods, db.priceItems, "id_goods");

  connect(db.customers, db.orders, "id_customer");
  connect(db.employees, db.orders, "id_employee");
  connect(db.priceLists, db.orders, "id_price_list");

  connect(db.orders, db.orderItems, "id_order");
  connect(db.goods, db.orderItems, "id_goods");

  connect(db.goods, db.stocks, "id_goods");
  connect(db.warehouses, db.stocks, "id_warehouse");

  connect(db.orderItems, db.reservations, "id_item");
  connect(db.stocks, db.reservations, "id_stock");

  connect(db.orders, db.orderEvents, "id_order");
  connect(db.employees, db.orderEvents, "id_employee");
};
