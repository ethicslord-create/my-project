const express=require('express')
const { helloCategory, postCategory, listCategory, singleCategory, updateCategory, deleteCategory } = require('../controllers/categoryController')
const router = express.Router()


router.get('/welcome',helloCategory);
router.post('/postCategory',postCategory)
router.get('/listCategory',listCategory)
router.get('/singleCategory/:id',singleCategory)
router.put('/updateCategory/:id',updateCategory)
router.delete('/deleteCategory/:id',deleteCategory)
module.exports = router