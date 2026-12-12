module.exports = (sequelize, Sequelize) => {
  const OrderEvent = sequelize.define("order_event", {
    id_order: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    id_employee: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    status: {
      type: Sequelize.STRING(30),
      allowNull: false,
      validate: {
        isIn: [["Новый", "Оплачен", "Собран", "Выдан"]]
      }
    },
    event_at: {
      type: Sequelize.DATE,
      allowNull: false
    },
    payment_amount: {
      type: Sequelize.DECIMAL(12, 2),
      allowNull: true,
      validate: {
        min: 0
      }
    }
  }, {
    indexes: [
      {
        unique: true,
        fields: ["id_order", "status"]
      }
    ]
  });

  return OrderEvent;
};