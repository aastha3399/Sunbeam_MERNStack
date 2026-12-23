// node js mysql connectivity
const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

async function displayAllUsers() {
    try {
        // establish db connection
        /*
        const db = await mysql.createConnection({
            host : "localhost",
            port : 3306,
            user : "root",
            password : "manager",
            database : "books"
        })
        */

        const db = await mysql.createConnection({
            host : process.env.DB_HOST,
            port : process.env.DB_PORT || 3306,
            user : process.env.DB_USER,
            password : process.env.DB_PASSWORD,
            database : process.env.DB_NAME
        })

        const [rows, cols] = await db.execute("SELECT * FROM users")
        console.log(rows)
        console.log("---------------------------------------")
        console.log(cols)
        await db.end()
    }
    catch(err) {
        console.log("ERROR:", err.message)
    }
}
console.log("main begins!")
displayAllUsers()
console.log("main goodbye!")