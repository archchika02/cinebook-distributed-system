import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Rahivel@10",
  database: "cinebook_db",
  waitForConnections: true,
  connectionLimit: 10
});
