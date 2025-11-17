const cloudinary = require('cloudinary').v2;
const fs = require("fs");// link and unlink when file is uploaded 
require('dotenv').config()

cloudinary.config({ 
  cloud_name: process.env.Cloudinary_cloud_name, 
  api_key: process.env.Cloudinary_api_key, 
  api_secret: process.env.Cloudinary_api_secret
});

const uploadOnCloudinary = async (localFilePath)=>{
    try{
        if(!localFilePath) return null;
        console.log("localFilePath", localFilePath);
        // upload the file on clodinary 
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto",
        });
        // file has been uploaded -> delete from local server  
        console.log("file has been uploaded on cloudinary", response.secure_url);
        fs.unlinkSync(localFilePath); // removes from the local server storage 
        return response.secure_url;
    }catch(error){
        if (localFilePath) 
            fs.unlinkSync(localFilePath); // remove the locally saved temp file on the server as the upload operation got failed 
        
        throw error;
    }
}

module.exports = uploadOnCloudinary;