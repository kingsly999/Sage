// import { hrefTo } from "@storybook/addon-links";
import axios from "axios";
import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route} from "react-router-dom";

// import ReactDOM from "react-dom";

import "./login.css";
import { useNavigate } from "react-router-dom";
// import Home from "../home/Home";
import image from './gktlogo.png';
import image1 from './vector.png';
import image2 from "./sage.png";
import { Link } from "react-router-dom";
import TextField from '@mui/material/TextField';


window.token = "";
window.user_name = "";
window.baseUrl = 'http://localhost:8082/gktsage/';
export default function Login() {
  // React States
  const [errorMessages, setErrorMessages] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const[userName, setUserName] = useState("");
  const[Password,setPassword] = useState("");
  const navigate = useNavigate(); 
  let res;

  const errors = {
    uname: "invalid username",
    pass: "invalid password",
  };


  let themeColor = "primary";

    sessionStorage.setItem('themeColor',themeColor);
  const handleSubmit = async(event) => {
    //Prevent page reload
    event.preventDefault();
    let data = JSON.stringify({
      "usernameOrEmail" : userName,
      "password" : Password
    });
   try {
      const config = {
        headers : {'Content-Type' :  'application/json'},
        
 }  

    res = await axios.post(`${window.baseUrl}auth/signin`,data,config);
    console.log(res);
    window.token = res.data.accessToken
    console.log(res.data.userPrincipleDetails.username)
    // debugger;
    const user_name = res.data.userPrincipleDetails.username;
    const authority = res.data.userPrincipleDetails.authorityId[0].authority;
    const user_id = res.data.userPrincipleDetails.employeeId;
    localStorage.setItem('user_name',user_name);
    localStorage.setItem('user_authority',authority);
    localStorage.setItem('user_id',user_id);
    const authorit = localStorage.getItem('user_authority')
    localStorage.setItem('token',res.data.accessToken);
    console.log("Authority Id"+authorit);
    
    
    if(res.status === 200){
      setIsSubmitted(true);
    }
    
    
}
  catch(err){
    if(err.response.status === 404){
      alert("Username or password Incorrect");
    }
  }
  }


    

  

  // Generate JSX code for error message
  const renderErrorMessage = name =>
    name === errorMessages.name && (
      <div className="error">{errorMessages.message}</div>
    );

  // JSX code for login form
  const renderForm = (
    <div className="loginform">
    <form onSubmit={handleSubmit}>
      <div className="details">
       <div className="user">
        <label className="username1">Username </label>
        <TextField   variant="standard" className="userin" type="text" name="uname" value={userName} required onChange={e => {setUserName(e.target.value)}} />
        {renderErrorMessage("uname")}
      </div>
        <div className="password">
        <label className="password1">Password </label>
        <TextField   variant="standard" className="passin" type="password" name="pass" value={Password} required onChange={e => {setPassword(e.target.value)}} />
        {renderErrorMessage("pass")}
        </div>
        </div>
           <div>
           <button type="submit" className="login">Log In</button>
           </div>
      
    </form>
    <Link to={"/Forgot"} className="forget-pas">Forgot Password ?</Link>
  </div>
  );

  return (
    <div>
      <img className="gktlogo" src={image}></img>
      <img className="vector" src={image1}></img>
      <img className="sage" src={image2}></img>
      <div>
        <div className="tittle">Member's Login</div>
        {isSubmitted ?  navigate("/home") : renderForm}
        </div>
    </div>
  );
  };

