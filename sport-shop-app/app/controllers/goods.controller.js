const db = require("../models");
const { QueryTypes } = db.Sequelize;
const { parseId } = require("./query-parameter.js");

exports.getGoodsGroupName = async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "Требуется положительный целочисленный ID товара." });
  }

  const [group] = await db.sequelize.query(
    `SELECT gg.name
     FROM goods AS g
     JOIN goodsgroups AS gg ON gg.id = g.id_category
     WHERE g.id = :id`,
    { type: QueryTypes.SELECT, replacements: { id } }
  );

  if (!group) {
    return res.status(404).json({ message: "Товар не найден." });
  }
  return res.json(group);
};

exports.getGoodsGroup = async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "Требуется положительный целочисленный ID товара." });
  }

  const [group] = await db.sequelize.query(
    'SELECT gg.* FROM goods AS g ' +
    'JOIN goodsgroups AS gg ON gg.id = g.id_category ' +
    'WHERE g.id = :id',
    {
      type: QueryTypes.SELECT,
      replacements: { id },
      model: db.goodsGroup,
      mapToModel: true
    }
  );

  if (!group) {
    return res.status(404).json({ message: "Товар не найден." });
  }
  return res.json(group);
};
