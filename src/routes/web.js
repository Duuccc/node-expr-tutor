const express = require("express")
const router = express.Router()
const { getHomePage, getABC, getRender, postCreateUser, getCreate, getUpdatePage } = require("../controllers/home_controller")

router.get("/", getHomePage)

router.get("/abc", getABC)

router.get("/render", getRender)

router.get("/create", getCreate)

router.get("/update/:id", getUpdatePage)

router.post("/create-user", postCreateUser)

module.exports = router