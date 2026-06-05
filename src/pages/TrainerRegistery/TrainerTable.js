// import React from 'react';
// import BootstrapTable from 'react-bootstrap-table-next';
// import paginationFactory from 'react-bootstrap-table2-paginator';
// import { useState, useEffect } from 'react';
// import {  useNavigate } from 'react-router-dom';
// import axios from "axios";
// import { EditOutlined,DeleteOutlined } from "@ant-design/icons";
// import SageNMenu from '../../Component/sageNMenu/sageMenu';
// import { toast} from 'react-toastify';



// const pagination = paginationFactory({
//     sizePerPage: 5,
//     lastPageText: '>>',
//     firstPageText: '<<',
//     nextPageText: '>',
//     prePageText: '<',
//     pageStartIndex:1,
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


// function TrainerTable(){

//        const [tableData, setTableData] = useState([]);
//        const [rows, setRows] = useState(tableData);
//        const [deletedRows, setDeletedRows] = useState([]);
//        const [data, setData] = useState([]);
//        const [trainer_registery,setTrainerregistery]=useState([]);
//        const[certId,setcertId]=useState(0);
//        const[id,setId]=useState("");
//        const[profile,setProfile]=useState([]);
//        const[nda,setNda]=useState([]);

//        const navigate = useNavigate();

//        function trainer(id){
//         localStorage.setItem('trainerId',id);
//        window.id = localStorage.getItem('trainerId');
//          navigate("/TrainerForm");

//       }


//       function DeleteData (id,profile,nda){
//         const Id = toast.loading("Please wait...",{
//         })
//         axios.post(`${window.baseUrl}trainerdetails/deleteTrainer/${id}`,{
//           headers: {
//             'Authorization': `Bearer ${localStorage.getItem("token")}`
//           }
//         }).then(res =>{
//               DeleteProfile(id,profile);
//               DeleteNda(id,nda);
//               toast.update(Id, { render: "Trainer Deleted Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true});
//               window.location.reload(false);
//             })
//            }

//       async function DeleteProfile(id,profile){
//         const Id = toast.loading("Please wait...",{
//         })
//         let res = await axios.post(`${window.baseUrl}trainerdetails/deleteData/oneDrive/certs?trainerId=${id}&fileName=${profile}&certId=0`,{
//           headers: {
//             'Authorization': `Bearer ${localStorage.getItem("token")}`
//           }
//         });
//           }

//       async function DeleteNda(id,nda){
//         const Id = toast.loading("Please wait...",{
//         })
//               let res = await axios.post(`${window.baseUrl}trainerdetails/deleteData/oneDrive/certs?trainerId=${id}&fileName=${nda}&certId=0`,{
//                 headers: {
//                   'Authorization': `Bearer ${localStorage.getItem("token")}`
//                 }
//               });

//           }

//       const columns = [
//         {dataField: 'id', text: 'ID'},
//         {dataField: 'name', text:'TRAINER NAME'},
//         {dataField: 'type', text:'TRAINER TYPE'},
//         {dataField: 'emailId', text:'EMAIL'},
//         {dataField: 'technologies', text:'TECHNOLOGY'},
//         {dataField: 'experience', text:'EXPERIENCE'},
//         {dataField: 'baseLocation', text:'LOCATION'},
//         {dataField: "remove",text:"EDIT",
//         formatter:(cellContent,row)=>{
//           return(
//             <button onClick={()=>{trainer(row.id)}}>
//               <EditOutlined/>
//             </button>
//            )
//         }
//         },
//         {dataField:"remove",text:"DELETE",
//         formatter:(cellContent,row)=>{
//           return(
//           <button onClick={()=>{DeleteData(row.id,row.profile,row.nda)}}> 
//           <DeleteOutlined/>
//             </button> 
//           )
//         }
//       }
//     ];






//   useEffect(() => {
//     axios({
//       method: 'get',
//       url: `${window.baseUrl}trainerdetails/get`,

//         headers: {
//           'Authorization': `Bearer ${localStorage.getItem("token")}`
//       }
// })
//       .then(function (response) {
//         setTableData(response.data);
//         console.log("Result:",response.data);
//       });
//           }, []);


