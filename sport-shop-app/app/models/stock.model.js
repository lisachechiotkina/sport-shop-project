module.exports = (sequelize, Sequelize) => {
  const Stock = sequelize.define("stock", {
    id_goods: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    id_warehouse: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    quantity: {
      type: Sequelize.INTEGER,
      allowNull: false,
      validate: {
        min: 0
      }
    }
  }, {
    indexes: [
      {
        unique: true,
        fields: ["id_goods", "id_warehouse"]
      }
    ]
  });

  return Stock;
};