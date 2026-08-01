import pool from "../config/db.js";

export async function getMedicineById(id) {
    const result = await pool.query(
        "SELECT * FROM medicines WHERE id=$1",
        [id]
    );

    return result.rows[0];
}

export async function updateMedicineStock(id, stock) {
    await pool.query(
        "UPDATE medicines SET stock=$1 WHERE id=$2",
        [stock, id]
    );
}

export async function createOrder(order) {

    const { user_id, medicine_id, quantity, total } = order;

    const result = await pool.query(
        `INSERT INTO orders(user_id, medicine_id, quantity, total)
         VALUES($1,$2,$3,$4)
         RETURNING *`,
        [user_id, medicine_id, quantity, total]
    );

    return result.rows[0];
}

export async function getOrder(id) {
    const result = await pool.query(
        `SELECT * FROM orders WHERE id=$1`,
        [id]
    );

    return result.rows[0];
}