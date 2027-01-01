const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const router = express.Router()
const db = require('./db')
const {success, error} = require('./util')
const {authenticate, authorize} = require('./auth')

/*
router.post("/signin", async (req, res) => {

    const {email, password} = req.body
    const sql = "SELECT * FROM users WHERE email = ?"
    const [rows] = await db.execute(sql, [email])

    if(rows.length == 0){
        res.json(error("Invalid email or password"))
        return
    }

    const user = rows[0]
    if(user.passwd === password){
        const token = jwt.sign({id: user.id, role: user.role}, process.env.JWT_SECRET) 
        res.json(success({token, id: user.id, name: user.name, email: user.email}))
    }
    else{
        res.json(error("Invalid email or password"))
    }
})
*/

router.post("/signin", async (req, res) => {
    const {email, password} = req.body
    const sql = "SELECT * FROM users WHERE email=?"
    const [rows] = await db.execute(sql, [email])
    if (rows.length == 0) {
        res.json(error("Invalid email or password"))
        return
    }
    const user = rows[0]
    const encPasswd = user.passwd // from db
    const isMatched = await bcrypt.compare(password, encPasswd)
    if(isMatched) {
        const token = jwt.sign({id: user.id, role: user.role}, process.env.JWT_SECRET)
        res.json(success({token, id: user.id, name: user.name, email: user.email}))
    } else
        res.json(error("Invalid email or password"))
})

router.patch("/changepasswd/:newpasswd", authenticate, async(req, res) => {
    const sql = "UPDATE users SET passwd=? WHERE id=?"
    const encPasswd = await bcrypt.hash(req.params.newpasswd, 10)
    const [results] = await db.execute(sql, [encPasswd, req.user.id])
    res.json(success(`Password changed: ${results.affectedRows}`))
})

router.get("/profile", authenticate, async(req, res) => {
    const sql = "SELECT * FROM users WHERE id=?"
    const [rows] = await db.execute(sql, [req.user.id])
    const user = {...rows[0], passwd: "*********"}
    //delete user["passwd"]
    res.json(user)
})

module.exports = router