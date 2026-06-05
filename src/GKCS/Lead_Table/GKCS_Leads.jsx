// import React, { useState, useEffect, useRef, useMemo } from 'react';
// import { AgGridReact } from 'ag-grid-react';
// import 'ag-grid-community/styles/ag-grid.css';
// import 'ag-grid-community/styles/ag-theme-alpine.css';
// import axios from 'axios'; // Make sure axios is imported
// import { useNavigate } from "react-router-dom";

// function TableData() {

//   const gridRef = useRef();
//   const rowHeight = 35;
//   const navigate = useNavigate();
//   const [rowData, setRowData] = useState([]);
//   const [ownerId, setOwnerId] = useState(localStorage.getItem("user_id"));
//   const[salesActivity,setSalesActivity] = useState(false);
//   const [selectedRows, setSelectedRows] = useState([]); // State to hold selected rows
//   const [columnDefs, setColumnDefs] = useState([
//     {field:'id',headerName:'ID',hide:true},
//     {
//       headerCheckboxSelection: true,
//       checkboxSelection: true,
//       pinned: true,
//       maxWidth : 50
//     },
//     {headerName:'LEAD NAME',filter:true,cellStyle: { 'text-align': 'center' },valueGetter: params => {
//       const firstName = params.data.firstName;
//       const lastName = params.data.lastName;
//       return firstName ? `${firstName} ${lastName || ''}` : lastName || '';
//     }},
//     {field: 'emailId', filter: true,headerName:'EMAIL',cellStyle: {'text-align':'center'}},
//     {field: 'phNumber', filter: true,headerName:'NUMBER',cellStyle: {'text-align':'center'}},
//     {field: 'courseCode', filter: true,headerName:'COURSE NAME',cellStyle: {'text-align':'center'},minWidth:170},
//     {field: 'courseName', filter: true,headerName:'COURSE CODE',cellStyle: {'text-align':'center'},minWidth:170},
//     {field: 'company', filter: true,headerName:'COMPANY',cellStyle: {'text-align':'center'}},
//     {filter: true,headerName:'DATE',cellStyle: {'text-align':'center'},valueGetter : params => new Date(params.data.createdDateTime).toLocaleDateString()},
//     {field: 'jobTitle', filter: true,headerName:'JOB TITLE',cellStyle: {'text-align':'center'}},
//     {field: 'yrsOfExp', filter: true,headerName:'EXPERIENCE',cellStyle: {'text-align':'center'}},
//     {field: 'city', filter: true,headerName:'CITY',cellStyle: {'text-align':'center'}},
//     {field: 'state', filter: true,headerName:'STATE',cellStyle: {'text-align':'center'}},
//   ]);

//   const defaultColDef = useMemo(() => {
//     return {
//       flex: 1,
//       minWidth: 150,
//       editable: true,
//       resizable:true,
//     };
//   }, []);

//   useEffect(() => {
//     fetch(`https://digital.globalknowledgetech.com:8143/sageapiV2/gktsage/gkcs/leadCapture/get/leads`)
//     .then(result => result.json())
//     .then(rowData => {
//       console.log("Data from server:", rowData);
//       setRowData(rowData);
//     })
//     .catch(error => console.error('Error fetching data:', error));
//   }, []);

// const onSelectionChanged = () => {
//   const selectedNodes = gridRef.current.api.getSelectedNodes();
  
//   // Check if there's at least one selected row
//   if (selectedNodes.length > 0) {
//       const selectedData = selectedNodes[0].data; // Get data from the first selected row

//       // Assuming there is a 'name' field in the data
//       const selectedName = selectedData.firstName;

//       setSelectedRows([selectedData]); // Store selected row in state (as an array)
//       console.log('Selected Row Data:', selectedData);
//       console.log('Selected Row Name:', selectedName); // Log the name
//   } else {
//       console.log('No row selected');
//   }
// };


