import React, { useState } from "react";
import pasimage from "./forgot.png";
import { Container,Row,Col,Form,Button } from "react-bootstrap";
import "./pas.css";
import axios from 'axios';
import ChangePas from '../../images/changePassword.png';
import SageNMenu from '../../Component/sageNMenu/sageMenu'; 
import { toast} from 'react-toastify';
import { useNavigate } from "react-router-dom";

export default function Pas(){
  const sleep = ms => new Promise(
    resolve => setTimeout(resolve, ms)
  );
const[newPassword,setNewPassword] = useState('');
const[confirmPas,setConfirmPas] = useState('');
const navigate = useNavigate();

let update = async(e) =>{
  const id = toast.loading("Please wait...",{
  })
  e.preventDefault();
  

  const config = {
    headers : {'Content-Type' :  'application/json','Authorization': `Bearer ${localStorage.getItem("token")}`}
  }

  let data = JSON.stringify({
    to : localStorage.getItem("UserEmail"),
    changePassword : newPassword
  })
  if(newPassword === confirmPas){
    try{
    let res = await axios.post(`${window.baseUrl}user/changePassword`,data,config);
    if(res.status === 200){
      toast.update(id, { render: "Password changed Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
      // sleep(3000);
      // navigate("/");
    }
  }
  catch(err){
    if(err.response.status === 400){
      toast.update(id, { render: "Password can't be same as previous password", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
    }
    else{
      toast.update(id, { render: "Error while changing password", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
    }
  }
}
else{
  toast.update(id, { render: "Password didn't match", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
}
}

    return(
        
        // <body>
        < Container fluid>
          <div className="row">
           {/* <SageNMenu/> */}
          
            <div className="col-lg-8">
               <img className="pas-logo" src={ChangePas}></img>
            </div>
          
            <div className="col-lg-2 align-self-center">
               <Row>
                   <Col className="mb-4" >
                   <label>CHANGE PASSWORD</label>
                   </Col>
               </Row>

               <Row>
                   <Col>
                     <Form>

                       <Form.Group className="mb-3" >
                           <Form.Label >New Password</Form.Label>
                           <Form.Control  className="form-control" pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$" type="password" value={newPassword} onChange={e =>{setNewPassword(e.target.value)}}  required ></Form.Control>
                       </Form.Group>

                       <Form.Group className="mb-3">
                           <Form.Label >Confirm Password</Form.Label>
                           <Form.Control className="form-control" pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$" type="password" value={confirmPas} onChange={e =>{setConfirmPas(e.target.value)}}  required ></Form.Control>
                       </Form.Group>

                       {/* <br></br> */}

                       <Button  onClick={e=>{update(e)}}> UPDATE PASSWORD </Button>

                     </Form>
                   </Col>
               </Row>
              </div>
          </div>
        </Container>
        // </body>
        
    );
}


