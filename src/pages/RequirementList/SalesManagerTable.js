
import React, { useState, useRef, useMemo,useEffect,useCallback} from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import axios from 'axios';
import SageMenu from '../../Component/sageNMenu/sageMenu';
//import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useNavigate } from "react-router-dom";
import ModeIcon from '@mui/icons-material/Mode';


const App = () => {
const gridRef = useRef();
const [rowData, setRowData] = useState();
const authority = localStorage.getItem('user_authority');
const navigate = useNavigate();
 const [columnDefs, setColumnDefs] = useState([
   {field: 'req_sqn_number',headerName:'Req.Reference #',filter:true,cellStyle: {'text-align':'left'},pinned:'left',resizable:true},
   {field: 'sales_spoc_name', filter: true,headerName:'Sales Spoc',pinned:'left',cellStyle: {'text-align':'left'}},
   {field:'leadstage',filter:true,cellStyle: {'text-align':'left'},pinned:'left',resizable:true},
   {field:'mode_of_delivery',filter:true,headerName:'Mode Of Delivery',cellStyle: {'text-align':'left'}},
   {field: 'no_of_participants', filter: true,headerName:'Total Participant',cellStyle: {'text-align':'left'}},
   {field: 'customer_name', filter: true,headerName:'Customer Name',cellStyle: {'text-align':'left'}},
   {field: 'month', filter: true,headerName:'Month',cellStyle: {'text-align':'left'}},
   {field: 'training_duration', filter: true,headerName:'Training Duration',cellStyle: {'text-align':'left'}},
   {field: 'company', filter: true,headerName:'Company',cellStyle: {'text-align':'left'}},
   {field: 'coursecode', filter: true,headerName:'Course Code',cellStyle: {'text-align':'left'}},
   {field: 'coursename', filter: true,headerName:'Course Name',cellStyle: {'text-align':'left'}},
   {field: 'delivery_spoc_name', filter: true,headerName:'Delivery Spoc',cellStyle: {'text-align':'left'}},
   {field: 'technology', filter: true,headerName:'Technology',cellStyle: {'text-align':'left'}},
   {field: 'total_order_value', filter: true,headerName:'Total Order Value',cellStyle: {'text-align':'left'}},
   {field: 'gk_revenue', filter: true,headerName:'GK Revenue',cellStyle: {'text-align':'left'}},
   {field: 'gross_profit_percent', filter:true,headerName:'Gross Profit Percent(%)',cellStyle: {'text-align':'left'}},
  {field : 'Action', editable :false,cellRendererFramework : (params) =>
  <div>
    <ModeIcon onClick={() => {Update(params.data.id,params.data.manager_consent,params.data.manager_consent2)}} style={{cursor : "pointer"}}/>
  </div>
}
 ]);
 const defaultColDef = useMemo(() => {
  return {
    flex: 1,
    minWidth: 170,
    editable: true,
    resizable:true,
  };
}, []);

function Update(id,managerConsent1,managerConsent2){
  localStorage.setItem("Id",id);
  window.Manager = true;
  let tabIndex = 0;
  if(managerConsent1) tabIndex = 3;
  if(managerConsent2) tabIndex = 4;
  window.tabIndx = tabIndex;
  navigate("/Requirement");
 }
 
 useEffect(() => {
  window.Manager = false;
   if(localStorage.getItem("Id")){
     localStorage.removeItem("Id");
   }
   if(authority.includes(3) ){
      axios
     .get(`${window.baseUrl}requirement/get/consentReqs`,{
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
     .then((res) => {
       setRowData(res.data);
     }) 
     .catch((error) => {
       console.log(error);
     });
   }
   
 }, [])
 return (
   <div>
    {/* <SageMenu/> */}
    <h3>Consent Table</h3>
<div className="ag-theme-alpine" style={{ height: 450}}>
       <AgGridReact
           ref={gridRef}
           rowData={rowData}
           columnDefs={columnDefs}
           defaultColDef={defaultColDef}
           pagination={true}
           paginationPageSize={10}
           rowHeight={35}
          />
     </div>
   </div>
 );
};

export default App;