//   // Handle button click to send selected rows to backend
//   const onExport = async (e) => {
//     e.preventDefault(); // Prevent default form submission behavior
    
//     if (selectedRows.length === 0) {
//       alert("No rows selected!");
//       return;
//     }
//     let activityData = JSON.stringify({
//       actvtyCmnt:  "",
//       actvtyType: "New Lead",
//     });
//     let leadData = JSON.stringify({
//       firstName: selectedRows[0].firstName,
//       lastName: selectedRows[0].lastName,
//       emailId: selectedRows[0].emailId,
//       phNumber: selectedRows[0].phNumber,
//       city: selectedRows[0].city,
//       state: selectedRows[0].state,
//       country: selectedRows[0].country,
//       companyName:selectedRows[0].company ,
//       leads: [
//         {
//           ownerId: ownerId,
//           leadStage: 'New lead',
//           leadSource: 'Website',
//         },
//       ],   
//     });
//     console.log(leadData);

//     const formData = new FormData();
//     formData.append("actvty", activityData);
//     formData.append("csLead", leadData);

//     try {
//       const response = await axios.post(`${window.baseUrl}customer/storeLead`, formData, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         }
//       });
//       console.log('Response from backend:', response.data);
//       alert('Data sent successfully!');
//       navigate("/leadList");
//     } catch (error) {
//       console.error('Error sending data to backend:', error);
//       alert('Error sending data to backend');
//     }
//   };

//   return (
//     <div>
//     <div className='row'>
//       <h3 className='col-2 mt-2'>Leads List</h3>
//       <div className='col-8'></div>
//       <div className='col-2 mt-2' style={{textAlign:"start"}}><button className='btn btn-primary' onClick={e => onExport(e)} style={{padding:"2px 2px"}}>Submit</button> </div>
//        </div>
//       <div className="ag-theme-alpine" style={{ height: 480 }}>  
//         <AgGridReact
//           ref={gridRef}
//           rowData={rowData}
//           columnDefs={columnDefs}
//           defaultColDef={defaultColDef}
//           pagination={true}
//           paginationPageSize={10}
//           rowHeight={rowHeight}
//           //rowSelection="multiple"  // Allows multiple rows to be selected
//           onSelectionChanged={onSelectionChanged}  // Event handler for selection changes
//         />
//       </div>
//     </div>
//   );
// }

// export default TableData;

//This will store multiple records

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import axios from 'axios'; // Make sure axios is imported
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import './table.css';
import { MdDeleteForever } from "react-icons/md";


