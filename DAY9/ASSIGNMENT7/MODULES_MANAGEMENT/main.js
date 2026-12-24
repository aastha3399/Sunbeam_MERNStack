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

async function getAllModules(){
    try{
        const [rows] = await db.execute("SELECT * FROM modules")
        return rows
    }
    catch(error){
        console.error("Error fetching modules:", error)
    }
}

async function getModuleById(moduleId){
    try{
        const sql = "SELECT * FROM modules WHERE module_id = ?"
        const [rows] = await db.execute(sql, [moduleId])
        return rows[0] || null
    }
    catch (error) {
        console.error("Error fetching module by ID:", error)
    }
}

async function getModuleByCourse(courseId){
    try{
        const sql = "SELECT * FROM modules WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows
    }
    catch (error) {
        console.error("Error fetching module by course:", error)
    }
}

async function createModule(moduleId, courseId, moduleName, description, plannedHours, status){
    try{
        const sql = "INSERT INTO modules VALUES (?, ?, ?, ?, ?, ?)"
        const [rows] = await db.execute(sql, [moduleId, courseId, moduleName, description, plannedHours, status])
        return rows.affectedRows
    }
    catch (error) {
        console.error("Error creating module:", error)
    }
}

async function updateModule(moduleId, moduleName, description, plannedHours){
    try{
        const sql = "UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE module_id = ?"
        const [rows] = await db.execute(sql, [moduleName, description, plannedHours, moduleId])
        return rows.affectedRows
    }
    catch (error) {
        console.error("Error updating module:", error)
    }
}

async function updateModuleStatus(moduleId, status){
    try{
        const sql = "UPDATE modules SET status = ? WHERE module_id = ?"
        const [rows] = await db.execute(sql, [status, moduleId])
        return rows.affectedRows
    }
    catch(error){
        console.error("Error updating status:", error)
    }
}

async function deleteModule(moduleId){
    try{
        const sql = "DELETE FROM modules WHERE module_id = ?"
        const [rows] = await db.execute(sql, [moduleId])
        return rows
    }
    catch(error){
        console.error("Error deleting rows:", error)
    }
}
async function main() {
    try{
        /*
        //1. Display all modules
        const modules = await getAllModules()
        console.log("Modules:", modules)
        */


        /*
        //2. Get module by ID
        const moduleId = 1
        const module = await getModuleById(moduleId)
        if(module != null){
            console.log("Found Module:", module)
        }
        else{
            console.log("Module Not Found")
        }
        */


        /*
        //3. Get module by courseId
        const courseId = 1
        const module = await getModuleByCourse(courseId)
        if(module != null){
            console.log("Found Module:", module)
        }
        else{
            console.log("Module Not Found")
        } 
        */


        /*
        //4. Create a new module
        const count = await createModule(8, 2, "NLP", "Natural Language Processing", 60, "planned")
        console.log("Updated count:", count)
        */


        /*
        //5. Update module details
        const count = await updateModule(8, "nlp", "natural language processing", 50)
        console.log("Updated count:", count)
        */


        /*
        //6. update module status
        const count = await updateModuleStatus(8, "ongoing")
        console.log("Updated count:", count)
        */


        
        //7. delete module by ID
        const count = await deleteModule(8)
        console.log("Updated count:", count)
        
    }
    catch(error){
        console.error("Error in main function")
    }
    finally{
        await db.end()
    }
}

main()