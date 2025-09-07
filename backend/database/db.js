const mysql = require("mysql2");

let db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "1_company_sharad_solar_task"
});

db.connect(()=>{
    console.log("connected");
})

module.exports = db;