function TableData() {

  
  const gridRef = useRef();
  const user_id = localStorage.getItem("user_id");
  const user_name = localStorage.getItem("user_name");
  const rowHeight = 35;
  const navigate = useNavigate();
  const [rowData, setRowData] = useState([]);
  const [ownerId, setOwnerId] = useState(localStorage.getItem("user_id"));
  const[salesActivity,setSalesActivity] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]); // State to hold selected rows
  
  const CustomButtonComponent1 = (params) => {
    return <div onClick={() => handleDelete(params.data.id)} style={{ cursor: "pointer" }}>
      < MdDeleteForever style={{fontSize:'20px'}}/>
    </div>
  };


    const handleDelete = async (id) => {
      try {
          const response = await fetch(`${window.baseUrl}gkcs/leadCapture/deleteWebLeads/${id}`,{
            method:"post",
            headers : {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              'Content-Type': 'application/json',
          }
          })
          
          // axios.post(`${window.baseUrl}gkcs/leadCapture/deleteWebLeads/${id}`, {
          //     headers: {
          //         Authorization: `Bearer ${localStorage.getItem("token")}`,
          //         'Content-Type': 'application/json',
          //     },
          // });
  
          // Check if the response indicates success
          if (response.status === 202) {
              // Show success message and set up reload on close
              toast.success('Lead row Deleted Successfully', {
                  onClose: () => {
                      window.location.reload(); // Reload the page when the toast closes
                  },
              });
              console.log(`Deleted item with ID: ${id}`);
          } else {
              console.error('Failed to delete:', response.statusText);
              toast.error('Error deleting lead row'); // Show error message
          }
      } catch (error) {
          console.error('Error deleting item:', error);
          toast.error('Network error while deleting lead row'); // Show error message
      }
  };



  const [columnDefs, setColumnDefs] = useState([
    {field:'id',headerName:'ID',hide:true},
    {
      headerCheckboxSelection: true,
      checkboxSelection: true,
      pinned: true,
      headerCheckboxSelectionFilteredOnly: true,
      maxWidth : 50
    },
    {headerName:'LEAD NAME',filter:true,cellStyle: { 'text-align': 'center' },minWidth:170,valueGetter: params => {
      const firstName = params.data.firstName;
      const lastName = params.data.lastName;
      return firstName ? `${firstName} ${lastName || ''}` : lastName || '';
    }},
    {field: 'emailId', filter: true,headerName:'EMAIL',cellStyle: {'text-align':'center'},minWidth:170},
    {field: 'phNumber', filter: true,headerName:'NUMBER',cellStyle: {'text-align':'center'},minWidth:170},
    {field: 'courseCode', filter: true,headerName:'COURSE NAME',cellStyle: {'text-align':'center'},minWidth:170},
    {field: 'courseName', filter: true,headerName:'COURSE CODE',cellStyle: {'text-align':'center'},minWidth:170},
    {field: 'company', filter: true,headerName:'COMPANY',cellStyle: {'text-align':'center'},minWidth:170},
    {field:'createdDateTime', filter: true,headerName:'DATE',minWidth:170,cellStyle: {'text-align':'center'},valueFormatter: (params) => {
      const date = new Date(params.value);
      const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with zero if needed
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (0-indexed)
      const year = date.getFullYear(); // Get full year
      return `${day}-${month}-${year}`; // Format as dd-mm-yyyy
  } },
    {field: 'jobTitle', filter: true,headerName:'JOB TITLE',cellStyle: {'text-align':'center'},minWidth:170},
    {field: 'yrsOfExp', filter: true,headerName:'EXPERIENCE',cellStyle: {'text-align':'center'},minWidth:170},
    {field: 'city', filter: true,headerName:'CITY',cellStyle: {'text-align':'center'},minWidth:170},
    {field: 'state', filter: true,headerName:'STATE',cellStyle: {'text-align':'center'},minWidth:140},
    { field: 'DELETE', cellRenderer: CustomButtonComponent1, pinned: 'right', maxWidth:90 }
  ]);

  const defaultColDef = useMemo(() => {
    return {
      flex: 1,
      minWidth: 150,
      editable: true,
      resizable:true,
    };
  }, []);

  useEffect(() => {
    fetch(`https://digital.globalknowledgetech.com:8143/sageapi/gktsage/gkcs/leadCapture/get/leads`)
    .then(result => result.json())
    .then(rowData => {
      console.log("Data from server:", rowData);
      setRowData(rowData);
    })
    .catch(error => console.error('Error fetching data:', error));
  }, []);
  // useEffect(() => {
  //   fetch(`${window.baseUrl}gkcs/leadCapture/get/leads`)
  //   .then(result => result.json())
  //   .then(rowData => {
  //     console.log("Data from server:", rowData);
  //     setRowData(rowData);
  //   })
  //   .catch(error => console.error('Error fetching data:', error));
  // }, []);

  const[reportees,setReportees] = useState([]);
  const[reportees1,setReportees1] = useState(localStorage.getItem("user_id"));
  useEffect(() => {

    fetch(`${window.baseUrl}user/get/reportees`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(result => result.json())
      .then(reportees => {
        console.log("Data from server:", reportees);
        setReportees(reportees);
      })
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  const onSelectionChanged = () => {
    const selectedNodes = gridRef.current.api.getSelectedNodes();
    const selectedData = selectedNodes.map(node => node.data); // Get data from all selected rows
    setSelectedRows(selectedData); // Store selected rows in state
    console.log('Selected Rows Data:', selectedData); // Log selected rows
  };

  const onHeaderCheckboxClick = (event) => {
    const isChecked = event.target.checked;
    const gridApi = gridRef.current.api;

    // Get all rendered nodes (rows on the current page)
    const renderedNodes = gridApi.getRenderedNodes();

    // Select/deselect only the rendered nodes
    renderedNodes.forEach((node) => {
      gridApi.getRowNode(node.id).setSelected(isChecked);
    });
  };


  // Handle button click to send selected rows to backend
  const onExport = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    if (selectedRows.length === 0) {
      toast.warn("No Rows are Selected");
      return;
    }

    let activityData = JSON.stringify({
      actvtyCmnt:  "",
      actvtyType: "New Lead",
    });

    // Construct lead data for all selected rows
    let leadDataList = selectedRows.map(row => ({
      id :row.id,
     // uuid :row.uuid,
      firstName: row.firstName,
      lastName: row.lastName,
      emailId: row.emailId,
      phNumber: row.phNumber,
      city: row.city,
      state: row.state,
      country: row.country,
      companyName: row.company,
      leads: [
        {
          ownerId: reportees1,
          leadStage: 'New lead',
          leadSource: 'Website',
        },
      ],
    }));

  //   const structuredData = {
  //     websiteleads: leadDataList
  // };
    const formData = new FormData();
    formData.append("actvty", activityData);
    formData.append("csLeads",JSON.stringify(leadDataList)); // Send the list of leads

    try {
      const response = await axios.post(`${window.baseUrl}customer/storeListOfLeads`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        }
      });
      console.log('Response from backend:', response.data);
      toast.success("Leads Converted Successfully");
      setTimeout(()=>{
        navigate("/leadList");
      },5000);
      
    } catch (error) {
      console.error('Error sending data to backend:', error);
      alert('Error sending data to backend');
    }
  };

  return (
    <div className='container-fluid'>
      <div className='row mt-2'>
        <h3 className='col-2 mt-1'>Website Leads</h3>
        <div className='col-4' style={{marginTop:'10px'}}> 
       <input
        type="checkbox"
        onChange={onHeaderCheckboxClick}
        style={{ marginBottom: 10 ,cursor:'pointer'}}
        />
        <span style={{marginLeft:"5px"}}>Select Current Page Rows</span>
      </div>
      <div className='col-3 mt-2'>
      <div className="input-group">
      <span className="col-6 col-md-5 col-sm-6 input-group-text" style={{padding:"2px 12px"}}>
        Reportees<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span>
      </span>
      <select
        className="col-6 col-md-5 form-select"
        id="mode"
        value={reportees1}
        onChange={e => {setReportees1(e.target.value)}}
        style={{padding:"2px 12px",cursor:'pointer'}}
        
      >
        <option value="" hidden ></option>
        <option value={user_id} >{user_id + " " + user_name}</option>
        {reportees.map(leads => (
          <option value={leads.employeeId}> {leads.employeeId + " " + leads.userName}</option>
        ))}
        ;
      </select>
    </div>
      </div>
      <div className='col-1'></div>
        <div className='col-2 mt-2' style={{textAlign:"start"}}><button className='btn btn-primary' onClick={e => onExport(e)} style={{padding:"2px 2px"}}>Convert to Leads</button> </div>
      </div>
      <div className="my-custom-grid ag-theme-alpine" style={{ height: 452 }}>  
        <AgGridReact 
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 25, 50]}
          rowHeight={rowHeight}
          rowSelection="multiple"  // Allows multiple rows to be selected
          onSelectionChanged={onSelectionChanged}  // Event handler for selection changes
          //headerCheckboxSelectionFilteredOnly={true}
          
       />
      </div>
    </div>
  );
}

export default TableData;


