const Category = require('../models/categoryModel')

exports.helloCategory=(req,res)=>{
res.send("Welcome")
}

//to post/insert category value
exports.postCategory=async(req,res)=>{
    let category = new Category({
        category_name:req.body.category_name
    })
    category  = await category.save()
    if (!category){
        return res.status(400).json({error:"Something went Wrong"})
    }
    res.send(category)
}

////to fetch or get back category
exports.listCategory=async(req,res)=>{
    const category = await Category.find()
     if (!category){
        return res.status(400).json({error:"Something went Wrong"})
    }
    res.send(category)
}
//to fetch a single category through id
exports.singleCategory=async(req,res)=>{
    const category = await Category.findById(req.params.id)
     if (!category){
        return res.status(400).json({error:"Something went Wrong"})
    }
    res.send(category)
}

//to update the Category
exports.updateCategory=async(req,res)=>{
    const category = await Category.findByIdAndUpdate(
        req.params.id,
        {
            category_name:req.body.category_name
        },
        {new:true}
    )
     if (!category){
        return res.status(400).json({error:"Something went Wrong"})
    }
    res.send(category)
}

//to delete the category
exports.deleteCategory=async(req,res)=>{
    const category = await Category.findByIdAndDelete(req.params.id).then(category=>{
        if(!category){
            return res.status(400).json({error:"Category Not Found"})
        }
        else{
            return res.status(200).json({message:"Category Deleted"})
        }
    })
    .catch(err=>{
        return res.status(400).json({error:err})
    })
}