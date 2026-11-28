import { Pool } from "pg";

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: false,
});

export default class DbHelper {
    static async executeQuery(query: string) {
        const client = await pool.connect();

        try {
            const result = await client.query(query);

            return result.rows;
        } finally {
            client.release();
        }
    }
}
