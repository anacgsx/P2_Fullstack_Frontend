const bcrypt = require('bcryptjs');
const { pool } = require('../config/postgres');
const { generateToken } = require('../utils/token');
const asyncHandler = require('../utils/asyncHandler');
const { sanitizePayload } = require('../utils/sanitize');

const hidePassword = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  created_at: user.created_at,
  updated_at: user.updated_at
});

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = sanitizePayload(req.body);
  const passwordHash = await bcrypt.hash(password, 10);
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'user')
     RETURNING id, name, email, role, created_at, updated_at`,
    [name, email, passwordHash]
  );
  const user = result.rows[0];
  return res.status(201).json({ user, token: generateToken(user) });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = sanitizePayload(req.body);
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  if (result.rowCount === 0) return res.status(401).json({ error: 'Credenciais inválidas.' });

  const user = result.rows[0];
  const isValidPassword = await bcrypt.compare(password, user.password_hash);
  if (!isValidPassword) return res.status(401).json({ error: 'Credenciais inválidas.' });

  return res.json({ user: hidePassword(user), token: generateToken(user) });
});

module.exports = { register, login };
