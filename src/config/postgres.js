const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const env = require('./env');

const pool = new Pool(env.postgres);

const initPostgres = async () => {
  if (env.nodeEnv === 'test') {
    await pool.query(`DROP TABLE IF EXISTS users CASCADE`);
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(160) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const adminExists = await pool.query('SELECT id FROM users WHERE email = $1', [env.admin.email]);
  if (adminExists.rowCount === 0) {
    const passwordHash = await bcrypt.hash(env.admin.password, 10);
    await pool.query(
      'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)',
      [env.admin.name, env.admin.email, passwordHash, 'admin']
    );
  }
};

const closePostgres = () => pool.end();

module.exports = { pool, initPostgres, closePostgres };
