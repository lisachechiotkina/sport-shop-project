const db = require("../models");
const crud = require("./crud.controller.js");

const groups = crud(db.goodsGroup, ({ name }) => (
  typeof name === "string" && name.trim()
    ? { name: { [db.Sequelize.Op.iLike]: `%${name.trim()}%` } }
    : {}
));

function withValidName(handler, required) {
  return (req, res) => {
    const { name } = req.body ?? {};
    if (required || name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({ message: "Название группы обязательно." });
      }
      req.body.name = name.trim();
    }
    return handler(req, res);
  };
}

module.exports = {
  ...groups,
  create: withValidName(groups.create, true),
  update: withValidName(groups.update, false)
};
