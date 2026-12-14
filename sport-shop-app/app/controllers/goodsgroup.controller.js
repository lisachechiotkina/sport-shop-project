const db = require("../models");

exports.create = async (req, res) => {
  const { name, description, baseGoodsGroup } = req.body ?? {};
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "Название группы обязательно." });
  }

  try {
    const group = await db.goodsGroup.create({
      name: name.trim(), description, baseGoodsGroup
    });
    return res.status(201).json(group);
  } catch (error) {
    if (error instanceof db.Sequelize.ValidationError) {
      return res.status(400).json({ message: "Проверьте поля товарной группы." });
    }
    if (error instanceof db.Sequelize.ForeignKeyConstraintError) {
      return res.status(409).json({ message: "Родительская группа не найдена." });
    }
    return res.status(500).json({ message: "Не удалось создать товарную группу." });
  }
};

exports.findAll = (_req, res) => res.json({ message: "GET /api/goodsgroups" });

const pending = (_req, res) => res.sendStatus(501);
exports.findOne = pending;
exports.update = pending;
exports.delete = pending;
exports.deleteAll = pending;
