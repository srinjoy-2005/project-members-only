const pool = require('./pool')

async function findUserByUsername(username) {
    const result = await pool.query(
        `SELECT id, username, full_name, password, membership
         FROM users
         WHERE username = $1`,
        [username]
    )

    return result.rows[0] || null
}

async function createUser({ username, fullName, hashedPassword, membership }) {
    const result = await pool.query(
        `INSERT INTO users (username, full_name, password, membership)
         VALUES ($1, $2, $3, $4)
         RETURNING id, username, full_name, membership`,
        [username, fullName, hashedPassword, membership]

        // The RETURNING clause in PostgreSQL tells the database to instantly send back data from the row you just inserted.
        // Normally, an INSERT statement only returns a success message (like INSERT 0 1)
    )

    return result.rows[0]
}

async function findUserById(id) {
    const result = await pool.query(
        `SELECT id, username, full_name, membership
         FROM users
         WHERE id = $1`,
        [id]
    )

    return result.rows[0] || null
}

async function findMessagesByUsername(username) {
    const result = await pool.query(
        `SELECT username, message_text, created_at
         FROM messages
         WHERE username = $1
         ORDER BY created_at DESC`,
        [username]
    );

    return result.rows;
}

async function findAllMessages() {
    const result = await pool.query(
        `SELECT messages.username, users.full_name, messages.message_text, messages.created_at, messages.created_at::text AS created_at_key
         FROM messages
         JOIN users ON users.username = messages.username
         ORDER BY messages.created_at DESC`
    );

    return result.rows;
}

async function createMessage({ username, messageText }) {
    const result = await pool.query(
        `INSERT INTO messages (username, message_text)
         VALUES ($1, $2)
         RETURNING username, message_text, created_at`,
        [username, messageText]
    );

    return result.rows[0];
}

async function deleteMessage({ username, createdAt }) {
    await pool.query(
        `DELETE FROM messages
         WHERE username = $1 AND created_at = $2::timestamp`,
        [username, createdAt]
    );
}

module.exports = {
    findUserByUsername,
    createUser,
    findUserById,
    findMessagesByUsername,
    findAllMessages,
    createMessage,
    deleteMessage
}
