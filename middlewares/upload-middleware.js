
const multer = require('multer');
const path = require('path');
//set our multer storage

const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, "uploads/")
    },
    filename : function(req, file, cb){
        cb(null,
            file.filename + "-" + Date.now() + path.extname(file.originalname)

        )
    }
});

//file filter funtion
const checkFileFilter = (req,file, cb)=>{
    //ckeck image or not
    if(file.mimetype.startsWith('image')){
        cb(null, true)
    }else{
        // When passing an Error, you should pass 'false' to reject the file
        cb(new Error("Not an image! Please upload only image"), false); 
    }
    // else{
    //     cb(new Error("Not an image! Please upload only image"));
    // }
}

const upload = multer({
    storage: storage,
    fileFilter: checkFileFilter,
    limits: {
        // CRITICAL FIX: Changed comma to colon (key: value)
        fileSize: 5 * 1024 * 1024, // 5mb file limit
    }
});

module.exports = upload

// multer-middleware
// module.exports = ({
//     storage: storage,
//     fileFilter: checkFileFilter,
//     limits: {
//         fileSize: 5 * 1024 * 1024, //5mb file limit
//     }
// })

// module.exports = upload



