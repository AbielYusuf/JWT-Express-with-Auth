import connection from "../db.js";

export async function getUsers(req, res) {
    try {
        const [rows] = await connection.query("SELECT * FROM users");
        res.json(rows);
    } catch (error) {
        console.log(error);
    }
}