const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

async function init() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS parts_orders (
      id SERIAL PRIMARY KEY,
      client TEXT NOT NULL,
      item TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      delivery TEXT NOT NULL,
      ready_hours INTEGER NOT NULL
    )
  `);
}

module.exports = { pool, init };
