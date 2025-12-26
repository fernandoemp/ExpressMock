const express = require("express");
const menuMock = require("./menu.json");

const app = express();
const port = 3000;

app.get("/menus/:menuId/for-device", (req, res) => {
  res.json(menuMock);
});

app.listen(port, () => {
  console.log(`Mock server listening on port ${port}`);
});
