const db = require('../services/mysqlRepositorio.service');

// =======================
// LISTAR TESIS
// =======================
const getAll = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        id_thesis AS id,
        title AS titulo,
        estado,
        id_tutor
      FROM thesis
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// =======================
// CREAR TESIS
// =======================
const create = async (req, res) => {
  try {
    const { titulo, id_tutor } = req.body;

    if (!titulo || !id_tutor) {
      return res.status(400).json({ error: "Bad Request" });
    }

    const [result] = await db.query(
      `INSERT INTO thesis (title, estado, id_tutor) VALUES (?, ?, ?)`,
      [titulo, "pendiente", id_tutor]
    );

    res.status(201).json({ id: result.insertId });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, create };