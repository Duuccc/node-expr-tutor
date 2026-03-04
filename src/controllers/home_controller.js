const connection = require("../config/database")
const {getAllUser,getUserById, updateUserByID, deleteUserByID} = require("../services/CRUDservice")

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

const getUpdatePage = async (req, res) => {
    const userId = req.params.id
    
    let user = await getUserById(userId)
    console.log(user)
    res.render("edit.ejs",{user: user})
}

const postUpdateUser = async (req, res) => {

    let userId = req.params.id
    let email = req.body.email
    let name = req.body.name
    let city = req.body.city

    await updateUserByID(email, name, city, userId)

    res.redirect("/")
}

const postConfirmDeleteUser = async (req, res) => {
    const userId = req.params.id
    let user = await getUserById(userId)

    res.render("delete.ejs", { user: user })
}

const postHandleRemoveUser = async (req, res) => {
    userId = req.params.id
    console.log(userId)

    await deleteUserByID(userId)
    res.redirect("/")
}

module.exports = {
    getHomePage,
    getABC,
    getRender,
    postCreateUser,
    getCreate,
    getUpdatePage,
    postUpdateUser,
    postConfirmDeleteUser,
    postHandleRemoveUser
}