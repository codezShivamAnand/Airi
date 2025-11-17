import React, {useRef, useContext} from 'react'
import Card from "../components/Card";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.jpg";
import image3 from "../assets/authBg.png";
import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";
import image6 from "../assets/image6.jpeg";
import image7 from "../assets/image7.jpeg";
import {userDataContext} from "../context/userContext";
import { RiImageAddLine } from "react-icons/ri";
import { useNavigate } from "react-router";
import { FaArrowLeft } from "react-icons/fa";


function CreateAssistanat() {
    const {loading, setLoading, backendImage, setBackendImage,frontendImage, setFrontendImage, selectedImage, setSelectedImage} = useContext(userDataContext);
    const inputImage = useRef();
    const navigate = useNavigate();

    const handleImage = (e)=>{
        const file = e.target.files[0]
        setBackendImage(file);
        setFrontendImage(URL.createObjectURL(file));
    }
  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[#201f1f] to-[#03034d] flex justify-center items-center flex-col relative">
      
      <FaArrowLeft className="absolute top-[30px] left-[30px] text-white text-2xl cursor-pointer w-[25px] h-[25px]" 
        onClick={()=>navigate("/") } 
      />
      
      <h1 className="text-white text-[40px] text-center mb-7">Select your <span className="text-blue-200">Assistant Image</span></h1>
      <div className="w-[90%] max-w-[60%] flex justify-center items-center flex-wrap gap-16">
        <Card image={image1}/>
        <Card image={image2}/>
        <Card image={image3}/>
        <Card image={image4}/>
        <Card image={image5}/>
        <Card image={image6}/>
        <Card image={image7}/>
        <div className={`w-[70px] h-[140px]  lg:w-[130px] lg:h-[250px] bg-[#080853] border-2 border-[#0c0c9a] rounded-2xl  flex justify-center items-center hover:shadow-2xl hover:shadow-[blue] cursor-pointer hover:border-4 hover:border-b-blue-700
            ${selectedImage == "input" ? "border-4 border-[white] shadow-2xl shadow-blue" : null}` }
            onClick={()=>{
                inputImage.current.click(), 
                setSelectedImage("input")
            }}>
            {!frontendImage && <RiImageAddLine className=" bg-[white] text-2xl w-[22px] h-[25px]"/>}
            {frontendImage && <img src={frontendImage} className="h-full object-cover overflow-hidden rounded-2xl" />}
        </div>
        <input type='file' accept='image/*' ref={inputImage} hidden onChange={handleImage}/>
      </div>
      {selectedImage && 
        <button className="rounded-full text-semibold text-[19px] text-[white] min-w-[150px] h-[50px] shadow-lg bg-transparent hover:bg-blue-400 mt-[30px] cursor-pointer" type="submit" onClick={()=> navigate("/createAssistanat2")} disabled = {loading}>
            {loading ? "Loading..." : "Next"}
        </button>
       }
    
    </div>
  )
}

export default CreateAssistanat;
