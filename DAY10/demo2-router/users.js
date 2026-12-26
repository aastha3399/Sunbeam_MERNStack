const express = require('express')
const db = require('./dbConnection')
const {success, error} = require('./apiResponse')

const router = express.Router()

router.get("/", async(req, res) => {
    const sql = "SELECT * FROM users"
    const [rows] = await db.execute(sql)
    res.json(success(rows))
})

router.get("/:userid", async(req, res) => {
    const sql = "SELECT * FROM users WHERE id=?"
    const [rows] = await db.execute(sql, [req.params.userid])
    if(rows[0])
        res.json(success(rows[0]))
    else
        res.json(error("User Not Found for given userId"))
})

module.exports = router
