const { goods } = require("../controllers");
const { findAllPaged, getGoodsGroupName, getGoodsGroup } = require("../controllers/goods.controller.js");
const mount = require("./resource.routes.js");

/**
 * @openapi
 * components:
 *   schemas:
 *     Goods:
 *       type: object
 *       required: [id, name, id_category, article, brand, active, createdAt, updatedAt]
 *       properties:
 *         id: { type: integer, format: int32, readOnly: true }
 *         name: { type: string, maxLength: 150 }
 *         id_category: { type: integer, format: int32, description: Идентификатор товарной группы }
 *         article: { type: string, maxLength: 50, description: Уникальный артикул }
 *         brand: { type: string, maxLength: 100 }
 *         description: { type: string, nullable: true }
 *         active: { type: boolean, default: true }
 *         weight_kg: { type: string, nullable: true, description: Масса в кг }
 *         size: { type: string, maxLength: 50, nullable: true }
 *         material: { type: string, maxLength: 100, nullable: true }
 *         max_load_kg: { type: string, nullable: true, description: Максимальная нагрузка в кг }
 *         warranty_months: { type: integer, format: int32, nullable: true }
 *         createdAt: { type: string, format: date-time, readOnly: true }
 *         updatedAt: { type: string, format: date-time, readOnly: true }
 */

/**
 * @openapi
 * /api/goods:
 *   get:
 *     tags: [Товары]
 *     summary: Получить список товаров
 *     responses:
 *       '200':
 *         description: Список товаров
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Goods'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 *   post:
 *     tags: [Товары]
 *     summary: Создать товар
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/GoodsCreate'
 *           example:
 *             name: Баскетбольный мяч
 *             id_category: 4
 *             article: LAB13-DEMO-001
 *             brand: Sportline
 *     responses:
 *       '201':
 *         description: Созданный товар
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Goods'
 *       '400':
 *         $ref: '#/components/responses/BadRequest'
 *       '409':
 *         $ref: '#/components/responses/Conflict'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 */

/**
 * @openapi
 * /api/goods/{id}:
 *   get:
 *     tags: [Товары]
 *     summary: Получить товар по идентификатору
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Идентификатор товара
 *         schema: { type: integer, format: int32, minimum: 1, maximum: 2147483647 }
 *     responses:
 *       '200':
 *         description: Найденный товар
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Goods'
 *       '400':
 *         $ref: '#/components/responses/BadRequest'
 *       '404':
 *         $ref: '#/components/responses/NotFound'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 */
/**
 * @openapi
 * /api/goods/paged:
 *   get:
 *     tags: [Товары]
 *     summary: Получить страницу товаров
 *     parameters:
 *       - name: page
 *         in: query
 *         description: Номер страницы, начиная с 1
 *         schema: { type: integer, format: int32, minimum: 1, maximum: 2147483647, default: 1 }
 *       - name: size
 *         in: query
 *         description: Количество товаров на странице
 *         schema: { type: integer, format: int32, minimum: 1, maximum: 2147483647, default: 10 }
 *     responses:
 *       '200':
 *         description: Данные страницы. За пределами списка items является пустым массивом.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required: [totalItems, totalPages, currentPage, items]
 *               properties:
 *                 totalItems: { type: integer, minimum: 0 }
 *                 totalPages: { type: integer, minimum: 0 }
 *                 currentPage: { type: integer, minimum: 1 }
 *                 items:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Goods'
 *       '400':
 *         $ref: '#/components/responses/BadRequest'
 *       '500':
 *         $ref: '#/components/responses/InternalError'
 */
module.exports = (app) => {
  app.get("/api/goods/paged", findAllPaged);
  mount(app, "goods", goods);
  app.get("/api/goods/:id/goodsgroupname", getGoodsGroupName);
  app.get("/api/goods/:id/goodsgroup", getGoodsGroup);
};
