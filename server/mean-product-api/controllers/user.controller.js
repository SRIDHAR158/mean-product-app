const db = require('../config/mysql'); // mysql connection

// GET all users (for dropdown)
exports.getUsers = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id, username FROM users ORDER BY username ASC');
        res.status(200).json(rows);
    } catch (error) {
        console.error('Get Users Error:', error);
        res.status(500).json({ message: 'Failed to fetch users' });
    }
};