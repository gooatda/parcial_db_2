const mysql = require("mysql2/promise");
const config = require("../env/configRepositorio");

const dbRepositorio = mysql.createPool(config);

module.exports = dbRepositorio;