import pool from "../db";

export const customerService = {
    async list(name?: string) {
        if (!name) {
            const [rows] = await pool.query("SELECT * FROM users");
            return rows;
        }

        const [rows] = await pool.query("SELECT * FROM users WHERE name LIKE ?", [`%${name}%`]);
        return rows;

    },

    async update(id: number, name: string) {
        const [result] = await pool.query("UPDATE users SET name = ? WHERE id = ?", [name, id]);
        return (result as any).affectedRows > 0;
    },

    async remove(id: number) {
        const [result] = await pool.query("DELETE FROM users WHERE id = ? LIMIT 1", [id]);
        return (result as any).affectedRows > 0;
    },
};