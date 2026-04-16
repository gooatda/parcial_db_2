const mysql = require("mysql2/promise");
const config = require("../env/configAcademico");

const dbAcademico = mysql.createPool(config);

module.exports = dbAcademico;