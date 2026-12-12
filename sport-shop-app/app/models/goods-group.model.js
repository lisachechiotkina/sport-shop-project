module.exports = (sequelize, Sequelize) => {
  const GoodsGroup = sequelize.define("goodsgroup", {
    name: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    description: {
      type: Sequelize.TEXT
    },
    baseGoodsGroup: {
      type: Sequelize.INTEGER,
      allowNull: true
    }
  });

  GoodsGroup.belongsTo(GoodsGroup, {
    foreignKey: "baseGoodsGroup"
  });

  return GoodsGroup;
};