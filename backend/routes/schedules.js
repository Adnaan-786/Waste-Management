import express from 'express';
import { query, queryOne, run } from '../db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get user's schedules
router.get('/', authenticateToken, (req, res) => {
    try {
        const schedules = query(
            'SELECT * FROM schedules WHERE user_id = ? ORDER BY pickup_date ASC',
            [req.user.id]
        );

        res.json(schedules);
    } catch (error) {
        console.error('Get schedules error:', error);
        res.status(500).json({ error: 'Failed to get schedules' });
    }
});

// Get next pickup
router.get('/next', authenticateToken, (req, res) => {
    try {
        const schedule = queryOne(
            `SELECT * FROM schedules 
       WHERE user_id = ? AND pickup_date >= date('now') AND status = 'pending'
       ORDER BY pickup_date ASC, pickup_time ASC
       LIMIT 1`,
            [req.user.id]
        );

        if (!schedule) {
            return res.json({ message: 'No upcoming pickups' });
        }

        res.json(schedule);
    } catch (error) {
        console.error('Get next pickup error:', error);
        res.status(500).json({ error: 'Failed to get next pickup' });
    }
});

// Create schedule
router.post('/', authenticateToken, (req, res) => {
    try {
        const { waste_type, pickup_date, pickup_time } = req.body;

        if (!waste_type || !pickup_date || !pickup_time) {
            return res.status(400).json({ error: 'Waste type, date and time are required' });
        }

        const result = run(
            'INSERT INTO schedules (user_id, waste_type, pickup_date, pickup_time) VALUES (?, ?, ?, ?)',
            [req.user.id, waste_type, pickup_date, pickup_time]
        );

        res.status(201).json({
            message: 'Schedule created',
            schedule: { id: result.lastInsertRowid, waste_type, pickup_date, pickup_time }
        });
    } catch (error) {
        console.error('Create schedule error:', error);
        res.status(500).json({ error: 'Failed to create schedule' });
    }
});

// Update schedule status
router.patch('/:id', authenticateToken, (req, res) => {
    try {
        const { status } = req.body;
        const { id } = req.params;

        run('UPDATE schedules SET status = ? WHERE id = ? AND user_id = ?', [status, id, req.user.id]);

        res.json({ message: 'Schedule updated' });
    } catch (error) {
        console.error('Update schedule error:', error);
        res.status(500).json({ error: 'Failed to update schedule' });
    }
});

export default router;
