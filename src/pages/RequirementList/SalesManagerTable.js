import  React from 'react';
import { useState, useEffect } from "react";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import axios from 'axios';
import './requirementlist.css';
import { TableCell } from '@material-ui/core';
import { useNavigate } from "react-router-dom";
// import { ContextMenu, MenuItem, ContextMenuTrigger } from "react-contextmenu";
import SageMenu from '../../Component/sageNMenu/sageMenu';

export default function SalesManagerTable() {


  useEffect( () => {
    if(!(localStorage.getItem("token"))){
       navigate('/gksage');
      }
    },[]);  

  const[tableData,setTableData] = useState([]);
  const navigate = useNavigate();
  console.log(window.token);
  const authority = localStorage.getItem('user_authority');
  
  function Update(id){
   localStorage.setItem("Id",id);
    navigate("/tabs");
  }
  useEffect(() => {
    if(localStorage.getItem("Id")){
      localStorage.removeItem("Id");
    }
    if(authority == 3){
      console.log("Inside sales spoc loop")
       axios
      .get(`${window.baseUrl}requirement/get/consentReqs`)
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
    <div >
        
      <table className='tl'>
        <thead>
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
          <td>Total Order Value</td>
          <td>GK Revenue</td>
          <td>Gross Profit Percent(%)</td>
          <td><MoreVertIcon/></td>
          </tr>
        </thead>
        <tbody>  
          {tableData.map((value)=>{
            return(
          <tr>
            
            <td>{value.id}</td>
            <TableCell>{value.leadstage}</TableCell>
            <td>{value.mode_of_delivery}</td>
            <td>{value.no_of_participants}</td>
            <td>{value.customer_name}</td>
            <td>{value.month}</td>
            <td>{value.training_duration}</td>
            <td>{value.company}</td>
            <td>{value.coursecode}</td>
            <td>{value.coursename}</td>
            <td>{value.delivery_spoc_name}</td>
            <td>{value.technology}</td>
            <td>{value.total_order_value}</td>
            <td>{value.gk_revenue}</td>
            <td>{value.gross_profit_percent}</td>
            <td><button id='butt' onClick={(e)=> Update(value.id)}><MoreVertIcon/></button> </td>
          </tr>
            )
})}
        </tbody>
      </table>
    </div>
    </div>
    </div>
  );
}

