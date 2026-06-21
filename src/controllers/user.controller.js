const bcrypt = require('bcryptjs');
const { pool } = require('../config/postgres');
const asyncHandler = require('../utils/asyncHandler');
const { sanitizePayload } = require('../utils/sanitize');

const userSelect = 'id, name, email, role, created_at, updated_at';

const listUsers = asyncHandler(async (req, res) => {
  const result = await pool.query(`SELECT ${userSelect} FROM users ORDER BY id ASC`);
  return res.json(result.rows);
});

const getUser = asyncHandler(async (req, res) => {
  const result = await pool.query(`SELECT ${userSelect} FROM users WHERE id = $1`, [req.params.id]);
  if (result.rowCount === 0) return res.status(404).json({ error: 'Usuário não encontrado.' });
  return res.json(result.rows[0]);
});

const updateUser = asyncHandler(async (req, res) => {
  const current = await pool.query('SELECT * FROM users WHERE id = $1', [req.params.id]);
  if (current.rowCount === 0) return res.status(404).json({ error: 'Usuário não encontrado.' });

  const body = sanitizePayload(req.body);
  const passwordHash = body.password ? await bcrypt.hash(body.password, 10) : current.rows[0].password_hash;
  const result = await pool.query(
    `UPDATE users
     SET name = $1, email = $2, password_hash = $3, role = $4, updated_at = CURRENT_TIMESTAMP
     WHERE id = $5
     RETURNING ${userSelect}`,
    [
      body.name || current.rows[0].name,
      body.email || current.rows[0].email,
      passwordHash,
      body.role || current.rows[0].role,
      req.params.id
    ]
  );
  return res.json(result.rows[0]);
});

const deleteUser = asyncHandler(async (req, res) => {
  const result = await pool.query(`DELETE FROM users WHERE id = $1 RETURNING ${userSelect}`, [req.params.id]);
  if (result.rowCount === 0) return res.status(404).json({ error: 'Usuário não encontrado.' });
  return res.json({ message: 'Usuário removido com sucesso.', user: result.rows[0] });
});

module.exports = { listUsers, getUser, updateUser, deleteUser };
