import mysql from 'mysql2/promise';

let pool;

if (!pool) {
    pool = mysql.createPool({
        host: process.env.DATABASE_HOST || 'switchyard.proxy.rlwy.net',
        port: process.env.DATABASE_PORT || 47908,
        user: process.env.DATABASE_USER || 'root',
        password: process.env.DATABASE_PASSWORD || 'cgBZKzrwqwjLbpHRSZlgEeGZIQqgcGNy',
        database: process.env.DATABASE_NAME || 'railway',
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
    });
}

export default pool;