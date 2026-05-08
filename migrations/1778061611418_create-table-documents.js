exports.up = (pgm) => {
    pgm.createTable('documents', {
        id: { type: 'uuid', primaryKey: true, default: pgm.func('gen_random_uuid()') },
        user_id: {
            type: 'uuid',
            notNull: true,
            references: 'users(id)',
            onDelete: 'CASCADE',
        },
        filename: { type: 'varchar(255)', notNull: true },
        original_name: { type: 'varchar(255)', notNull: true },
        mime_type: { type: 'varchar(100)' },
        size: { type: 'bigint' },
        path: { type: 'text', notNull: true }, // path file di server
        created_at: {
            type: 'timestamp',
            notNull: true,
            default: pgm.func('current_timestamp'),
        },
    });
};

exports.down = (pgm) => {
    pgm.dropTable('documents');
};