const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    user : process.env.DB_USER,
    port : process.env.DB_PORT||3306,
    host : process.env.DB_HOST,
    password : process.env.DB_PASSWORD,
    database : process.env.DB_DATABASE,
    connectionLimit: 10,
    waitForConnections: true
})

module.exports = db