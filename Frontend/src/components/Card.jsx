import React, {useContext} from 'react'
import {userDataContext} from "../context/userContext";

function Card({image}) {
    const {backendImage, setBackendImage,frontendImage, setFrontendImage, selectedImage, setSelectedImage} = useContext(userDataContext);
    
  return (
    <div className={`w-[70px] h-[140px]  lg:w-[130px] lg:h-[250px] bg-[#080853] border-2 border-[#0c0c9a] rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-[blue] cursor-pointer hover:border-4 hover:border-b-blue-700
        ${selectedImage == image ? "border-4 border-[white] shadow-2xl shadow-blue" : null}`}
    onClick={()=>{
      setSelectedImage(image) 
      setBackendImage(null)
      setFrontendImage(null)
    }}>

      <img src={image} className="h-full object-cover" />
    </div>
  )
}

export default Card
