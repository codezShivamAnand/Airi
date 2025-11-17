import React,{useState, useContext} from 'react'
import bg from "../assets/authBg.png";
import { IoEye } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";
import { useNavigate } from "react-router";
import {userDataContext} from "../context/userContext";

import axios from 'axios';

function SignIn() {
    const [showpassword, setShowpassword] = useState(false);
    const navigate = useNavigate();
    const [email,setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [err,setErr] = useState("");
    const {serverUrl, userData, setUserData, loading, setLoading } = useContext(userDataContext);

    const handleSignIn = async(e)=>{
        e.preventDefault();
        // console.log("handleSignup");
        setErr("");
        setLoading(true);
        try{
          let res = await axios.post(`${serverUrl}/api/auth/login`, {email, password}, {withCredentials:true});
          console.log("response", res);
          setLoading(false);
          setUserData(res.data.user);
          navigate("/");
        }catch(error){
          console.log("❌ Login failed", error);
          setLoading(false);
          setErr(error.response.data.message ||  "Login failed. Please try again.");
          setUserData(null);
        }
    }

  return (
    <div className = 'w-full h-[100vh] bg-cover bg-center flex justify-center items-center' style={{backgroundImage:`url(${bg})`}}>
      <form className='w-[90%] h-[600px] max-w-[500px] bg-[#00000085] backdrop-blur shadow-lg shadow-black flex flex-col items-center justify-center gap-[20px] px-[15px]' onSubmit={handleSignIn}>
        <h1 className='text-white text-[30px] font-semibold mb-[30px]'>Login to <span className='text-blue-400'> Virtual Assistant</span> </h1>
         <input
         type="email" 
         placeholder='Email'
         required
         value={email}
         onChange={(e)=>setEmail(e.target.value)}
         className="w-full h-[50px] px-[20px] py-[10px] rounded-full border border-white bg-transparent text-white text-[18px] placeholder-gray-100 "
         />
         <div className="w-full h-[50px] rounded-full border border-white bg-transparent text-white text-[18px] relative">
            <input 
                type={showpassword ? "text" : "password"} 
                placeholder='Password' 
                required
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                className="w-full h-[50px] px-[20px] py-[10px] rounded-full border border-white bg-transparent text-[white] text-[18px] placeholder-white 
            "/>
            {!showpassword && <IoEye className="absolute top-[17px] right-[20px] h-[25px] w-[25px] text-[white] " onClick={()=>setShowpassword(true)}/>}
            {showpassword && <IoEyeOff className="absolute top-[17px] right-[20px] h-[25px] w-[25px] text-[white] " onClick={()=>setShowpassword(false)}/>}
         </div>
         {err.length > 0 && <span className="text-red-500">*{err}</span>}
         <button className="rounded-full text-semibold text-[19px] text-[white] min-w-[150px] h-[50px] shadow-lg bg-transparent hover:bg-blue-400 mt-[10px]" type="submit" disabled={loading}>{loading ? "Loading.." : "Login"}</button>
        <p className="text-[white] text-[16px] cursor-pointer" onClick={()=>navigate("/signup")} >Dont't have an account ? <span className="text-blue-500">Sign Up</span></p>
      </form>
    </div>
  )
}

export default SignIn
