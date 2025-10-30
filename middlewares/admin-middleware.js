
// const express = require('express');

// const thisIsAdmin = (req, res, next)=>{
//     if(req.userInfo.role !== 'admin'){
//         res.status(203).json({
//             message:"You are not an authenticate admin. You can not access data",
//             status:"failed",
//             success:false,
//         });
//     }
//     next();
// }

// module.exports = thisIsAdmin


const express = require('express');


const thisIsAdmin = (req, res, next)=>{
    if(req.userInfo.role === 'admin'){
        next();
    }
    else{
        return res.status(403).json({
            message:"Access denied. Only authenticate admin can upload images",
            status:"failed",
            success:false,
        });
    }
}

module.exports = thisIsAdmin

