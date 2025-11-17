const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require('dotenv').config();

// exports.signUp = async(req,res)=>{
//     try{
//         const {name,email,password} = req.body;
//         if(!name || !email || !password){
//             return res.json({status: false, message:"required field missing"});
//         }

//         const emailExist = await User.findOne({email});
//         if(emailExist)
//             return res.json({status: false, message:"email alr exist"});

//         if(password.length < 6 )
//             return res.json({status: false, message:"password must be atleast 6 characters!"});


//         const hashedPassword = await bcrypt.hash(password, 10);

//         const user = await User.create({
//             name,
//             password:hashedPassword,
//             email
//         });

//         const token = jwt.sign({ id: user._id }, process.env.jwt_SECRETKEY, {expiresIn:"7d"} );

//         res.cookie("token", token, {
//             httpOnly:true,
//             maxAge: 7*24*60*60*1000,
//             sameSite:"Strict",
//             secure:false
//         })

//         return res.status(201).json({status:false, user, message:"Signup succeffuly"});

//     }catch(error){
//         return res.status(500).json({status:false, message:error.message});
//     }
// }
exports.signUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.json({ status: false, message: "Required field missing" });
    }

    const emailExist = await User.findOne({ email });
    if (emailExist)
      return res.json({ status: false, message: "Email already exists" });

    if (password.length < 6){
      return res.status(400).json({ status: false, message: "Password must be at least 6 characters!" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      password: hashedPassword,
      email
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRETKEY, { expiresIn: "7d" });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7*24*60*60*1000,
      sameSite: "Strict",
      secure: false
    });

    return res.status(201).json({ status: true, message: "Signup successfully", user });

  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.login = async(req,res)=>{
    try{
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({status: false, message:"Invalid Credentials"});
        }

        const user = await User.findOne({email});
        if(!user)
            return res.status(400).json({status: false, message:"email doesn't exist"});

        const matchPassword = await bcrypt.compare(password, user.password );
        if(!matchPassword)
            return res.status(400).json({status: false, message:"Incorrect password"});

        const token = jwt.sign({id:user._id}, process.env.JWT_SECRETKEY, {expiresIn:"7d"} );

        res.cookie("token", token, {
            httpOnly:true,
            maxAge: 7*24*60*60*1000,
            sameSite:"Strict", //  "None" + secure:true in production
            secure:false
        })

        // const {password: _, ...userWithoutPassword} = user._doc;
        // console.log("userWithoutPassword: ", userWithoutPassword);
                  //OR
        const userWithoutPassword = await User.findById({_id:user._id}).select("-password");
        // console.log("userWithoutPassword: ", userWithoutPassword);

        return res.status(200).json({ status: true, user: userWithoutPassword });

    }catch(error){
      console.log(error.message);
        return res.status(500).json({status:false, message:`login error`});
    }
}

exports.logout = async(req,res)=>{
    //cookie se token remove -> logout 
    try{
        res.clearCookie("token");
        return res.status(200).json(user, {message:"logout Successfully"});
    }catch(error){
        return res.status(500).json({status:false, message:`logOut error ${error.message}`});

    }
}