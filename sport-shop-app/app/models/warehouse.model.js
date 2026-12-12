module.exports = (sequelize, Sequelize) => {
  const Warehouse = sequelize.define("warehouse", {
    name: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    address: {
      type: Sequelize.STRING(200),
      allowNull: false
    }
  });

  return Warehouse;
};