import React,{useState, useContext} from 'react'
import bg from "../assets/authBg.png";
import { IoEye } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";
import { useNavigate } from "react-router";
import {userDataContext} from "../context/userContext";
import axios from 'axios';

function SignUp() {
    const [showpassword, setShowpassword] = useState(false);
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email,setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [err,setErr] = useState("");
    const {serverUrl, userData, setUserData, loading, setLoading} = useContext(userDataContext);
    
    const handleSignup = async(e)=>{
        e.preventDefault();
        // console.log("handleSignup");
        setErr("");
        setLoading(true);
        try{
            let res = await axios.post(`${serverUrl}/api/auth/signup`, {name, email, password}, {withCredentials:true});
            console.log("response", res);
            setLoading(false);
            setUserData(res.data.user);
            navigate("/createAssistanat");
        }catch(error){
          console.log("❌ Signup failed", error.message);
          setLoading(false);
          setErr(error.response.data.message);
          setUserData(null);

        }
    }

  return (
    <div className = 'w-full h-[100vh] bg-cover bg-center flex justify-center items-center' style={{backgroundImage:`url(${bg})`}}>
      <form className='w-[90%] h-[600px] max-w-[500px] bg-[#00000085] backdrop-blur shadow-lg shadow-black flex flex-col items-center justify-center gap-[20px] px-[15px]' onSubmit={handleSignup}>
        <h1 className='text-white text-[30px] font-semibold mb-[30px]'>Register to <span className='text-blue-400'> Virtual Assistant</span> </h1>
        <input
         type="text" 
         placeholder='Enter your name'
         className="w-full h-[50px] px-[20px] py-[10px] rounded-full border border-white bg-transparent text-white text-[18px] placeholder-gray-100 "
         required
         value={name}
         onChange={(e)=>setName(e.target.value)}
         />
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
         <button className="rounded-full text-semibold text-[19px] text-[white] min-w-[150px] h-[50px] shadow-lg bg-transparent hover:bg-blue-400 mt-[10px]" type="submit" disabled = {loading}>{loading ? "Loading..." : "Sign Up"}</button>
        <p className="text-[white] text-[16px] cursor-pointer" onClick={()=>navigate("/signin")} >Already have an account ? <span className="text-blue-500">Sign In</span></p>
      </form>
    </div>
  )
}

export default SignUp;
