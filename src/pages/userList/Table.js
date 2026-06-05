// import React, { useEffect, useState } from "react";
// import Table from "@material-ui/core/Table";
// import TableBody from "@material-ui/core/TableBody";
// import TableCell from "@material-ui/core/TableCell";
// import TableContainer from "@material-ui/core/TableContainer";
// import TableHead from "@material-ui/core/TableHead";
// import TableRow from "@material-ui/core/TableRow";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./table.css";
// import ModeIcon from "@mui/icons-material/Mode";
// import DeleteIcon from "@mui/icons-material/Delete";
// import SageMenu from '../../Component/sageNMenu/sageMenu'
// export default function DynamicTable() {
//   const [data, setData] = useState([]);
//   const navigate = useNavigate();


//   useEffect(() => {
//     axios
//       .get(`${window.baseUrl}user/get`)

//       .then(res => {
//         setData(res.data);
//         console.log("Result:", data);
//       })
//       .catch(error => {
//         console.log(error);
//       });
//   }, []);
//   return (
//     <div>
//       <SageMenu/>
//       <div className="userlist">User List</div>
//     <TableContainer className="f5">
//       <Table className="displaytable">
//         <TableHead className="thead">
//           <TableRow>
//             <TableCell align="center">EMPID</TableCell>
//             <TableCell align="center">USERNAME</TableCell>
//             <TableCell align="center">EMAIL</TableCell>
//             <TableCell align="center">JOINING DATE</TableCell>
//             <TableCell align="center">LOCATION</TableCell>
//             <TableCell align="center">ACTION</TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {data.map(row => (
//             <TableRow key={row.employeeId}>
//               <TableCell align="center">{row.employeeId}</TableCell>
//               <TableCell align="center">{row.userName}</TableCell>
//               <TableCell align="center">{row.email}</TableCell>
//               <TableCell align="center">{row.joiningDate}</TableCell>
//               <TableCell align="center">{row.location}</TableCell>
//               <TableCell>
//                 <button
//                   align="center"
//                   onClick={e => {
//                     update(row.employeeId);
//                   }}
//                 >
//                   <ModeIcon />
//                 </button>
//               </TableCell>
//               <TableCell>
//                 <button align="center" href="#">
//                   <DeleteIcon />
//                 </button>
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </TableContainer>
//     </div>
//   );
// }


import React, { useState, useEffect, useRef, useMemo} from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import SageMenu from '../../Component/sageNMenu/sageMenu';
import ModeIcon from "@mui/icons-material/Mode";
import { useNavigate } from 'react-router-dom';


const App = () => {
const navigate = useNavigate();

  const update = id => {
    localStorage.setItem("empid", id);
    window.id = localStorage.getItem("empid");
    console.log(window.id);
    console.log(id);
    navigate("/newUser");
  };

  const gridRef = useRef();
  const rowHeight = 35;
  const [rowData, setRowData] = useState();
  const [columnDefs, setColumnDefs] = useState([
  {field: 'employeeId',headerName : 'EMPID',cellStyle: {'text-align':'center'}},
   {field:'userName',filter:true,headerName:'USERNAME',cellStyle: {'text-align':'left'}},
   {field:'email',filter:true,headerName:'EMAIL',cellStyle: {'text-align':'left'}},
   {field: 'joiningDate', filter: true,headerName:'JOINING DATE',cellStyle: {'text-align':'center'}},
   {field: 'location', filter: true,headerName:'LOCATION',cellStyle: {'text-align':'center'}},
   {headerName: 'Role(s)',field: 'userRoles',valueGetter: (params) => {
       const roles = params.data.userRoles.map((role) => role.roleCode);
       return roles.join(',') ;}},
   {field : 'ACTION', editable :false,cellStyle: {'text-align':'center'},cellRendererFramework : (params) =>
 <div>
   <ModeIcon onClick={() => {update(params.data.employeeId)}} style={{cursor : "pointer"}} />
 </div>
}
]);


 const defaultColDef = useMemo(() => {
  return {
    flex: 1,
    minWidth: 100,
    editable: true,
    resizable:true,
  };
}, []);

useEffect(() => {
  fetch(`${window.baseUrl}user/get`,{
    headers: {
      'Authorization': `Bearer ${localStorage.getItem("token")}`
    }
  })
  .then(result => result.json())
  .then(rowData => setRowData(rowData))
  console.log(rowData);
  
}, []);


 return (
  <div>
{/* <SageMenu/> */}
<h3>User List</h3>
  <div   className="ag-theme-alpine" style={{ height: 450}}>  
       <AgGridReact
           ref={gridRef}
           rowData={rowData}
           columnDefs={columnDefs}
           defaultColDef={defaultColDef}
            pagination={true}
            rowHeight={rowHeight}
           paginationPageSize={10}
           />
     </div>
   </div>
 );
};



export default App;