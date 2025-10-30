
const express = require('express');

const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next)=>{
        const authHeader = req.headers["authorization"];
        console.log("authHeader:", authHeader);

        // we get -> Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3NjE2MjUxNTUsImV4cCI6MTc2MTYyNjA1NX0.kuKt9FwLcaF-u04X_SzrdC4kCJ6GfcywggSiOGia8fk
        // here out data is eyjhb...., to access that we have to separate bearere from it
        // berer is word, so we spli it and access second word
        const token = authHeader && authHeader.split(" ")[1];

        if(!token){
            return res.status(400).json({
                message:"Unothorized user, please first register or login to access",
                status:"failed",
                success:false,
            });
        }
    try{

        // now we have user here, now decode the user info like get -> userName, email, password, role
        const decodedTokenInfo = jwt.verify(token, process.env.JWT_KEY);

            console.log("decodedInfo:", decodedTokenInfo);

            // store this decodedInfo to a verible to access in other gapes

            req.userInfo = decodedTokenInfo;
            next();
            console.log("user-middleware called");
        // }

    }
    catch(err){
        res.status(500).json({
            message:err.message,
            status:"error",
            success:false,
        });
    }
}

module.exports = authMiddleware
