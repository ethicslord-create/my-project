const express = require('express')
const { userRegister, postEmailConfirmation } = require('../controllers/authController')
const router = express.Router()


router.post('/register',userRegister)
router.post('/confirmation/:token',postEmailConfirmation)


module.exports = router


