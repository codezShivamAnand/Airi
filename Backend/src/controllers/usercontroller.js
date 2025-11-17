const User = require("../models/user");
const uploadOnCloudinary = require("../config/cloudinary");
const geminiResponse = require("../config/gemini");
const moment = require('moment');

exports.currentUser = async(req,res)=>{
    console.log("Current userId from middleware:", req.userId)
    try{
        const _id = req.userId;
        // console.log(_id);
        const user = await User.findById(_id).select("-password");
        if(!user)
            return res.status(400).json({
                status:false, 
                message:"User not found"
            }) 
        return res.status(200).json({
            status:true,
            user
        })
        
    }catch(error){
        console.log(error);
        return res.status(400).json({
            status:false, 
            message:"Error fetching User"
        }) 
    }
}

// all 7 pre images -> db 
// upload image by user -> multer/cloudinary
exports.updateAssistant = async(req,res)=>{ // name and image 
    const {assistantName, imageUrl} = req.body; // coming from frontend 
    console.log("req.body of updateAssistant", req.body);
    console.log("req.file", req.file);

    try {
        let assistantImage; // cloudinary URL 
        if(req.file){
            assistantImage = await uploadOnCloudinary(req.file.path)
        }else{
            assistantImage = imageUrl;
        }

        //find user 
        const user = await User.findByIdAndUpdate(req.userId, 
            {assistantName, assistantImage}, {new:true}).select("-password");
        
        res.status(200).json({
            success:true,
            message:"update assistant successfull",
            user
        })
        
    } catch (error) {
        console.log(error);
        res.status(400).json({
            success:false,
            message:"update assistant error",
        })
    }
}

exports.askToAssistant = async(req,res)=>{
    try {
        const {command} = req.body;
        // console.log(command);

        const user = await User.findById(req.userId);
        if(!user) return res.status(400).json({success:false, message:"couldnt find user"});
        const userName = user.name;
        const assistantName = user.assistantName;

        const reply = await geminiResponse({command, assistantName, userName});
        if(!reply) return res.status(400).json({success:false, message:"i don't understand"});

        const jsonMatch = reply.match(/{[\s\S]*}/);
        if(!jsonMatch) return res.status(400).json({success:false, message:"i don't understand"});

        const gemResult = JSON.parse(jsonMatch[0]);
        console.log(gemResult);
        const {type} = gemResult;

        switch(type){
            case 'get-date':
                return res.json({
                    type, 
                    userInput: gemResult.userInput,
                    response:`current data is ${moment().format("YY-MM-DD")}`
                });
            case 'get-time':
                return res.json({
                    type, 
                    userInput: gemResult.userInput,
                    response:`current time is ${moment().format("hh-mm A")}`
                });
            case 'get-day':
                return res.json({
                    type, 
                    userInput: gemResult.userInput,
                    response:`Today is ${moment().format("dddd")}`
                }); 
            case 'get-month':
                return res.json({
                    type, 
                    userInput: gemResult.userInput,
                    response:`Month is ${moment().format("MMMM")}`
                }); 
            case 'general' :
            case 'google-search' :
            case 'youtube-search' :
            case 'youtube-play' :
            case 'instagram-open' :
            case 'facebook-open' :
            case 'whatsapp-open' :
            case 'weather-show' :
            case 'spotify-play' :
                return res.status(200).json({
                    type,
                    userInput: gemResult.userInput,
                    response: gemResult.response,
                });
            default :
                return res.status(400).json({
                    response: "I didn't understand that command."
                });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({success:false, message: "Ask assistant failed" });
    }
}