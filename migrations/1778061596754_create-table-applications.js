exports.up = (pgm) => {
    pgm.createTable('applications', {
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
        status: {
            type: 'varchar(20)',
            notNull: true,
            default: 'pending',
        },
        created_at: {
            type: 'timestamp',
            notNull: true,
            default: pgm.func('current_timestamp'),
        },
        updated_at: {
            type: 'timestamp',
            notNull: true,
            default: pgm.func('current_timestamp'),
        },
    });

    // Unique constraint: satu user hanya bisa apply sekali per job
    pgm.addConstraint('applications', 'unique_user_job', {
        unique: ['user_id', 'job_id'],
    });
};

exports.down = (pgm) => {
    pgm.dropTable('applications');
};