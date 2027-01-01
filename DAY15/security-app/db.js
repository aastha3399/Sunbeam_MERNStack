const dotenv = require('dotenv')
const mysql = require('mysql2/promise')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 3306,
    database: process.env.DB_DATABASE,
    connectionLimit: 10,
    waitForConnections: true,
    allowPublicKeyRetrieval: true
})

module.exports = db