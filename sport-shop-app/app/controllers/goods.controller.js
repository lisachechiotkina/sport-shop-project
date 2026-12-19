const db = require("../models");
const { QueryTypes } = db.Sequelize;
const { parseId } = require("./query-parameter.js");

exports.findAllPaged = async (req, res) => {
  const page = req.query.page === undefined ? 1 : parseId(req.query.page);
  const size = req.query.size === undefined ? 10 : parseId(req.query.size);
  if (page === null || size === null) {
    return res.status(400).json({ message: "page и size должны быть положительными целыми числами." });
  }

  const offset = (page - 1) * size;
  if (!Number.isSafeInteger(offset)) {
    return res.status(400).json({ message: "Смещение страницы превышает допустимый диапазон." });
  }

  try {
    const { count, rows } = await db.goods.findAndCountAll({
      limit: size,
      offset,
      order: [["id", "ASC"]]
    });
    return res.json({
      totalItems: count,
      totalPages: Math.ceil(count / size),
      currentPage: page,
      items: rows
    });
  } catch (error) {
    console.error("Не удалось получить страницу товаров:", error);
    return res.status(500).json({ message: "Не удалось получить страницу товаров." });
  }
};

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
