const Product = require('../models/productModel')

//to post category
exports.postProduct = async(req,res)=>{
    let product = new Product({
        product_name:req.body.product_name,
        product_price:req.body.product_price,
        countInStock:req.body.countInStock,
        product_description:req.body.product_description,
        product_image:req.file.path,
        product_rating:req.body.product_rating,
        category:req.body.category,
    })
    product = await product.save()
    if(!product){
        return res.status(400).json({error:"Something went wrong!!!"})
    }
    res.send(product)
}

//To fetch all product Details
exports.productDetails = async(req,res)=>{
    const product = await Product.find()
    if(!product){
        res.status(400).json({error:"Someting Went Wrong"})
    }
    res.send(product)
}

//To fetch single product Detail
exports.singleProduct = async(req,res)=>{
    const product = await Product.findById(req.params.id)
     if(!product){
        res.status(400).json({error:"Someting Went Wrong"})
    }
    res.send(product)
}

//To update the product details
exports.updateProduct = async(req,res)=>{
    const product = await Product.findByIdAndUpdate(
        req.params.id,
        {
        product_name:req.body.product_name,
        product_price:req.body.product_price,
        countInStock:req.body.countInStock,
        product_description:req.body.product_description,
        product_image:req.file.path,
        product_rating:req.body.product_rating,
        category:req.body.category,
        },
        {new:true}
    )
     if(!product){
        res.status(400).json({error:"Someting Went Wrong"})
    }
    res.send(product)
}

//To delete any product
exports.deleteProduct = async(req,res)=>{
    const product = await Product.findByIdAndDelete(req.params.id)
    .then(category=>{
        if(!category){
            return res.status(400).json({error:"Category Not Found"})
        }
        else{
            return res.status(200).json({message:"Category Deleted"})
        }
    })
    .catch(
        err=>{
            return res.status(400).json({error:err})
        }
    )
}