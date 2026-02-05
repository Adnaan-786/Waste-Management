import express from 'express';
import { query, queryOne, run } from '../db.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Get worker's safety checks
router.get('/', authenticateToken, requireRole('worker', 'admin'), (req, res) => {
    try {
        const checks = query(
            `SELECT * FROM safety_checks WHERE worker_id = ? ORDER BY checked_at DESC LIMIT 30`,
            [req.user.id]
        );

        res.json(checks);
    } catch (error) {
        console.error('Get safety checks error:', error);
        res.status(500).json({ error: 'Failed to get safety checks' });
    }
});

// Get today's check
router.get('/today', authenticateToken, requireRole('worker', 'admin'), (req, res) => {
    try {
        const check = queryOne(
            `SELECT * FROM safety_checks 
       WHERE worker_id = ? AND date(checked_at) = date('now')
       ORDER BY checked_at DESC
       LIMIT 1`,
            [req.user.id]
        );

        if (!check) {
            return res.json({ completed: false, message: 'No safety check today' });
        }

        res.json({ completed: true, check });
    } catch (error) {
        console.error('Get today check error:', error);
        res.status(500).json({ error: "Failed to get today's check" });
    }
});

// Submit safety check
router.post('/', authenticateToken, requireRole('worker', 'admin'), (req, res) => {
    try {
        const { gloves, vest, boots, mask } = req.body;

        const result = run(
            'INSERT INTO safety_checks (worker_id, gloves, vest, boots, mask) VALUES (?, ?, ?, ?, ?)',
            [req.user.id, gloves ? 1 : 0, vest ? 1 : 0, boots ? 1 : 0, mask ? 1 : 0]
        );

        // Check if all items are checked
        const allChecked = gloves && vest && boots && mask;

        res.status(201).json({
            message: allChecked ? 'Safety check complete! You are ready to work.' : 'Safety check submitted with missing items.',
            compliant: allChecked,
            check: { id: result.lastInsertRowid, gloves, vest, boots, mask }
        });
    } catch (error) {
        console.error('Submit safety check error:', error);
        res.status(500).json({ error: 'Failed to submit safety check' });
    }
});

export default router;
