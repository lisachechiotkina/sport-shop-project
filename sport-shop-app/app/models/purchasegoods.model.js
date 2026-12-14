module.exports = (sequelize, Sequelize) => {
  const OrderItem = sequelize.define("order_item", {
    id_order: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    id_goods: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    quantity: {
      type: Sequelize.INTEGER,
      allowNull: false,
      validate: {
        min: 1
      }
    },
    sale_price: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    }
  }, {
    indexes: [
      {
        unique: true,
        fields: ["id_order", "id_goods"]
      }
    ]
  });

  return OrderItem;
};