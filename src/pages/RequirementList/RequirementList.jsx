import  React from 'react';
import { useState, useEffect, useRef, useMemo ,useCallback} from "react";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import axios from 'axios';
import './requirementlist.css';
import { useNavigate } from "react-router-dom";
import SageMenu from '../../Component/sageNMenu/sageMenu';
import paginationFactory from 'react-bootstrap-table2-paginator';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import ModeIcon from '@mui/icons-material/Mode';
import { toast} from 'react-toastify';

export default function DataTable() {

  const pagination = paginationFactory({
    
    sizePerPage: 10,
    lastPageText: '>>',
    firstPageText: '<<',
    nextPageText: '>',
    prePageText: '<',
    showTotal: true,
    alwaysShowAllBtns: true,
    
  });
  const sleep = ms => new Promise(
    resolve => setTimeout(resolve, ms)
  );

  // useEffect( () => {
  //   if(!(localStorage.getItem("token"))){
  //      navigate('/');
  //     }
  //   },[]);  

  const gridRef = useRef(); 

  window.sum = 0;

  const[tableData,setTableData] = useState([]);
  const navigate = useNavigate();
  const user_id = localStorage.getItem('user_id');
  const authority = localStorage.getItem('user_authority');

  function Update(id){
    
   localStorage.setItem("Id",id.value);
   
    navigate("/Requirement");
  }
  useEffect(() => {
    if(localStorage.getItem("Id")){
      localStorage.removeItem("Id");
    }
    if(authority.length === 1 && authority.includes(5)){
      
       axios
      .get(`${window.baseUrl}requirement/getReqs`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        setTableData(res.data);
      })  
      .catch((error) => {
        console.log(error);
      });
    }
    else if(authority.length === 1 && authority.includes(6)){
      console.log("Inside Delivery spoc loop")
      axios
      .get(`${window.baseUrl}requirement/getReqs`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        setTableData(res.data);
        console.log(res.data);
      })  
      .catch((error) => {
        console.log(error);
      });
    }

    else if(authority.includes(3)){
      console.log("Inside Delivery spoc loop")
      axios
      .get(`${window.baseUrl}requirement/getSalesManagerReqs`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        setTableData(res.data);
        console.log(res.data);
      })  
      .catch((error) => {
        console.log(error);
      });
    }
    else if(authority.includes(4)){
     
      console.log("Inside Delivery Manager loop")
      axios
      .get(`${window.baseUrl}requirement/getDeliveryManagerReqs`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        setTableData(res.data);
        console.log(res.data);
      })  
      .catch((error) => {
        console.log(error);
      });
    }
    else if(authority.includes(8)){
      console.log("Inside Delivery Manager loop")
      axios
      .get(`${window.baseUrl}requirement/getFinanceReqs`,{ 
      headers: {
      'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
      })
      .then((res) => {
      setTableData(res.data);
      console.log(res.data);
      }) 
      .catch((error) => {
      console.log(error);
      });  
     } 
     else if(authority.includes(10)){ 
     console.log("Inside Operation loop")  
     axios 
     .get(`${window.baseUrl}requirement/getOpsReqs`,{   
     headers: { 
     'Authorization': `Bearer ${localStorage.getItem("token")}`
      }}) 
      .then((res) => {   
      setTableData(res.data);
      console.log(res.data);
      }) 
      .catch((error) => {
      console.log(error);
      });}
      
      
  }, [])

  const reAssignDeliveryManager = (id) => {
    const Id = toast.loading("Please wait...",{
    })
    axios({
      method: 'post',
      url : `${window.baseUrl}requirement/deliveryManagerReassign?reqId=${id}`,
      headers : {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
     })
     .then((res) => {
      if(res.status === 200){
        toast.update(Id, { render: "Delivery Spoc ReAssigned", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
        sleep(5000);
        window.location.reload(false);
      }
    })
    .catch((err) => {
      toast.update(Id, { render: "Error while changing delivery spoc", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
    })
  }
    
  

  const[columnDefs, setColumnDefs] = useState([
    {field: 'reqSqnNumber',filter : true,headerName:'Req.Reference #',width:150,cellStyle: {'text-align':'center'},pinned:'left',resizable:true },

    {field: 'salesSpocName', filter: true,headerName:'Sales Spoc Name',width:120,cellStyle: {'text-align':'center'},pinned:'left',wrapText: true ,resizable:true},
    
    {field:'leadstage',filter : true,headerName:'Lead Stage',type : 'centerAligned',width:120 ,cellStyle: {'text-align':'center'},pinned:'left',resizable:true },
  
    {field:'modeOfDelivery', filter : true,headerName:'Mode Of Delivery',cellStyle: {'text-align':'center'}},
  
    {field: 'noOfParticipants',filter : true,headerName:'Total Participants',cellStyle: {'text-align':'center'}},
  
    {field: 'customerName', filter: true,headerName:'Customer Name',cellStyle: {'text-align':'center'}},
  
    {field: 'month', filter: true,headerName:'Month',cellStyle: {'text-align':'center'}},
  
    {field: 'trainingDuration', filter: true,headerName:'Training Duration',cellStyle: {'text-align':'center'}},
  
    {field: 'company', filter: true,headerName:'Company',cellStyle: {'text-align':'center'}},
  
    {field: 'coursecode', filter: true,headerName:'Course Code',cellStyle: {'text-align':'center'}},
  
    {field: 'coursename', filter: true,headerName:'Course Name',cellStyle: {'text-align':'center'}},
  
    {field: 'deliverySpocName', filter: true,headerName:'Delivery Spoc Name',cellStyle: {'text-align':'center'},wrapText: true },

    {field: 'technology', filter: true,headerName:'Technology',cellStyle: {'text-align':'center'}},

    {field: 'ReAssign', filter: true, hide : authority.includes(4)?false : true ,headerName:'ReAssign',cellStyle: {'text-align':'center'}, editable : false, cellRendererFramework : (params) =>
    
     <div >
      {params.data.deliverySpocName !== localStorage.getItem("user_name") ?
      <button className=' btn btn-primary'  style={{height : "32px",display:"flex",justifyContent:"center",alignItems:"center",width:"100%",borderRadius:"25px"}} onClick = {e => reAssignDeliveryManager(params.data.id)}>Re-Assign to me</button>
      : null}
      </div> 
      },
  
    {field : 'id',headerName:'Action',cellStyle: {'text-align':'center'}, editable :false,cellRendererFramework : (params) =>
  <div>
    <ModeIcon onClick={() => Update(params)} style={{cursor : "pointer"}}/>
  </div>
},

  ]);

  return (
    
    <div>
      {/* <SageMenu/> */}
      <div className='req-top'>Requirement List</div> 
      <div className="ag-theme-alpine" style={{ height: 450}}>
        <AgGridReact
          rowData={tableData}
          columnDefs={columnDefs}
          columnHoverHighlight={true}
          singleClickEdit={true}
          editType={'fullRow'}
          pagination={true}
          paginationPageSize={10}
          rowHeight={35}

        />
      </div>
    </div>
  );
}

