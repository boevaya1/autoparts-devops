const { Pool } = require('pg');

// Параметры подключения — из переменных окружения
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || 'app',
  user: process.env.DB_USER || 'app',
  password: process.env.DB_PASSWORD,
});

// Создать таблицу при запуске, если её ещё нет
async function init() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS parts_orders (
      id          SERIAL PRIMARY KEY,
      client      TEXT NOT NULL,
      item        TEXT NOT NULL,
      quantity    INTEGER NOT NULL CHECK (quantity > 0),
      delivery    TEXT NOT NULL,
      ready_hours INTEGER NOT NULL,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
}

module.exports = { pool, init };
