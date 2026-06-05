// import React from "react";
// import BootstrapTable from "react-bootstrap-table-next";
// import paginationFactory from "react-bootstrap-table2-paginator";
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import EditIcon from "@mui/icons-material/Edit";
// import SageNMenu from '../../Component/sageNMenu/sageMenu';
// const pagination = paginationFactory({
//   // page: 5,
//   sizePerPage: 7, 
//   lastPageText: ">>",
//   firstPageText: "<<",
//   nextPageText: ">",
//   prePageText: "<",
//   showTotal: true,
//   alwaysShowAllBtns: true,
// });

// function DataTable() {
//   const navigate = useNavigate();
//   const [tableData, setTableData] = useState([]);
//   const [rows, setRows] = useState(tableData);
//   const [deletedRows, setDeletedRows] = useState([]);
//   function handleEdit(id) {
//     console.log(id);
//     localStorage.setItem("UtilId", id);
//     console.log(localStorage.getItem("UtilId"));
//     navigate("/utilForm");
//   }

//   const columns = [
//     { dataField: "id", text: "Id", hidden: true },
//     { dataField: "utilHead", text: "Util Head" },
//     { dataField: "utilHeadDesc", text: "Util Head Desc" },
//     { dataField: "value", text: "Value" },
//     { dataField: "valueDesc", text: "Value Desc" },
//     {
//       dataField: "remove",
//       text: "Edit",
//       formatter: (cellContent, row) => {
//         return (
//           <button onClick={() => handleEdit(row.id)}>
//             <EditIcon />
//           </button>
//         );
//       },
//     },
//   ];

  

//   useEffect(() => {
//     if (localStorage.getItem("UtilId")) {
//       localStorage.removeItem("UtilId");
//     }
//     fetch(`${window.baseUrl}utility/get`,{
//       headers: {
//         'Authorization': `Bearer ${localStorage.getItem("token")}`
//       }
//     })
//       .then(data => data.json())

//       .then(data => setTableData(data));
//   }, []);

//   return (
//     <div>
//       <SageNMenu/>
//       <h3>Utility List</h3>
//       <BootstrapTable
//         keyField="id"
//         data={tableData}
//         columns={columns}
//         pagination={pagination}
//       />
//     </div>
//   );
// }

// export default DataTable;

import { useNavigate } from "react-router-dom";
import React, { useState, useEffect, useRef, useMemo} from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import SageNMenu from '../../Component/sageNMenu/sageMenu';
import EditIcon from "@mui/icons-material/Edit";

 

function DataTable() {
  const navigate = useNavigate();
  const [tableData, setTableData] = useState([]);
  const [rows, setRows] = useState(tableData);
  const [deletedRows, setDeletedRows] = useState([]);
  function handleEdit(id) {
    console.log(id);
    localStorage.setItem("UtilId", id);
    console.log(localStorage.getItem("UtilId"));
    navigate("/utilForm");
  }

 

const gridRef = useRef();
const rowHeight = 35;
const [rowData, setRowData] = useState();
const [columnDefs, setColumnDefs] = useState([
{field: 'id',headerName : 'ID',hide : true,cellStyle: {'text-align':'center'}},
{field:'utilHead',filter:true,headerName:'Util head',cellStyle: {'text-align':'center'}},
{field:'utilHeadDesc',filter:true,headerName:'Util Head Desc',cellStyle: {'text-align':'center'}},
{field: 'value', filter: true,headerName:'Value',cellStyle: {'text-align':'center'}},
{field: 'valueDesc', filter: true,headerName:'Value Desc',cellStyle: {'text-align':'center'}},

{field : 'ACTION',cellStyle: {'text-align':'center'}, editable :false,cellRendererFramework : (params) =>
params.data.isSystem === false ? <div><EditIcon onClick={() => {handleEdit(params.data.id)}}/></div> : <div>Non-Editable</div>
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

 

  useEffect(() => {
    if (localStorage.getItem("UtilId")) {
      localStorage.removeItem("UtilId");
    }
    fetch(`${window.baseUrl}utility/get`,{
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
    .then(result => result.json())
    .then(rowData => setRowData(rowData))
  }, []);
  return (
<div>
{/* <SageNMenu/> */}
<div>
<h4>Utility List</h4>
<div   className="ag-theme-alpine" style={{ height: 450}}>
<AgGridReact
             ref={gridRef}
             rowData={rowData}
             columnDefs={columnDefs}
             defaultColDef={defaultColDef}
             pagination={true}
             paginationPageSize={10}
             rowHeight={rowHeight}
             />
</div>
</div>
</div>
   );
}

 

export default DataTable;