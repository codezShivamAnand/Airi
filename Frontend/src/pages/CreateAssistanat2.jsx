import React, {useContext, useState} from 'react'
import {userDataContext} from "../context/userContext";
import axios from 'axios';
import { useNavigate } from "react-router";
import { FaArrowLeft } from "react-icons/fa";

const CreateAssistanat2 = () => {
  const {userData, backendImage, selectedImage, serverUrl, setUserData, loading, setLoading,} = useContext(userDataContext);
  const [assistantName, setAssistantName] = useState( userData ?.assistantName || "");
  const navigate = useNavigate();


  const handleUpdateAssistant = async()=>{
    setLoading(true);
    try {
      let formData = new FormData();
      formData.append("assistantName", assistantName);
      if(backendImage){
        formData.append("assistantImage", backendImage); // multer me assistantImage ke name se liya hai image 
      }else{
        formData.append("imageUrl", selectedImage); // multer me imageUrl ke name se liya hai image 
      }
      const res = await axios.put(`${serverUrl}/api/user/update`, formData, {withCredentials:true})
      console.log(res.data);
      setUserData(res.data.user);
      setLoading(false);
      navigate("/");
    } catch (error) {
      console.log("error updating assistant", error);
      setLoading(false);

    }
  }
  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[#201f1f] to-[#03034d] flex justify-center items-center flex-col relative">
      
      <FaArrowLeft className="absolute top-[30px] left-[30px] text-white text-2xl cursor-pointer w-[25px] h-[25px]" 
        onClick={()=>navigate("/createAssistanat") } 
      />

      <h1 className="text-white text-[35px] text-center mb-7 ">Enter Your <span className="text-blue-200 text-[40px]">Assistant Name</span></h1>
      <input
         type="text" 
         placeholder='enter your assistant name'
         required
         value={assistantName}
         className="w-full max-w-[500px] h-[50px] px-[20px] py-[10px] rounded-full border border-white bg-transparent text-white text-[18px] placeholder-gray-100 "
         onChange={(e)=>setAssistantName(e.target.value)}
      />
      {assistantName && 
        <button className="rounded-full text-semibold text-[19px] text-[white] min-w-[150px] h-[50px] shadow-lg bg-transparent hover:bg-blue-400 mt-[30px] cursor-pointer" type="submit" 
          onClick={()=> {
              handleUpdateAssistant()
            }} disabled = {loading}>
            {loading ? "Loading..." : "Create Assistant" }
        </button>
      }

    </div>
  )
}

export default CreateAssistanat2
