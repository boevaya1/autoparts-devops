const express = require('express');
const { pool, init } = require('./db');
const { calcReadyHours, validate } = require('./rules');

const app = express();

app.use(express.json());

let requests = 0;

app.use((req, res, next) => {
  requests++;
  next();
});

app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ db: 'up' });
  } catch {
    res.status(503).json({ db: 'down' });
  }
});

app.post('/api/parts-orders', async (req, res) => {
  const errors = validate(req.body);

  if (errors.length) {
    return res.status(400).json({ errors });
  }

  const { client, item, quantity, delivery } = req.body;
  const ready_hours = calcReadyHours(delivery);

  try {
    const result = await pool.query(
      `INSERT INTO parts_orders
       (client, item, quantity, delivery, ready_hours)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [client, item, quantity, delivery, ready_hours]
    );

    res.status(201).json(result.rows[0]);
  } catch {
    res.status(500).json({ error: 'Ошибка базы данных' });
  }
});

app.get('/api/parts-orders', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM parts_orders ORDER BY id'
    );

    res.json(result.rows);
  } catch {
    res.status(500).json({ error: 'Ошибка базы данных' });
  }
});

app.get('/metrics', (req, res) => {
  res.type('text/plain').send(
    `# TYPE http_requests_total counter\nhttp_requests_total ${requests}\n`
  );
});

if (require.main === module) {
  init()
    .then(() => app.listen(process.env.PORT || 3000))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

module.exports = app;
