const { DataTypes } = require("sequelize");

module.exports = (sequelize, Sequelize) => {
  const PriceList = sequelize.define("price_list", {
    date_start: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      unique: true
    },
    date_end: {
      type: DataTypes.DATEONLY,
      allowNull: true
    }
  });

  return PriceList;
};
