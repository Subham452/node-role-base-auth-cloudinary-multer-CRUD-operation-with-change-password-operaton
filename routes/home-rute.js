
const express = require('express');
const users = require('../models/users');
const authMiddleware = require('../middlewares/auth-middleware');
const router = express.Router();

// const ckeckUserIsExist = 

router.get('/welcome', authMiddleware ,(req, res)=>{
    //by adding authMiddleware we can get the userInfo

    const {userName, email, password, role} = req?.userInfo;
    res.status(200).json({
        message:"welcome to home page",
        status:"success",
        // userInfo:{
        //     userName:userName,
        //     email:email,
        //     passwrd:password,
        //     role:role,
        // }
        userInfo:req.userInfo,
    });
});


module.exports = router;

