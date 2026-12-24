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

async function getAllCourses(){
    try{
        const [rows] = await db.execute("SELECT * FROM courses")
        return rows
    }
    catch(error){
        console.error("Error fetching courses:", error)
    }
}

async function getCourseById(courseId){
    try{
        const sql = "SELECT * FROM courses WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows[0] || null
    }
    catch(error){
        console.error("Error fetching courses:", error)
    }
}

async function createCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours, status){
    try{
        const sql = "INSERT INTO courses VALUES (?, ?, ?, ?, ?, ?, ?)"
        const [rows] = await db.execute(sql, [courseId, courseName, description, startDate, endDate, totalPlannedHours, status])
        return rows[courseId]
    }
    catch(error){
        console.error("Error creating courses:", error)
    }
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours){
    try{
        const sql = "UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours, courseId])
        return rows
    }
    catch(error){
        console.error("Error updating course:", error)
    }
}

async function updateCourseStatus(courseId, status){
    try{
        const sql = "UPDATE courses SET status = ? WHERE course_id = ?"
        const [rows] = await db.execute(sql, [status, courseId])
        return rows
    }
    catch(error){
        console.error("Error updating course:", error)
    }
}

async function deleteCourse(courseId){
    try{
        const sql = "DELETE FROM courses WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows
    }
    catch(error){
        console.error("Error deleting rows:", error)
    }
}

async function getCourseByStatus(status){
    try{
        const sql = "SELECT * FROM courses WHERE status = ?"
        const [rows] = await db.execute(sql, [status])
        return rows[0]
    }
    catch(error){
        console.log("Error fecting course:", error)
    }
}

async function main(){
    try{
        /*
        //1. get all users
        const courses = await getAllCourses()
        console.log("Courses :", courses)
        */


        /*
        //2. get courses by Id
        const course = await getCourseById(1)
        if(course != null){
            console.log("Found Course:", course)
        }
        else{
            console.log("Course Not Found")
        }
        */


        /*
        //3. create new course
        const course = await createCourse(6, "NLP", "Natural Language Processing", "2026-11-01", "2027-01-30", 100, "ongoing")
        console.log("New Course:", course)
        */


        /*
        //4. update course
        const count = await updateCourse(6, "nlp", "natural language processing", "2027-05-01", "2027-07-30", 120)
        console.log("Updated count:", count)
        */


        /*
        //5. update course status
        const count = await updateCourseStatus(6, "planned")
        console.log("Updated count:", count)
        */


        /*
        //6. delete course
        const count = await deleteCourse(6)
        console.log("Updated Count:", count)
        */


        //7. get course by status
        const course = await getCourseByStatus("planned")
        console.log("Course:", course)
    }
    catch(error){
        console.error("Error in main function:", error)
    }
    finally{
        await db.end()
    }
}

main()