import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import LuxWristDB from './database.js';
import productRoutes from './routes/products.js';
import contactRoutes from './routes/contact.js';
import newsletterRoutes from './routes/newsletter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize database
const db = new LuxWristDB('./database.db');
db.initialize();

// Middleware
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000', 'http://0.0.0.0:3000'],
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/products', productRoutes(db));
app.use('/api/contact', contactRoutes(db));
app.use('/api/newsletter', newsletterRoutes(db));

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'LuxWrist Backend is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({
        error: err.message || 'Internal Server Error'
    });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`✨ LuxWrist Backend running on http://0.0.0.0:${PORT}`);
    console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('🛑 Shutting down gracefully...');
    db.close();
    process.exit(0);
});

export default app;