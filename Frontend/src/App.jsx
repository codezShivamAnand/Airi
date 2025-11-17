import React, { useContext } from 'react'
import { Routes, Route, Navigate } from "react-router";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import {userDataContext} from './context/userContext';
import Home from "./pages/Home";
import CreateAssistanat from "./pages/CreateAssistanat";
import CreateAssistanat2 from "./pages/CreateAssistanat2";

//step1: create Context
// const UserContext = createContext();
// const serverUrl = "http://localhost:5500"

function App() {
  const {userData, setUserData} = useContext(userDataContext);

  return (
    <>
      <Routes>
          <Route path="/" element={(userData?.assistantImage && userData?.assistantName) ? <Home /> : <Navigate to={'/createAssistanat'} />}/>
          <Route path="/signup" element={!userData ? <SignUp /> : <Navigate to={'/'} />}/>
          <Route path="/signin" element={!userData ? <SignIn /> : <Navigate to={'/'} />}/>
          <Route path="/createAssistanat" element={userData ? <CreateAssistanat /> : <Navigate to={'/signin'} />}/>
          <Route path="/createAssistanat2" element={userData ? <CreateAssistanat2 /> : <Navigate to={'/signin'} />}/>
      </Routes>
    </>
  )
}

export default App;