require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");

app.get("/", (req, res) => {
  res.json({ message: "Welcome to sport-shop-app application." });
});

require("./app/routes")(app);

const PORT = process.env.NODE_DOCKER_PORT || 8080;
const migrateSnakeCase = require("./app/migrations/snake-case.js");

migrateSnakeCase(db.sequelize)
  .then(() => db.sequelize.sync())
  .then(() => {
    console.log("Synced db.");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}.`);
    });
  })
  .catch(async (err) => {
    console.error("Failed to sync db:", err.message);
    process.exitCode = 1;
    await db.sequelize.close();
  });

