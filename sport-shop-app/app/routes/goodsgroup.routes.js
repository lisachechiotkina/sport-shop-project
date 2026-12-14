const express = require("express");
const groups = require("../controllers/goodsgroup.controller.js");

module.exports = (app) => {
  const router = express.Router();
  router.post("/", groups.create);
  router.get("/", groups.findAll);
  router.get("/:id", groups.findOne);
  router.put("/:id", groups.update);
  router.delete("/:id", groups.delete);
  router.delete("/", groups.deleteAll);

  app.use("/api/goodsgroups", router);
  console.log("Router for /api/goodsgroups initialized.");
};
