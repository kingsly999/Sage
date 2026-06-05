// import * as React from 'react';
// // import { DataGrid } from '@mui/x-data-grid';
// import { Component } from 'react';

// // const columns = [
// //   { field: 'id', headerName: 'ID', width: 100},
// //   { field: 'vendorname', headerName: 'VENDOR NAME', width: 200 },
// //   { field: 'vendorcontactname', headerName: 'VENDOR CONTACT NAME', width: 250 },
// //   {
// //     field: 'phone',
// //     headerName: 'PHONE',
// //     width: 190,
// //   },
// //   {
// //     field: 'location',
// //     headerName: 'LOCATION',
// //     width: 190,
// //   },
// //   {
// //     field: 'date',
// //     headerName: 'DATE',
// //     width: 190,
// //   },
// // ];
// const [data, setData] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:8080/get")
//       .then((res) => {
//         setData(res.data);
//         console.log("Result:", data);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   }, []);

// const rows = data.map((datas)=>[ 
//   { id: {datas.id} , vendorname: {datas.vendor_comp_name}, vendorcontactname: 'Jon', phone:'9092119168', location : 'Bangalore', date : '16/09/2022' }
  // { id: 2, vendorname: 'Lannister', vendorcontactname: 'Cersei', phone:'9092119168', location : 'Bangalore', date : '16/09/2022' },
  // { id: 3, vendorname: 'Lannister', vendorcontactname: 'Jaime', phone:'9092119168', location : 'Bangalore', date : '16/09/2022'  },
  // { id: 4, vendorname: 'Stark', vendorcontactname: 'Arya', phone:'9092119168', location : 'Bangalore', date : '16/09/2022'  },
  // { id: 5, vendorname: 'Targaryen', vendorcontactname: 'Daenerys', phone:'9092119168', location : 'Bangalore', date : '16/09/2022'  },
  // { id: 6, vendorname: 'Melisandre', vendorcontactname: null, phone:'9092119168', location : 'Bangalore', date : '16/09/2022' },
  // { id: 7, vendorname: 'Clifford', vendorcontactname: 'Ferrara', phone:'9092119168', location : 'Bangalore', date : '16/09/2022' },
  // { id: 8, vendorname: 'Frances', vendorcontactname: 'Rossini', phone:'9092119168', location : 'Bangalore', date : '16/09/2022'  },
  // { id: 9, vendorname: 'Roxie', vendorcontactname: 'Harvey', phone:'9092119168', location : 'Bangalore', date : '16/09/2022'  },
// ]);

// // export default function Table() {
// //  export default  class Table extends Component{
// //   constructor(props){
// //       super(props);
// //       this.state = {
// //         items:[],
// //         isLoaded : false,
// //       }
// //     }

// //     componentDidMount(){
// //       fetch('http://localhost:8080/get')
// //       .then(res=> res.json())
// //       .then(json=> {
// //         this.setState({
// //           isLoaded : true,
// //           items : json,
// //         })

// //       });
// //     }
// //   render(){
// //     return (
// //     <div style={{ height: 400, width: '80%', marginLeft:'20%', textAlign:'center', alignItems:'center', justify:"center"}}>
// //       <DataGrid
// //         rows={rows}
// //         columns={columns}
// //         pageSize={5}
// //         rowsPerPageOptions={[10]}
// //         checkboxSelection
// //         style={{ height: 400, width: '96.3%', marginLeft:'0%', textAlign:'center',justify:"center" }}
// //       />
// //     </div>
// //   );
// // }
// //   }



// export default class Table extends Component{
//   constructor(props){
//     super(props);
//     this.state = {
//       items:[],
//       isLoaded : false,
//     }
//   }

//   componentDidMount(){
//     fetch('http://localhost:8080/get')
//     .then(res=> res.json())
//     .then(json=> {
//       this.setState({
//         isLoaded : true,
//         items : json,
//       })

//     });
//   }
//     render(){
//       var{isLoaded,items} = this.state;
//       return(
      
//         <div className='vendor'>
//             <header>
           
//             <h1>Vendor</h1></header>
//             <table>
//                 <thead>
//                     <tr>
//                         <td>
//                             Id
//                         </td>
//                         <td>
//                             Vendor Name
//                         </td>
//                         <td>
//                             Vendor Contact Name
//                         </td>
//                         <td>
//                             Phone
//                         </td>
//                         <td>
//                             Location
//                         </td>
//                         <td>
//                             Date
//                         </td>
//                     </tr>
//                 </thead>
//                 { <tbody>
//                     <tr>
//                         <td>{items.id}</td>
//                         <td>{items.vendor_comp_name}</td>
//                         <td>{items.contact_person_name}</td>
//                         <td>{items.vendor_ph_no}</td>
//                         <td>{items.vendor_location}</td>
//                         <td>{items.cdate}</td>
//                     </tr>
//                 </tbody> }
//             </table>
//         </div>
//     );
// }
// }
// // export default MainBar;


