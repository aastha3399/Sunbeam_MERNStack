const express = require("express")
const dotenv = require("dotenv")
dotenv.config()

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello from Express JS!")    
})

app.get("/greet", (req, res) => {
    res.send("Good Morning, User!!")
})

app.get("/product", (req, res) => {
    res.json({
        id: 1,
        title: "iPhone 18 Pro",
        price: 120000
    })
})

app.post("/product", (req,res) => {
    console.log("new product received:", req.body)
    res.send("Product Saved")
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started at port ${PORT}`);
});