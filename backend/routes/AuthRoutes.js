const Authcontroller = require ("../controller/Authcontroller")

const express = require ("express")

const router = express.Router();


router.post ("/register",Authcontroller.register)
router.post ("/login",Authcontroller.login)

module.exports = AuthRouter = router

