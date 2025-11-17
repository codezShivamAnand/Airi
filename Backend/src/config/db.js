const mongoose = require("mongoose");
require('dotenv').config()

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.mongoURL);
        console.log("DB CONNECTED");
    }catch(error){
        console.log(error.message);
    }
}
module.exports = connectDB;