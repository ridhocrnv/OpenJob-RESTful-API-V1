exports.up = (pgm) => {
    pgm.createTable('jobs', {
        id: { type: 'uuid', primaryKey: true, default: pgm.func('gen_random_uuid()') },
        title: { type: 'varchar(200)', notNull: true },
        company_id: {
            type: 'uuid',
            notNull: true,
            references: 'companies(id)',
            onDelete: 'CASCADE',
        },
        category_id: {
            type: 'uuid',
            notNull: false,
            references: 'categories(id)',
            onDelete: 'SET NULL',
        },
        job_type: { type: 'varchar(50)', notNull: false, default: 'Full-time' },
        location: { type: 'varchar(100)', notNull: false, default: 'Remote' },
        experience_level: { type: 'varchar(50)', notNull: false, default: '' },
        description: { type: 'text' },
        salary: { type: 'varchar(50)' },
        requirements: { type: 'text' },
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

    pgm.createIndex('jobs', 'title');
    pgm.createIndex('jobs', 'company_id');
    pgm.createIndex('jobs', 'category_id');
};

exports.down = (pgm) => {
    pgm.dropTable('jobs');
};