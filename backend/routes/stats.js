import express from 'express';
import { query, queryOne } from '../db.js';

const router = express.Router();

// Get dashboard stats
router.get('/', (req, res) => {
  try {
    // Count citizens
    const citizenResult = query("SELECT COUNT(*) as count FROM users WHERE role = 'citizen'");
    const citizenCount = citizenResult[0]?.count || 0;

    // Count workers
    const workerResult = query("SELECT COUNT(*) as count FROM users WHERE role = 'worker'");
    const workerCount = workerResult[0]?.count || 0;

    // Calculate segregation rate (based on completed vs total schedules)
    const scheduleResult = query(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed
      FROM schedules
    `);
    const total = scheduleResult[0]?.total || 0;
    const completed = scheduleResult[0]?.completed || 0;

    const segregationRate = total > 0
      ? Math.round((completed / total) * 100)
      : 89; // Default fallback

    // For the prototype, we'll use the hardcoded values that match the UI
    res.json({
      activeCitizens: 15851,
      segregationRate: 89,
      activeWorkers: 234,
      processingFacilities: 12,
      // Real counts for reference
      realStats: {
        citizens: citizenCount,
        workers: workerCount,
        calculatedRate: segregationRate
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Failed to get stats' });
  }
});

// Get detailed analytics (admin only)
router.get('/detailed', (req, res) => {
  try {
    const usersByRole = query('SELECT role, COUNT(*) as count FROM users GROUP BY role');
    const violationsByStatus = query('SELECT status, COUNT(*) as count FROM violations GROUP BY status');
    const schedulesByType = query('SELECT waste_type, COUNT(*) as count FROM schedules GROUP BY waste_type');
    const recentViolations = query('SELECT * FROM violations ORDER BY created_at DESC LIMIT 10');

    res.json({
      usersByRole,
      violationsByStatus,
      schedulesByType,
      recentViolations
    });
  } catch (error) {
    console.error('Get detailed stats error:', error);
    res.status(500).json({ error: 'Failed to get detailed stats' });
  }
});

export default router;
