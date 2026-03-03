const connection = require("../config/database")
const {getAllUser} = require("../services/CRUDservice")

const getHomePage = async (req, res) => {
    const results = await getAllUser()
    return res.render("home.ejs", { listUsers: results })
}

const getABC = (req, res) => {
    res.send("ABC")
}

const getRender = (req, res) => {
    res.render("sample.ejs")
}

const postCreateUser = async (req, res) => {
    res.send("Create new user")

    let email = req.body.email
    let name = req.body.name
    let city = req.body.city

    const [results, fields] = await connection.query(`select * from Users`)
}

const getCreate = (req, res) => {
    res.render("create.ejs")
}

const getUpdatePage = (req, res) => {
    res.render("edit.ejs")
}

module.exports = {
    getHomePage,
    getABC,
    getRender,
    postCreateUser,
    getCreate,
    getUpdatePage
}