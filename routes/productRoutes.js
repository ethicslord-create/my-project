const express=require('express')
const router = express.Router()
const { postProduct, productDetails, singleProduct, updateProduct, deleteProduct } = require('../controllers/productController')
const { productValidation }=require('../validation/index')
const upload = require('../middleware/file-upload')



router.post('/postProduct',upload.single('product_image'),productValidation,postProduct)
router.get('/productDetail',productDetails)
router.get('/singleProduct/:id',singleProduct)
router.put('/updateProduct/:id',updateProduct)
router.delete('/deleteProduct/:id',deleteProduct)

module.exports = router 