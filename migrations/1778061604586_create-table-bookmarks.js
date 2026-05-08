exports.up = (pgm) => {
    pgm.createTable('bookmarks', {
        id: { type: 'uuid', primaryKey: true, default: pgm.func('gen_random_uuid()') },
        user_id: {
            type: 'uuid',
            notNull: true,
            references: 'users(id)',
            onDelete: 'CASCADE',
        },
        job_id: {
            type: 'uuid',
            notNull: true,
            references: 'jobs(id)',
            onDelete: 'CASCADE',
        },
        created_at: {
            type: 'timestamp',
            notNull: true,
            default: pgm.func('current_timestamp'),
        },
    });

    pgm.addConstraint('bookmarks', 'unique_user_job_bookmark', {
        unique: ['user_id', 'job_id'],
    });
};

exports.down = (pgm) => {
    pgm.dropTable('bookmarks');
};