module.exports = (sequelize, Sequelize) => {
  const PriceList = sequelize.define("price_list", {
    date_start: {
      type: Sequelize.DATEONLY,
      allowNull: false,
      unique: true
    },
    date_end: {
      type: Sequelize.DATEONLY,
      allowNull: true
    }
  });

  return PriceList;
};