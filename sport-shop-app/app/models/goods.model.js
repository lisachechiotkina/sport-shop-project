module.exports = (sequelize, Sequelize) => {
  const Goods = sequelize.define("goods", {
    name: {
      type: Sequelize.STRING(150),
      allowNull: false
    },
    id_category: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    article: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    brand: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    description: {
      type: Sequelize.TEXT
    },
    active: {
      type: Sequelize.BOOLEAN,
      defaultValue: true,
      allowNull: false
    },
    weight_kg: {
      type: Sequelize.DECIMAL(10, 3)
    },
    size: {
      type: Sequelize.STRING(50)
    },
    material: {
      type: Sequelize.STRING(100)
    },
    max_load_kg: {
      type: Sequelize.DECIMAL(10, 3)
    },
    warranty_months: {
      type: Sequelize.INTEGER
    }
  });

  return Goods;
};