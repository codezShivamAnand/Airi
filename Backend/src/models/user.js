const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true
    },
    email:{
        type:String,
        required: true,
        unique: true
    },
    password:{
        type:String,
        required: true
    },
    assistantName:{
        type:String,
    },
    assistantImage:{
        type:String,
    },
    history:[{ // whatever the user talks to the assitant 
        type:String
    }]

}, {timestamps:true});
const User = mongoose.model("User", userSchema);
module.exports = User;