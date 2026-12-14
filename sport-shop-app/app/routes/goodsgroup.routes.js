const groups = require("../controllers/goodsgroup.controller.js");
const mount = require("./resource.routes.js");

module.exports = (app) => {
  mount(app, "goodsgroups", groups);
  console.log("Router for /api/goodsgroups initialized.");
};
