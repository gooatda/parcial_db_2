const express = require("express");
const routes = require("./routes/api.routes");

const app = express();

app.use(express.json());
app.use(express.static("public"));

// 👇 AQUÍ SE CONECTAN LAS RUTAS
app.use("/api", routes);

app.listen(5000, () => {
  console.log("Servidor en http://localhost:5000");
});