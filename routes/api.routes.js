const express = require("express");
const router = express.Router();

// IMPORTAR DAO
const academico = require("../dao/dbAcademic.dao");
const repositorio = require("../dao/dbRepositorio.dao");

//  PROFESORES
router.get("/profesores", academico.getAll);
router.post("/profesores", academico.create);

//  TESIS
router.get("/tesis", repositorio.getAll);
router.post("/tesis", repositorio.create);

module.exports = router;