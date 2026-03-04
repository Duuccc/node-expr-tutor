const express = require("express")
const router = express.Router()
const { getHomePage, getABC, getRender, postCreateUser, getCreate, getUpdatePage, postUpdateUser, postConfirmDeleteUser, postHandleRemoveUser } = require("../controllers/home_controller")

router.get("/", getHomePage)

router.get("/abc", getABC)

router.get("/render", getRender)

router.get("/create", getCreate)

router.get("/update/:id", getUpdatePage)

router.post("/create-user", postCreateUser)

router.post("/update-user/:id", postUpdateUser)

router.post("/confirm-delete-user/:id", postConfirmDeleteUser)

router.post("/delete-user/:id", postHandleRemoveUser)

module.exports = router