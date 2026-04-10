import mysql from "mysql2/promise";

const connectionUri = process.env.MYSQL_URL ?? process.env.DATABASE_URL;
const sslEnabled = ["1", "true", "require"].includes(
    (process.env.MYSQL_SSL ?? "").toLowerCase(),
);

const poolConfig: mysql.PoolOptions = {
    host: process.env.MYSQLHOST ?? process.env.DB_HOST ?? "127.0.0.1",
    user: process.env.MYSQLUSER ?? process.env.DB_USER ?? "root",
    password: process.env.MYSQLPASSWORD ?? process.env.DB_PASSWORD ?? "798978@Ashu",
    database: process.env.MYSQLDATABASE ?? process.env.DB_NAME ?? "krogerPoc",
    port: Number(process.env.MYSQLPORT ?? process.env.DB_PORT ?? 3306),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ssl: sslEnabled ? { rejectUnauthorized: false } : undefined,
};

export const pool = connectionUri
    ? mysql.createPool(connectionUri)
    : mysql.createPool(poolConfig);

export default pool;