// import React, { useEffect, useState } from "react";
// import Table from "@material-ui/core/Table";
// import TableBody from "@material-ui/core/TableBody";
// import TableCell from "@material-ui/core/TableCell";
// import TableContainer from "@material-ui/core/TableContainer";
// import TableHead from "@material-ui/core/TableHead";
// import TableRow from "@material-ui/core/TableRow";
// import './VendorTable.css';
// import Paper from "@material-ui/core/Paper";
// import FilterListIcon from '@mui/icons-material/FilterList';
// import axios from "axios";
// import MoreVertIcon from '@mui/icons-material/MoreVert';
// import { useNavigate } from "react-router-dom";
// import SageNMenu from '../../Component/sageNMenu/sageMenu';


// export default function DynamicTable() {
//   const [data, setData] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if(localStorage.getItem("VendorId")){
//       localStorage.removeItem("VendorId"); 
//     }
//     axios
//       .get(`${window.baseUrl}vendor/get`)
//       .then((res) => {
//         setData(res.data);
//         console.log(data);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   }, []);



//   return (
//     <div>
//       <SageNMenu/>
//     <TableContainer component={Paper} className="table-container">
//       <Table aria-label = 'simple table' stickyHeader></Table>
//       <h3>Vendor List</h3>
//       <Table className="display-table" >
//         <TableHead className="thead">
//           <TableRow>
//             <TableCell align="center">ID</TableCell>
//             <TableCell align="center">VENDOR NAME</TableCell>
//             <TableCell align="center">VENDOR CONTACT NAME</TableCell>
//             <TableCell align="center">PHONE</TableCell>
//             <TableCell align="center">LOCATION</TableCell>
//             <TableCell align="center">DATE</TableCell>
//             <TableCell align="center"><FilterListIcon/></TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody  >
//           {data.map((row) => (
//             <TableRow key={row.id}>
//               <TableCell component="th" scope="row" align="center">
//                 {row.id}
//               </TableCell>
//               <TableCell align="center">{row.vendorCompName}</TableCell>
//               <TableCell align="center">{row.contactPersonName}</TableCell>
//               <TableCell align="center">{row.vendorPhNo}</TableCell>
//               <TableCell align="center">{row.vendorLocation}</TableCell>
//               <TableCell align="center">{row.cDate}</TableCell>
//               <TableCell align="center">
//                 <button onClick={e => {handleClick(row.id)}}>
//                   <MoreVertIcon/>
//                   </button>
//                 </TableCell>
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
import SageNMenu from '../../Component/sageNMenu/sageMenu';
import ModeIcon from "@mui/icons-material/Mode";
import { useNavigate } from 'react-router-dom';

const App = () => {
  if(localStorage.getItem("VendorId")){
localStorage.removeItem("VendorId");}
  const handleClick = (id) => {
    localStorage.setItem("VendorId",id);
navigate("/VendorForm")
  }

  const navigate = useNavigate();
  const gridRef = useRef();
  const [rowData, setRowData] = useState();
  const [columnDefs, setColumnDefs] = useState([
  {field: 'id',headerName : 'ID',editable :false,cellStyle: {'text-align':'center'},hide:true},
   {field:'vendorCompName',filter:true,headerName:'VENDOR NAME',editable :false,cellStyle: {'text-align':'start'}},
   {field:'contactPersonName',filter:true,headerName:'VENDOR CONTACT',editable :false,cellStyle: {'text-align':'start'}},
   {field:'vendorEmail',filter:true,headerName:'EMAIL',editable :false,cellStyle: {'text-align':'start'}},
   {field: 'vendorPhNo', filter: true,headerName:'PHONE',editable :false,cellStyle: {'text-align':'center'}},
   {field: 'vendorLocation', filter: true,headerName:'LOCATION',editable :false,cellStyle: {'text-align':'center'}},
   {field: 'cDate', filter: true,headerName:'DATE',editable :false,cellStyle: {'text-align':'center'},cellRendererFramework : (params) => {
    let date = new Date(params.data.cDate);
    return date.getDate()+"/"+(date.getMonth()+1)+"/"+date.getFullYear();
   }
  },
 {field : 'ACTION',cellStyle: {'text-align':'center'}, editable :false,cellRendererFramework : (params) =>
 <div>
   <ModeIcon onClick={e => {handleClick(params.data.id)}} style={{cursor:"pointer"}}/>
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
  fetch(`${window.baseUrl}vendor/get`,{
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
  <h4>Vendor List</h4>
  <div   className="ag-theme-alpine" style={{ height: 450}}>
       <AgGridReact
           ref={gridRef}
           rowData={rowData}
           columnDefs={columnDefs}
           defaultColDef={defaultColDef}
           singleClickEdit={true}
           rowSelection={'multiple'}
           editType={'fullRow'}
           pagination={true}
           paginationPageSize={10}
           rowHeight={35}
           alwaysShowHorizontalScroll={true}
           />
     </div>
   </div>
   </div>
 );
};
export default App;



