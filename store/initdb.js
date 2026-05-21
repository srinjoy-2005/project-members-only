const pool = require('./pool.js')

const setupQueries = `
  CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(50) UNIQUE NOT NULL,
      full_name VARCHAR(100),
      password VARCHAR(255) NOT NULL,
      membership VARCHAR(50) DEFAULT 'free'
  );

  CREATE TABLE IF NOT EXISTS messages (
      username VARCHAR(50) REFERENCES users(username) ON DELETE CASCADE,
      message_text TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`;

async function initDb() {
  try {
    await pool.query(setupQueries);
    console.log('Tables created successfully!');
  } catch (err) {
    console.error('Error creating tables:', err);
  } finally{
    await pool.end()
  }
}

initDb();
