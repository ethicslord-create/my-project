const multer = require('multer');
const fs = require('fs');
const path = require('path')


const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        let FileDestination = 'public/uploads/'
        //check if directory exists
        if(!fs.existsSync(FileDestination)) {
            fs.mkdirSync(FileDestination,{recursive:true})
            //recursice true means it creates parent and sub folder
            cb(null,FileDestination)
        }
        else{
            cb(null,FileDestination)
        }
    },
    filename:(req,file,cb)=>{
        let filename=path.basename(file.originalname,path.extname(file.originalname))
        //path.basename(images/abcd.jpg,.jpg)
        //return abcd
        let ext = path.extname(file.originalname)
        // .jpg
        cb(null,filename+'_'+Date.now()+ext)
        //abcd_43445648.jpg
    }
})
let imageFilter =(req,file,cb)=>{
    if(!file.originalname.match(/\.(jpg|png|jpeg|svg|jfif|PNG|JPG|JPEG|SVG|JFIF)$/)){
        return cb(new Error('You can only upload image file'),false)
    }
    else{
        cb(null,true)
    }
}

let upload = multer({
    storage:storage,
    fileFilter:imageFilter,
    limits:{
        fileSize:2000000 //2mb
    }
})
module.exports = upload