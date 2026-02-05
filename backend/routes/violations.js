import express from 'express';
import { query, queryOne, run } from '../db.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

const router = express.Router();

// Get violations (champions and admins only)
router.get('/', authenticateToken, requireRole('champion', 'admin'), (req, res) => {
    try {
        const violations = query(`
      SELECT v.*, u.name as reporter_name 
      FROM violations v
      LEFT JOIN users u ON v.reported_by = u.id
      ORDER BY v.created_at DESC
      LIMIT 50
    `);

        res.json(violations);
    } catch (error) {
        console.error('Get violations error:', error);
        res.status(500).json({ error: 'Failed to get violations' });
    }
});

// Report violation
router.post('/', authenticateToken, (req, res) => {
    try {
        const { area, type, severity = 'medium' } = req.body;

        if (!area || !type) {
            return res.status(400).json({ error: 'Area and type are required' });
        }

        const result = run(
            'INSERT INTO violations (area, type, severity, reported_by) VALUES (?, ?, ?, ?)',
            [area, type, severity, req.user.id]
        );

        // Award points for reporting
        run('UPDATE users SET points = points + 10 WHERE id = ?', [req.user.id]);

        res.status(201).json({
            message: 'Violation reported. +10 points awarded!',
            violation: { id: result.lastInsertRowid, area, type, severity }
        });
    } catch (error) {
        console.error('Report violation error:', error);
        res.status(500).json({ error: 'Failed to report violation' });
    }
});

// Update violation status
router.patch('/:id', authenticateToken, requireRole('champion', 'admin'), (req, res) => {
    try {
        const { status } = req.body;
        const { id } = req.params;

        run('UPDATE violations SET status = ? WHERE id = ?', [status, id]);

        res.json({ message: 'Violation updated' });
    } catch (error) {
        console.error('Update violation error:', error);
        res.status(500).json({ error: 'Failed to update violation' });
    }
});

export default router;
