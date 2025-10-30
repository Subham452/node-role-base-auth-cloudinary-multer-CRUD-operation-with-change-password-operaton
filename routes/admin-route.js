
const express = require('express');
const authMiddleware = require('../middlewares/auth-middleware');
const adminMiddleware = require('../middlewares/admin-middleware');
const router = express.Router();

router.get('/welcome',authMiddleware, adminMiddleware, (req, res)=>{
    // first it chech user is authenticate or not
    // second it ceck user is admin or not
    res.status(203).json({
        message:"You have the authority to upload image",
        status:"success",
        success:true,
        route:"/api/admin/welcome",
        userInfo:req?.userInfo,
    });
});

module.exports = router
