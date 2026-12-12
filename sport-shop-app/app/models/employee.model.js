module.exports = (sequelize, Sequelize) => {
  const Employee = sequelize.define("employee", {
    surname: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    name: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    position: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    phone: {
      type: Sequelize.STRING(20),
      allowNull: true
    }
  });

  return Employee;
};