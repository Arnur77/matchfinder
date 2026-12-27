import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import matchRoutes from './routes/matchRoutes.js';
import logger from './middleware/logger.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Built-in middleware
app.use(express.json());

// Custom logger
app.use(logger);

// Frontend static files
const clientPath = path.resolve(__dirname, '../../client');
app.use(express.static(clientPath));

// API routes
app.use('/api/matches', matchRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        message: `Route ${req.originalUrl} not found`
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.message);

    if (res.headersSent) {
        return next(err);
    }

    res.status(err.status || 500).json({
        message: err.status ? err.message : 'Internal server error'
    });
});

export default app;