
const express = require('express');
const users = require("../models/users");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
// const saltRounds = 10;
const myPlaintextPassword = 's0/\/\P4$$w0rD';
const someOtherPlaintextPassword = 'not_bacon';

const route = express.Router();

const registerUser = async (req, res) => {
    try {
        const { userName, email, password, role } = req?.body;

        // const hashPasword = password;
        const saltRounds = 10; // Define saltRounds inside the async function or globally
        const hashPassword = await bcrypt.hash(password, saltRounds);

        const checkIfUserExist = await users.findOne({
            $or: [{ userName: userName }, { email: email }],
        })

        if (checkIfUserExist) {
            res.status(203).json({
                message: "This user is already exits. Please provide a new username",
                status: "failed",
                success: false,
            });
        }
        const userInfo = await users.create({
            userName: userName,
            email: email,
            password: hashPassword,
            role: role,
        });

        if (userInfo) {
            res.status(200).json({
                message: "Successfully created a user",
                status: "success",
                success: true,
                data: userInfo,
            });
        }
    }
    catch (err) {
        res.status(500).json({
            message: err.message,
            status: error,
            success: false,
        });
    }
}

const loginUser = async (req, res) => {
    try {
        const { userName, password } = req?.body;

        const user = await users.findOne({
            $or: [{ userName: userName }, { password: password }],
        });

        if (!user) {
            res.status(202).json({
                message: "Invalid user",
                status: "failed",
                success: false,
            });
        }


        const checkPasswordIsMatch = await bcrypt.compare(password, user?.password);

        if (!checkPasswordIsMatch) {
            res.status(200).json({
                message: "Invalid credential. Inavalid username or password",
                status: "failed",
                success: false,
            });
        }

        const accessToken = jwt.sign({
            id: user?._id,
            userName: user?.userName,
            email: user?.email,
            role: user?.role,
        }, process.env.JWT_KEY, {
            expiresIn: "15m",
        });

        // with this accessToken, we can access userInfo for 15min

        res.status(203).json({
            message: "Successfully creted a access token",
            status: "success",
            success: true,
            accessToken: accessToken,
        });
    }

    catch (err) {
        res.json({
            message: err.message,
            status: "error",
            success: false,
        })
    }
}

const changePassword = async (req, res) => {
    const { oldPassword, newPassword } = req.body;

    const userId = req.userInfo.id;

    const user = await users.findById(userId);

    if (!user) {
        res.status(404).json({
            message: "User not found",
            status: "failed",
            success: false,
        });
    }

    // check the password is correct
    const saltRounds = 10; // Define saltRounds inside the async function or globally
    // const hashPassword = await bcrypt.hash(password, saltRounds);
    const isPasswordMatch = await bcrypt.compare(oldPassword, user.password);

    if(!isPasswordMatch){
        return res.status(400).json({
            message:"Old password not match with new password",
            status:"failed",
            success:true,
        });
    }
    // const saltRounds = 10;
    const hashPassword = await bcrypt.hash(newPassword, saltRounds);

    // update user password to hashPassword
    user.password = hashPassword;
    await user.save();

    return res.status(200).json({
        message:"Password change successfully",
        status:"success",
        success:true,
    });
    
}

module.exports = {
    registerUser,
    loginUser,
    changePassword,
}
