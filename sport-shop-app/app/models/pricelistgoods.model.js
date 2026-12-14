module.exports = (sequelize, Sequelize) => {
  const PriceItem = sequelize.define("price_item", {
    id_price_list: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    id_goods: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    price: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    },
    discount: {
      type: Sequelize.DECIMAL(5, 2),
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0,
        max: 100
      }
    }
  });

  return PriceItem;
};