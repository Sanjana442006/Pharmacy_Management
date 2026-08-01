import pool from "../config/db.js";

export async function addMedicine(medicine) {
    const { name, category, stock, price } = medicine;

    const result = await pool.query(
        `INSERT INTO medicines(name, category, stock, price)
         VALUES($1,$2,$3,$4)
         RETURNING *`,
        [name, category, stock, price]
    );

    return result.rows[0];
}

export async function getMedicines() {
    const result = await pool.query(
        "SELECT * FROM medicines ORDER BY id"
    );

    return result.rows;
}

export async function updateStock(id, stock) {

    const result = await pool.query(
        `UPDATE medicines
         SET stock=$1
         WHERE id=$2
         RETURNING *`,
        [stock, id]
    );

    return result.rows[0];
}

export async function getMedicineById(id) {

    const result = await pool.query(
        "SELECT * FROM medicines WHERE id=$1",
        [id]
    );

    return result.rows[0];
}

export async function getLowStockMedicines() {

    const result = await pool.query(
        "SELECT * FROM medicines WHERE stock < 10"
    );

    return result.rows;
}