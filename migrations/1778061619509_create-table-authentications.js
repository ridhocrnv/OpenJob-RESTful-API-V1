exports.up = (pgm) => {
    pgm.createTable('authentications', {
        token: { type: 'text', primaryKey: true }, // refresh token
        user_id: {
            type: 'uuid',
            notNull: true,
            references: 'users(id)',
            onDelete: 'CASCADE',
        },
        created_at: {
            type: 'timestamp',
            notNull: true,
            default: pgm.func('current_timestamp'),
        },
        expires_at: {
            type: 'timestamp',
            notNull: true,
        },
    });
};

exports.down = (pgm) => {
    pgm.dropTable('authentications');
};