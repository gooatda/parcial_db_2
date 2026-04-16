const db = require('../services/mysqlAcademico.service');

// =======================
// LISTAR PROFESORES
// =======================
const getAll = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        id_teacher AS id, 
        name AS nombre, 
        academic_degree AS titulo, 
        estado 
      FROM teacher
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// =======================
// CREAR PROFESOR
// =======================
const create = async (req, res) => {
  try {
    const { nombre, titulo, estado } = req.body;

    if (!nombre || !titulo || !estado) {
      return res.status(400).json({ error: "Bad Request" });
    }

    const [result] = await db.query(
      `INSERT INTO teacher (name, academic_degree, estado) VALUES (?, ?, ?)`,
      [nombre, titulo, estado]
    );

    res.status(201).json({ id: result.insertId });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAll, create };