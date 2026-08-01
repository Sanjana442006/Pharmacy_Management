import pg from "pg";
const { Pool }=pg;
const pool=new Pool({
    host : "localhost",
    user : "postgres",
    password: "Pranali@2007",
    database: "pharmacy_db",
    port : 5432
});

try{const client=await pool.connect();
    console.log("PostgresSQL Connected successfully.");
    client.release();

}catch(err){
    console.log("failed to connect to postgreSQL");
    console.log(err.message);
}
export default pool;