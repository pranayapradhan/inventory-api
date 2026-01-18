const authRouter = require("express").Router()
const bodyValidator = require("../../middleware/request-validate.middleware");
const authCrtl = require("./auth.controller");
const { RegisterDTO } = require("./auth.validator");


authRouter.post('/register', bodyValidator(RegisterDTO), authCrtl.registerUser)
authRouter.get('/activate/:token', authCrtl.activateUser)
authRouter.post('/login', authCrtl.loginUser)
authRouter.post('/forget-password', authCrtl.forgetPasswordRequest)
authRouter.get('/forget-password-verify/:token', authCrtl.forgetPasswordVerifyToken)
authRouter.put('/reset-password', authCrtl.resetPassword)
authRouter.get('/me', authCrtl.loggedInUserProfile)
authRouter.get('/logout', authCrtl.logoutUser)
authRouter.put('/user/:id', authCrtl.updateUserById)

module.exports = authRouter