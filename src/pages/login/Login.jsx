import axios from "axios";
import React, { useState, useEffect } from "react";
import "./login.css";
import { useNavigate } from "react-router-dom";
import image from "./LoginBg.png";
import image2 from "./gktlogo.png";
import image3 from "./sage.png";
import { Link } from "react-router-dom";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import { InputAdornment } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import {deviceDetect,mobileModel,osName,mobileVendor,browserName} from "react-device-detect";

// localStorage.setItem('token',"");
window.token = "";
// // window.user_name = "";
window.baseUrl ="https://digital.globalknowledgetech.com:8143/sageapi/gktsage/";
window.sagefileserverbaseUrl ="https://digital.globalknowledgetech.com:8143/sagefiletasksvr/oneDrive/download/";
//window.baseUrl = 'http://localhost:8082/gktsage/';
export default function Login() {

  // React States
  const [userName, setUserName] = useState("");
  const [Password, setPassword] = useState("");
  const navigate = useNavigate();
  const [authority, setAuthority] = useState([]);
  const [eyeicon, seteyeicon] = useState("visible");
  let res;
  let themeColor = "primary";
  sessionStorage.setItem("themeColor", themeColor);

  // useEffect(() => {
  //       console.log("devicedata deviceDetect", deviceDetect()); // gives object shown in image below
  //       console.log(
  //         "devicedata browserName :",browserName,",",
  //         "mobilemodel :",mobileModel,",",
  //         "os name :",osName,",",
  //         "mobileVendor:",mobileVendor
  //       ); // gives "iphone"
  //     }, []);
  const load = async () => {
    //const id = toast.loading("Please wait...", { autoClose: 5000 });
    try {
      const accessToken = localStorage.getItem("token");
      //const accessToken = GetCookie('usrin');
      if (accessToken) {
        const myHeaders = {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
        };
        const res = await axios.post(
          `${window.baseUrl}auth/authorizeWithToken`,
          null,
          myHeaders
        );
        if (res.status === 200) {
          sessionStorage.setItem("log",JSON.stringify(res.data.log));
          if(res.data.userPrincipleDetails.cmpy === "GKCS"){
            navigate("/Dashboard")
          }
          else{
            navigate("/home");
          }
          
          toast.update({
            render: "Logged in successfully",
            type: "success",
            isLoading: false,
            autoClose: 3000,
            closeButton: true,
            theme: "colored",
            progress: undefined,
          });
        }
      } else {
        toast.update({
          render: "logout successfully",
          type: "success",
          isLoading: false,
          autoClose: 3000,
          closeButton: true,
          theme: "colored",
          progress: undefined,
        });
      }
    } catch (err) {
      toast.update({
        render: "Error while logging in",
        type: "error",
        isLoading: false,
        autoClose: 3000,
        closeButton: true,
        theme: "colored",
        progress: undefined,
      });
    }
  };
  useEffect(() => {
    load();
  });
  const handleSubmit = async (event) => {
    const id = toast.loading("Please wait...", { autoClose: 5000 });

    if (userName.length === 0 || Password.length === 0) {
      toast.update(id, {
        render: "Please enter all the fields",
        type: "error",
        isLoading: false,
        autoClose: 3000,
        closeButton: true,
        progress: undefined,
      });
    } else {
      //Prevent page reload
      event.preventDefault();
      let data = JSON.stringify({
        usernameOrEmail: userName,
        password: Password,
      });
      try {
        const config = {
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "true",
          },
        };
        res = await axios.post(`${window.baseUrl}auth/signin`, data, config);
        window.token = res.data.accessToken;
        const user_name = res.data.userPrincipleDetails.username;
        res.data.userPrincipleDetails.authorityId.map((val) => {
          authority.push(val.authority);
        });
        const user_id = res.data.userPrincipleDetails.employeeId;
        sessionStorage.setItem("log",JSON.stringify(res.data.log));
        localStorage.setItem("user_name", user_name);
        localStorage.setItem("user_authority", authority);
        localStorage.setItem("user_id", user_id);
        localStorage.setItem("token", res.data.accessToken);
        localStorage.setItem("UserEmail", res.data.userPrincipleDetails.email);
        localStorage.setItem("user_company",res.data.userPrincipleDetails.cmpy);
        if (res.status === 200) {
          toast.update(id, {
            render: "Logged in Successfully",
            type: "success",
            isLoading: false,
            autoClose: 3000,
            closeButton: true,
            theme: "colored",
            progress: undefined,
          });
          if(res.data.userPrincipleDetails.cmpy === "GKCS"){
              navigate("/Dashboard")  
          }
          else{
            navigate("/home");
          }
          
        }
      } catch (err) {
        if (err.response != undefined && err.response.status === 401) {
          toast.update(id, {
            render: err.response.data,
            type: "error",
            isLoading: false,
            autoClose: 3000,
            closeButton: true,
            theme: "colored",
            progress: undefined,
          });
        } else {
          toast.update(id, {
            render: "Error while Logging In !",
            type: "error",
            isLoading: false,
            autoClose: 3000,
            closeButton: true,
            theme: "colored",
            progress: undefined,
          });
        }
      }
    }
  };
  const [showPassword, setShowPassword] = React.useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };
  return (
    <form
      onSubmit={(e) => {
        handleSubmit(e);
      }}
    >
      <div className="container-lg">
        <div className="row">
          <div className="col col-md-8">
            <div className="row mt-1" style={{height:"100px"}}>
              <div className="col-md-1">
                {/* <img src={image3} style={{ height: 100 }}></img> */}
              </div>
            </div>
            <div className="row">
              <div className="col-md-12">
                <img
                  className="img-responsive"
                  src={image}
                  style={{ height: 100 + "%", width: 100 + "%" }}
                ></img>
              </div>
            </div>
          </div>
          <div className="col col-md-4 mt-5">
            <div className="row mt-5">
              <div className="col mt-5">
                <img src={image3} style={{ height: 40 }}></img>
              </div>
            </div>
            <div className="row mt-3">
              <div className="col">
                <label className="title">Member's Login</label>
              </div>
            </div>
            <div className="row mt-4">
              <div className="col-md-7">
                <label className="user">Username</label>
              </div>
            </div>
            <div className="row">
              <div className="col ">
                <TextField
                  variant="standard"
                  type="text"
                  value={userName}
                  required
                  onChange={(e) => {
                    setUserName(e.target.value);
                  }}
                />
              </div>
            </div>
            <div className="row mt-4">
              <div className="col-md-7">
                <label className="user">Password</label>
              </div>
            </div>
            <div className="row">
              <div className="col">
                <TextField
                  value={Password}
                  required
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                  variant="standard"
                  type={showPassword ? "text" : "password"}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </div>
            </div>
            {/* <div className="row" style={{textAlign:Password?'end':'center'}}>
                <div className="col col-md-10 " style={{padding:0,width:Password?80+'%':100+'%',position:'relative',marginLeft:10+'px'}}>
                    <TextField variant="standard" type={eyeicon=="visible"?"password":"text"} value={Password} required onChange={e => {setPassword(e.target.value)}}  />
                </div>
                {Password?
                <div className="col col-md-2 " style={{marginLeft:-20+'px'}}>
                  {eyeicon==="invisible"?<VisibilityIcon style={{color:"#2d62ed",height:18+'px',width:18+'px'}}  onClick={e=>{seteyeicon("visible")}}/>:eyeicon==="visible"?
                  <VisibilityOffIcon style={{color:"#2d62ed",height:18+'px',width:18+'px'}}  onClick={e=>{seteyeicon("invisible")}}/>:null}
                </div>:null}
              </div> */}                                          
            <div className="row">
              <div className="col mt-3 ">
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: 255 }}
                >
                  LOGIN
                </button>
              </div>
            </div>
            <div className="row">
              <div className="col mt-2">
                <Link to={"/Forgot"}>Forgot Password ?</Link>
                {/* <label>Forgot Password ?</label> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
