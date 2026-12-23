const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    connectionLimit: 10,
    waitForConnections: true,
    allowPublicKeyRetrieval: true
})

async function getAllUsers(){
    try{
        const [rows] = await db.execute("SELECT * FROM users")
        return rows
    } 
    catch (error) {
        console.error("Error fetching users:", error)
    }
}

async function getUsersById(userId){
    try{
        const sql = "SELECT * FROM users WHERE user_id = ?"
        const [rows] = await db.execute(sql, [userId])
        return rows[0] || null
    }
    catch (error) {
        console.error("Error fetching user by ID:", error)
    }
}

async function getUsersByEmail(userEmail){
    try{
        const sql = "SELECT * FROM users WHERE email = ?"
        const [rows] = await db.execute(sql, [userEmail])
        return rows[0] || null
    }
    catch (error) {
        console.error("Error fetching user by email:", error)
    }
}

async function createUser(user_id, name, email, password, phone, designation, role, status){
    try{
        const sql = "INSERT INTO users (user_id, name, email, password, phone, designation, role, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        const [rows] = await db.execute(sql, [user_id, name, email, password, phone, designation, role, status])
        return rows
    }
    catch (error) {
        console.error("Error creating user:", error)
    }
}

async function updateUser(userId, name, phone, designation){
    try{
        const sql = "UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?"
        const [rows] = await db.execute(sql, [name, phone, designation, userId])
        return rows
    }
    catch (error) {
        console.error("Error updating user:", error)
    }
}

async function updateUserStatus(userId, status){
    try{
        const sql = "UPDATE users SET status = ? WHERE user_id = ?"
        const [rows] = await db.execute(sql, [status, userId])
        return rows
    }
    catch(error){
        console.error("Error updating status:", error)
    }
}

async function deleteUser(userId){
    try{
        const sql = "DELETE FROM users WHERE user_id = ?"
        const [rows] = await db.execute(sql, [userId])
        return rows
    }
    catch(error){
        console.error("Error deleting rows:", error)
    }
}

async function main(){
    try{
        /*
        //1. Display all users
        const users = await getAllUsers()
        console.log("Users:", users)*/


        /*
        //2. Get user by ID
        const userId = 1
        const user = await getUsersById(userId)
        if(user != null){
            console.log("Found User:", user)
        }
        else{
            console.log("User Not Found")
        }*/


        /*
        //3. Get user by Email
        const userEmail = "priya@gmail.com"
        const user = await getUsersByEmail(userEmail)
        if(user != null){
            console.log("Found User:", user)
        }
        else{
            console.log("User Not Found")
        } */


        /*
        //4. Create a new user
        const count = await createUser(7, "aastha", "aastha@gmail.com", "hashed_password7", "1234567890", "Developer", "Student", "Active")
        console.log("Updated count:", count)
        */


        /*
        //5. Update user details
        const count = await updateUser(7, "Aastha Patil", "9876543218", "Senior Developer")
        console.log("Updated count:", count)
        */


        /*
        //6. update user status
        const count = await updateUserStatus(1, "active")
        console.log("Updated count:", count)
        */


        //7. delete user be ID
        const count = await deleteUser(7)
        console.log("Updated count:", count)
    }
    catch (error) {
        console.error("Error in main function:", error)
    }
    finally{
        await db.end()
    }
}

main()