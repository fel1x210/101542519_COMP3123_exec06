const express = require("express")
const booksRoutes = require("./routes/books")
const mongoose = require("mongoose")

const app = express()

const SERVER_PORT = process.env.SERVER_PORT || 3001
const DB_CONNECTION_STRING = process.env.DB_CONNECTION_STRING || "mongodb+srv://luunguyenminhtriet021025_db_user:Nguyenthihang021025@cluster0.oxpcwwt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

app.use(express.json())
app.use(express.urlencoded())


app.use("/api/v1", booksRoutes)

app.route("/")
    .get((req, res) => {
        res.send("<h1>MogoDB + Mongoose Example</h1>")
    })

mongoose.connect(DB_CONNECTION_STRING).then (() => {
    console.log("Connected to the database")
}).catch((err) => {
    console.log("Cannot connect to the database", err)
})

app.listen(SERVER_PORT, () =>{
    console.log(`Server running at http://localhost:${SERVER_PORT}/`)
})
