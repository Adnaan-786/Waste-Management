import express from 'express';
import cors from 'cors';
import { initDatabase } from './db.js';

// Routes
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import scheduleRoutes from './routes/schedules.js';
import violationRoutes from './routes/violations.js';
import safetyRoutes from './routes/safety.js';
import statsRoutes from './routes/stats.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
    next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/violations', violationRoutes);
app.use('/api/safety-checks', safetyRoutes);
app.use('/api/stats', statsRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// Initialize database and start server
async function start() {
    try {
        await initDatabase();

        app.listen(PORT, () => {
            console.log(`🚀 Waste Management API running on http://localhost:${PORT}`);
            console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
            console.log(`\nTest credentials:`);
            console.log(`  Citizen: citizen@example.com / password123`);
            console.log(`  Worker: worker@example.com / password123`);
            console.log(`  Champion: champion@example.com / password123`);
            console.log(`  Admin: admin@example.com / password123`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

start();

export default app;
