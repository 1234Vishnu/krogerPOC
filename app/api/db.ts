import mysql from "mysql2/promise";

export const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "798978@Ashu",
    database: "krogerPoc",
    port: 3306,
});

export default pool;