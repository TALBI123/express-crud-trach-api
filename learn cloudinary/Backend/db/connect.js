const mysql = require("mysql2");
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "persons",
});
db.connect((err) => {
  if (err) {
    console.log("failled to connect to db");
    return;
  }
  console.log('Connected to MySQL as id ' + db.threadId);
});
module.exports = db;