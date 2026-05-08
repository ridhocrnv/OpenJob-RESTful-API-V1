require('dotenv').config();
const express = require('express');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
const { host, port } = require('./config');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import Routes
const userRoutes = require('./routes/userRoutes');
const authenticationRoutes = require('./routes/authenticationRoutes');
const companyRoutes = require('./routes/companyRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const jobRoutes = require('./routes/jobRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const bookmarkRoutes = require('./routes/bookmarkRoutes');
const documentRoutes = require('./routes/documentRoutes');
const profileRoutes = require('./routes/profileRoutes');

// Test Check
app.get('/test', async (req, res) => {
    res.json({
        status: 'success',
        message: 'OpenJob API is running',
        timestamp: new Date().toISOString()
    });
});

// API Routes
app.use('/users', userRoutes);
app.use('/authentications', authenticationRoutes);
app.use('/companies', companyRoutes);
app.use('/categories', categoryRoutes);
app.use('/jobs', jobRoutes);
app.use('/applications', applicationRoutes);
app.use('/profile', profileRoutes);
app.use('/documents', documentRoutes);
app.use('/bookmarks', bookmarkRoutes);

// Bookmark juga bisa diakses via /jobs
app.use('/jobs', bookmarkRoutes);

app.use(errorHandler);

app.listen(port, host, () => {
    console.log(`Server running at http://${host}:${port}`);
});