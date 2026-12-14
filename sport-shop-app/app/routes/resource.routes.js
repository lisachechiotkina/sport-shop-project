const express = require("express");

module.exports = (app, path, controller, keys = ["id"]) => {
  const router = express.Router();
  const recordPath = "/" + keys.map((key) => `:${key}`).join("/");

  router.route("/")
    .post(controller.create)
    .get(controller.findAll)
    .delete(controller.deleteAll);
  router.route(recordPath)
    .get(controller.findOne)
    .put(controller.update)
    .delete(controller.delete);

  app.use(`/api/${path}`, router);
};