// return (

//     <div >
//       <SageNMenu/>
//       <h3>TRAINER DETAILS</h3>
//       <div>
//       <BootstrapTable true
//       keyField='id' 
//       data={tableData}
//       columns={columns} 
//       pagination = {pagination}
//       noDataIndication="Table is Empty"
//       />
//     </div>
//     </div>

//   );
// }

// export default  TrainerTable;

import { useNavigate } from "react-router-dom";
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import SageNMenu from '../../Component/sageNMenu/sageMenu';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from '@mui/icons-material/Delete';
import axios from "axios";
import "./TrainerDetails.css";
import { toast } from "react-toastify";

function DataTable() {
  const navigate = useNavigate();
  const gridRef = useRef();
  const [rowData, setRowData] = useState();


  function trainer(id) {
    localStorage.setItem('Trainerid', id);
    window.id = localStorage.getItem('Trainerid');
    navigate("/TrainerForm");
  }




  function DeleteData(id, profile, nda) {
    const Id = toast.loading("Please wait...", {});

    axios.post(`${window.baseUrl}trainerdetails/deleteTrainer/${id}`).then(res => {
      if (res.status === 200) {
        toast.update(Id, { render: "Trainer deleted Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
      else {
        toast.update(Id, { render: "Error during delete", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }

      DeleteProfile(id, profile);
      DeleteNda(id, nda);
      window.location.reload(false);

    })

  }



  function DeleteProfile(id, profile) {

    let res = axios.post(`${window.baseUrl}trainerdetails/deleteData/oneDrive/certs?trainerId=${id}&fileName=${profile}&certId=0`)

    console.log("Profile to be deleted Successfully!!");

  }



  function DeleteNda(id, nda) {

    let res = axios.post(`${window.baseUrl}trainerdetails/deleteData/oneDrive/certs?trainerId=${id}&fileName=${nda}&certId=0`);

    console.log("Nda to be deleted Successfully!!");

  }



  const [columnDefs, setColumnDefs] = useState([

    { field: 'id', headerName: 'ID', hide: true },

    { field: 'name', filter: true, headerName: 'TRAINER NAME' },

    { field: 'type', filter: true, headerName: 'TRAINER TYPE' },

    { field: 'emailId', filter: true, headerName: 'EMAIL' },
    { field: 'phone', filter: true, headerName: 'MOBILE NO' },

    { field: 'technologies', filter: true, headerName: 'TECHNOLOGY' },

    { field: 'experience', filter: true, headerName: 'EXPERIENCE' },

    { field: 'baseLocation', filter: true, headerName: 'LOCATION' },

    {
      field: 'ACTION', headerName: 'EDIT', cellRendererFramework: (params) =>

        <div>

          <EditIcon onClick={() => { trainer(params.data.id) }} style={{cursor:"pointer"}} />

        </div>

    },

    {
      field: 'ACTION', headerName: 'DELETE', cellRendererFramework: (params) =>

        <div>

          <DeleteIcon onClick={() => { DeleteData(params.data.id, params.data.profile, params.data.nda) }} style={{cursor:"pointer"}}/>

        </div>

    },

  ]);







  const defaultColDef = useMemo(() => {

    return {

      flex: 1,

      minWidth: 100,

      editable: false,

      resizable: true,

    };

  }, []);



  const onPageSizeChanged = useCallback(() => {

    var value = document.getElementById("size").value;

    gridRef.current.api.paginationSetPageSize(Number(value));

  }, []);







  useEffect(() => {

    fetch(`${window.baseUrl}trainerdetails/get`)

      .then(result => result.json())

      .then(rowData => setRowData(rowData))

  }, []);

  return (

    <div>

      {/* <SageNMenu/> */}

      <div>

        <h3>TRAINER LIST</h3>

        <div className="ag-theme-alpine" style={{ height: 450 }}>

          <div className="train">

            Page Size:

            <select onChange={onPageSizeChanged}

              id="size">

              <option value="10" selected={true}>

                10

              </option>

              <option value="20">20</option>

              <option value="50">50</option>

            </select>

          </div>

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

    </div>

  );

}







export default DataTable;