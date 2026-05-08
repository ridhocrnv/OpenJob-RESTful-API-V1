const errorHandler = (err, req, res, next) => {
    console.error('=== ERROR HANDLER ===', err);

    // Custom error
    if (err.status) {
        return res.status(err.status).json({
            status: 'failed',
            message: err.message || 'Terjadi kesalahan'
        });
    }

    // PostgreSQL: invalid UUID format → 404
    if (err.code === '22P02') {
        return res.status(404).json({
            status: 'failed',
            message: 'Resource not found'
        });
    }

    // PostgreSQL: foreign key violation → 400
    if (err.code === '23503') {
        return res.status(400).json({
            status: 'failed',
            message: 'Referenced resource does not exist'
        });
    }

    // PostgreSQL: unique constraint violation → 400
    if (err.code === '23505') {
        return res.status(400).json({
            status: 'failed',
            message: 'Data already exists'
        });
    }

    // Default 500
    res.status(500).json({
        status: 'failed',
        message: err.message || 'Internal server error'
    });
};

module.exports = errorHandler;