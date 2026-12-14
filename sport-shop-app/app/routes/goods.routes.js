const { goods } = require("../controllers");
const { getGoodsGroupName } = require("../controllers/goods.controller.js");
const mount = require("./resource.routes.js");

module.exports = (app) => {
  mount(app, "goods", goods);
  app.get("/api/goods/:id/goodsgroupname", getGoodsGroupName);
};
