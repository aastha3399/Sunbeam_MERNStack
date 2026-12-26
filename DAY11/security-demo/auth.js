const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')
const {success, error} = require('./utils')

//middleware
const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1]

    // if no token found, in authorization header, return error
    if(!token){
        res.json(error("Invalid token"))
        return
    }

    // verify the token and if valid, save the payload into a new "user" field of req
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    console.log("New Req:", req.url, "by user", req.user)

    next()
}

module.exports = {authenticate}