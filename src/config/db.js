import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password:"root",
  database: "interview_task",
});

db.connect((err) => {
  if (err) {
    console.log("❌ MySQL Connection Failed:", err);
  } else {
    console.log("✅ MySQL Connected Successfully");
  }
});

export default db;
