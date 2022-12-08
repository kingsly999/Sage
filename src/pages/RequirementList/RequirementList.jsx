import  React from 'react';
import { useState, useEffect } from "react";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import axios from 'axios';
import './requirementlist.css';
import { TableCell } from '@material-ui/core';
import { useNavigate } from "react-router-dom";
// import { ContextMenu, MenuItem, ContextMenuTrigger } from "react-contextmenu";
import SageMenu from '../../Component/sageNMenu/sageMenu';

export default function DataTable() {


  useEffect( () => {
    if(!(localStorage.getItem("token"))){
       navigate('/gksage');
      }
    },[]);  

  const[tableData,setTableData] = useState([]);
  const navigate = useNavigate();
  console.log(window.token);
  const user_id = localStorage.getItem('user_id');
  const authority = localStorage.getItem('user_authority');
  console.log("User name" + user_id);
  
  function Update(id){
   localStorage.setItem("Id",id);
    navigate("/tabs");
  }
  useEffect(() => {
    if(localStorage.getItem("Id")){
      localStorage.removeItem("Id");
    }
    if(authority == 5){
      console.log("Inside sales spoc loop")
       axios
      .get(`${window.baseUrl}requirement/getReqs/salesSpoc`)
      .then((res) => {
        setTableData(res.data);
        console.log(res.data);
      })  
      .catch((error) => {
        console.log(error);
      });
    }
    else if(authority == 6){
      console.log("Inside Delivery spoc loop")
      axios
      .get(`${window.baseUrl}requirement/getReqs/deliverySpoc`)
      .then((res) => {
        setTableData(res.data);
        console.log(res.data);
      })  
      .catch((error) => {
        console.log(error);
      });
    }
  }, [])
  return (
    
    <div>
      <SageMenu/>
      <div className='req-top'>Requirement List</div> 
    <div className='reqlst'>   
    
      <table className='tl'>
        <thead className='tableThead'>
          <tr>
          <td>ID</td>
          <td>Lead Stage</td>
          <td>Mode Of Delivery</td>
          <td>Total Participant</td>
          <td>Customer Name</td>
          <td>Month</td>
          <td>Training Duration</td>
          <td>Company</td>
          <td>Course Code</td>
          <td>Course Name</td>
          <td>Delivery Spoc</td>
          <td>Technology</td>
          <td><MoreVertIcon/></td>
          </tr>
        </thead>
        <tbody>  
          {tableData.map((value)=>{
            return(
          <tr>
            
            <td>{value.id}</td>
            <TableCell>{value.leadstage}</TableCell>
            <td>{value.modeOfDelivery}</td>
            <td>{value.noOfParticipants}</td>
            <td>{value.customerName}</td>
            <td>{value.month}</td>
            <td>{value.trainingDuration}</td>
            <td>{value.company}</td>
            <td>{value.coursecode}</td>
            <td>{value.coursename}</td>
            <td>{value.deliverySpocName}</td>
            <td>{value.technology}</td>
            <td><button id='butt' onClick={(e)=> Update(value.id)}><MoreVertIcon/></button> </td>
          </tr>
            )
})}
        </tbody>
      </table>
      <div >
    </div>
    </div>
    </div>
  );
}

