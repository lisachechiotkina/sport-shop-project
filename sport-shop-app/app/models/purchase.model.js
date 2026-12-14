module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define("order", {
    id_customer: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    id_employee: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    id_price_list: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    created_at: {
      type: Sequelize.DATE,
      allowNull: false
    }
  });

  return Order;
};