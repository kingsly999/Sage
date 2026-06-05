// import React from 'react';
// import BootstrapTable from 'react-bootstrap-table-next';
// import paginationFactory from 'react-bootstrap-table2-paginator';
// import { useState, useEffect } from 'react';
// import {  useNavigate } from 'react-router-dom';
// import EditIcon from "@mui/icons-material/Edit";
// import axios from "axios";
// import SageNMenu from '../../sageNMenu/sageMenu';



//  const pagination = paginationFactory({
    
//     sizePerPage: 8,
//     lastPageText: '>>',
//     firstPageText: '<<',
//     nextPageText: '>',
//     prePageText: '<',
//     showTotal: true,
//     alwaysShowAllBtns: true,
//     onPageChange: function (page, sizePerPage) {
//       console.log('page', page);
//       console.log('sizePerPage', sizePerPage);
//     },
//     onSizePerPageChange: function (page, sizePerPage) {
//       console.log('page', page);
//       console.log('sizePerPage', sizePerPage);
//     }
//   });
  
  

//   function DataTable(){
//     window.CustId = 0;
    
//     const columns = [
//       { dataField: 'customerId', text: 'Id', text:'CustomerId',hidden:true},
//       {dataField :'contactPersonId', text:'ContactId', hidden : true},
//       { dataField: 'customerName', text: 'Customer Name' },
//       { dataField: 'contactPersonName', text: 'Contact Name' },
//       { dataField: 'contactMobileNumber', text: 'Contact Number' },
//       {dataField: 'email', text:'Email'},
//       {dataField: 'customerLocation', text:'Location'},
//       {
//         dataField: "remove",
//         text: "Actions",
//         formatter: (cellContent, row) => {
//       return (
//        <button onClick={() => {edit(row.customerId,row.contactPersonId)}}>
//        <EditIcon />
//        </button>
//    );
//    },
//    },
//     ];
//      const navigate = useNavigate();
//        const [tableData, setTableData] = useState([]);

      
//        function edit(customerId,conId){
//          window.CustId = customerId;
//          window.ContactId = conId;
         
//          navigate("/CustomerForm");
//        }
    
//        function addd(){
//           navigate("/CustomerForm");
//        }
    
      

//       useEffect(() => {
        
//         if(localStorage.getItem('user_authority') === '5'){
//          axios({
//          method: 'get',
//          url: `${window.baseUrl}customer/getCustomerContacts`,
//           headers: {
//             'Authorization': `Bearer ${localStorage.getItem("token")}`
          
//         }
         
//          })
//          .then(function (response) {
        
//          setTableData(response.data);
//          console.log("Result:",response.data);
         
//          });
//         }        
//          else if(localStorage.getItem('user_authority') === '3'){
          
//           console.log("Inside Customer tabel");
//           axios({
//             method: 'get',
//             url: `${window.baseUrl}customer/getCustomersByManager`,
//              headers: {
//                'Authorization': `Bearer ${localStorage.getItem("token")}`
             
//            }
            
//             })
//             .then(function (response) {
           
//             setTableData(response.data);
//             console.log("Result:",response.data);
            
//             });
//         }
         
//          }, []);
        
        
    
    

//   return (
//     <div >
//     <SageNMenu/>
    
//       <h3>Customer List</h3>
//       { localStorage.getItem('user_authority') === '5' ? <button onClick={addd}>Add Customer</button> : null}

//       <BootstrapTable keyField='id' data={tableData} columns={columns} pagination = {pagination}/>
      
//       </div>
//   );
// }

// export default DataTable;


import { useNavigate } from "react-router-dom";
import React, { useState, useCallback, useEffect, useRef, useMemo} from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import SageNMenu from '../../sageNMenu/sageMenu';
import EditIcon from "@mui/icons-material/Edit";
import axios from "axios";


function DataTable() {
  window.CustId = 0;
  const navigate = useNavigate();
  
  
  
const gridRef = useRef();
const [rowData, setRowData] = useState();
const [tableData, setTableData] = useState([]);
const [columnDefs, setColumnDefs] = useState([
{field: 'customerId',headerName : 'ID',hide : true},
{field: 'contactPersonId',headerName : 'ID',hide : true},
 {field:'customerName',filter:true,headerName:'Customer Name'},
 {field: 'contactPersonName', filter: true,headerName:'Contact Name'},
 {field: 'contactMobileNumber', filter: true,headerName:'Contact Number'},
 {field:'email',headerName:'Email'},
 {field:'customerLocation',headerName:'Location'},
 
 {field : 'ACTION',cellRendererFramework : (params) =>
 <div>
   <EditIcon onClick={() => {edit(params.data.customerId,params.data.contactPersonId)}}/>
 </div>
 }
]);

const defaultColDef = useMemo(() => {
return {
  flex: 1,
  minWidth: 100,
  editable: false,
  resizable:true,
};
}, []);

const onPageSizeChanged = useCallback(() => {
  var value = document.getElementById("size").value;
  gridRef.current.api.paginationSetPageSize(Number(value));
  console.log(value);
  
}, []);

function edit(customerId,conId){
 
           window.CustId = customerId;
            window.ContactId = conId;
           
            navigate("/CustomerForm");
          }
      
          function addd(){
             navigate("/CustomerForm");
          }
      
useEffect(() => {
        
  if(localStorage.getItem('user_authority').length ===1 && localStorage.getItem('user_authority').includes(5)){
   axios({
   method: 'get',
   url: `${window.baseUrl}customer/getCustomerContacts`,
    headers: {
      'Authorization': `Bearer ${localStorage.getItem("token")}`
   
  }
  
   })
   .then(function (response) {
 
   setTableData(response.data);
   console.log("Result:",response.data);
  
   });
  }        
   else if(localStorage.getItem('user_authority').includes(3)){
   
    console.log("Inside Customer tabel");
    axios({
      method: 'get',
      url: `${window.baseUrl}customer/getCustomersByManager`,
       headers: {
         'Authorization': `Bearer ${localStorage.getItem("token")}`
      
     }
     
      })
      .then(function (response) {
    
      setTableData(response.data);
      console.log("Result:",response.data);
    
      });
  }
  
   }, []);
 
  
  return (
    <div>
  {/* <SageNMenu/> */}
  <div>
    <h4>CUSTOMER LIST</h4>
    <div className="row" style={{width:"100%"}}>
      <div className="col">
    <button onClick={addd} style={{width:11+"%"}} className="btn btn-primary">Add Customer</button></div></div>
    <div   className="ag-theme-alpine" style={{ height: 420}}>
    <div className="pagesize" style={{textAlign:"start"}}>
     Page Size:
     <select onChange={onPageSizeChanged} 
     id="size"> 
     <option value="10" selected={true}>
         10
       </option>
       <option value="50">50</option>
       <option value="100">100</option>
       </select>
     </div>
     
         <AgGridReact
             ref={gridRef}
             rowData={tableData}
             columnDefs={columnDefs}
             defaultColDef={defaultColDef}
             pagination={true}
             paginationPageSize={10}
             
             
             />
             
       </div>
     </div>
     </div>
   );
}

export default DataTable;