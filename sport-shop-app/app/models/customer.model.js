module.exports = (sequelize, Sequelize) => {
  const Customer = sequelize.define("customer", {
    surname: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    name: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    phone: {
      type: Sequelize.STRING(20),
      allowNull: true
    },
    email: {
      type: Sequelize.STRING(100),
      allowNull: true
    },
    registered_at: {
      type: Sequelize.DATE,
      allowNull: false
    }
  });

  return Customer;
};