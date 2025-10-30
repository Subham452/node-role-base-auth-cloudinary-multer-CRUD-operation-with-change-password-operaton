
const mongoose = require('mongoose');

const connectMongoDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_KEY);
        console.log("mongodb connected successfully");
    }
    catch(err){
        console.log("Error : ", err);
    }
}

module.exports=connectMongoDB