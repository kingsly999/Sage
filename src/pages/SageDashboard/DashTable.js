import { useNavigate } from "react-router-dom";
import React, { useState, useCallback, useEffect, useRef, useMemo, Children} from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import axios from "axios";



function DataTable() {
  window.CustId = 0;
  const navigate = useNavigate();
  

  
const gridRef = useRef();
const [rowData, setRowData] = useState();
const [tableData, setTableData] = useState([]);
const [columnDefs, setColumnDefs] = useState([{
  headerName : 'My Account',
  children : [
 {field:'customerName',filter:true,headerName:'Customer Name',cellStyle: { textAlign: 'left' },},
 {field: 'contactPersonName', filter: true,headerName:'Contact Name',cellStyle: { textAlign: 'left' },},
 {field: 'contactMobileNumber', filter: true,headerName:'Contact Number',cellStyle: { textAlign: 'left' },},
  ]
}

]);




const defaultColDef = useMemo(() => {
return {
  flex: 1,
  minWidth: 100,
  editable: false,
  resizable:true,
  suppressHorizontalScroll:true,


  enableRowGroup: true,
      enablePivot: true,
      enableValue: true,
      width: 100,
      sortable: true,
      resizable: true,
      filter: true,
      flex: 1,
      minWidth: 100,
};
}, []);

const onPageSizeChanged = useCallback(() => {
  var value = document.getElementById("size").value;
  gridRef.current.api.paginationSetPageSize(Number(value));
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

 
   const getRowHeight = useCallback((params) => {
    return 20;
  }, []);



  
  return (
    <div>
  
  <div>    
    <div className="ag-theme-alpine mt-3" style={{ height:253}}>
     <AgGridReact
             ref={gridRef}
             rowData={tableData}
             columnDefs={columnDefs}
             defaultColDef={defaultColDef}
             getRowHeight={getRowHeight}
             pagination={true}
             paginationPageSize={5}
      /> 

       </div>
     </div>

     </div>
   );
}

export default DataTable;


