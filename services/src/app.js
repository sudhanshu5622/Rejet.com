const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const { clientOrigin } = require('./config/env');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const errorHandler = require('./middleware/errorHandler');
const { ApiError } = require('./utils/response');

const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: clientOrigin.split(','), credentials: true }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => res.json({ success: true, message: 'ReJET API is running' }));
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Uploaded files will be served through an authenticated route in Phase 4 (never as a public static folder).
app.use((req, res, next) => next(new ApiError(404, 'Route not found')));
app.use(errorHandler);

module.exports = app;
