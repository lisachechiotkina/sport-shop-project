module.exports = (sequelize, Sequelize) => {
  const Reservation = sequelize.define("reservation", {
    id_item: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    id_stock: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    quantity: {
      type: Sequelize.INTEGER,
      allowNull: false,
      validate: {
        min: 1
      }
    },
    state: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: "Зарезервирован",
      validate: {
        isIn: [["Зарезервирован", "Выдан", "Снят"]]
      }
    }
  });

  return Reservation;
};