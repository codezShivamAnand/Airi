import {createContext, useEffect, useState} from 'react';
import axios from 'axios';

export const userDataContext = createContext();
function UserContext({children}){
    const serverUrl = "http://localhost:5500";
        
    const [loading, setLoading] = useState(false);
    const [userData, setUserData] = useState(null);
    const [frontendImage, setFrontendImage] = useState(null);
    const [backendImage, setBackendImage] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);

    // const handleCurrentUser = async()=>{
    //     try {
    //         const result = await axios.get(`${serverUrl}/api/user/current`, {withCredentials:true});
    //         setUserData(result.data);
    //         console.log(result);
    //     } catch (error) {
    //         console.log(error);
    //     }
    // }

    // useEffect(()=>{
    //     handleCurrentUser()
    // }, [])
            // OR
    useEffect(()=>{
        axios.get(`${serverUrl}/api/user/current`, {withCredentials:true})
            .then(res=> setUserData(res.data.user))
            .catch(err=>console.log(err))
    },[])
    
    const getGeminiResponse = async(command)=>{
        try {
            const res = await axios.post(`${serverUrl}/api/user/asktoassistant`, {command}, {withCredentials:true});
            return res.data;
        } catch (error) {
            console.log(error)
        }
    }

    const value = {
        loading, setLoading,
        serverUrl,
        userData,
        setUserData,
        backendImage, setBackendImage,frontendImage, setFrontendImage, selectedImage, setSelectedImage,
        getGeminiResponse

    }

    return(
        <>
            <userDataContext.Provider value={value}>
                {children}
            </userDataContext.Provider>
        </>
    )
}

export default UserContext;