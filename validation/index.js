exports.productValidation=(req,res,next)=>{
req.check('product_name','Product Name is required').notEmpty()
req.check('product_price','Product price is required').notEmpty()
.isNumeric()
.withMessage('price only accepts numberic value')
req.check('countInStock','Stock Quantity is required').notEmpty()
.isNumeric()
.withMessage('Stock quantity must be numeric')
req.check('product_description','Description is required').notEmpty()
.isLength({min:20})
.withMessage('Description must be more than 20 characters')
req.check('category','Category is required').notEmpty()

const errors = req.validationErrors()
if(errors){
    const showError = errors.map(err=>err.msg)[0]
    return res.status(400).json({error:showError})
}
next()

}