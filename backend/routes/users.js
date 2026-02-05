import express from 'express';
import { query, queryOne, run } from '../db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get current user
router.get('/me', authenticateToken, (req, res) => {
    try {
        const user = queryOne(
            'SELECT id, name, email, role, points, created_at FROM users WHERE id = ?',
            [req.user.id]
        );

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: 'Failed to get user' });
    }
});

// Update user points
router.patch('/me/points', authenticateToken, (req, res) => {
    try {
        const { points } = req.body;

        run('UPDATE users SET points = points + ? WHERE id = ?', [points, req.user.id]);

        const user = queryOne('SELECT id, name, points FROM users WHERE id = ?', [req.user.id]);

        res.json({ message: 'Points updated', user });
    } catch (error) {
        console.error('Update points error:', error);
        res.status(500).json({ error: 'Failed to update points' });
    }
});

export default router;
