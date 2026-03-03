require("dotenv").config()
const express = require("express")
const path = require("path")
const configViewEngine = require("./config/view_engine")
const webRoutes = require("./routes/web")
const mysql = require("mysql2")
const connection = require("./config/database")

const app = express()
const port = process.env.PORT || 8888

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

configViewEngine(app)

app.use("/", webRoutes)

app.listen(port, () => {
    console.log(`Example app is listening on port ${port}`)
})



