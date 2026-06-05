import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { MdDeleteForever } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
// import "./table.css";
import { Button } from "react-bootstrap";
import { toast } from "react-toastify";
import InfinteTable from './Lead_InfiniteTable';
import * as XLSX from 'xlsx';
import { FaFileCsv } from "react-icons/fa6";
import { FaFileExcel } from "react-icons/fa6";
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';



function DataTable() {
  const [source, setSource] = useState('');
  const [reportees2, setReportees2] = useState(localStorage.getItem("user_id"));
  const user_authority = localStorage.getItem("user_authority");
  const user_id = localStorage.getItem("user_id");
  const stage = localStorage.getItem('lead_stage')
  const user_name = localStorage.getItem("user_name");
  const[showAllLeads,setShowAllLeads] = useState(false);
  const navigate = useNavigate();
  const [lastRowId, setLastRowId] = useState(0);
  const [gridApi, setGridApi] = useState(null);
  const [quickFilter, setQuickFilter] = useState("");
 const [selectedRows, setSelectedRows] = useState([]);
  const[showFilterFields,setShowFilterFields] = useState(true);
  const[availableLists,setAvailableLists] = useState([]);
  const[selectedListName,setSelectedListName] = useState();

  
  const onSelectionChanged = () => {
    if (gridRef.current && gridRef.current.api) {
      
      const selectedNodes = gridRef.current.api.getSelectedNodes();
      const selectedRows = selectedNodes.map(node => node.data.customer_id);
      setSelectedRows(selectedRows);
      console.log(selectedRows);
    }
  };

const onHeaderCheckboxClick = (event) => {
  const isChecked = event.target.checked;
  const gridApi = gridRef.current.api;

  // Get all rows in the current cache (not just rendered rows)
  gridApi.forEachNode((node) => {
      // Select/deselect all nodes in the current fetch
      node.setSelected(isChecked);
  });
};

 
  const onRowDoubleClicked = (params) => {
    const leadId = params.data.id; // Assuming the lead ID is in the 'id' field
    localStorage.setItem("leadId", leadId);
    navigate("/updateLead");
  };

  const onRowSelection = (params) =>{
    const selectedRows = params.map(node => node.data.customer_id);
    setSelectedRows(selectedRows);
    console.log(selectedRows);
  }


const onExportClick = () => {
  
  const leadStageValue = leadStage ? leadStage.substring(0, 3).toUpperCase() : ''; 
  const leadSourceValue = source ? source.substring(0, 3) : ''; 
  const ownerValue = reportees2 || ''; 

  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000; // 5.5 hours in milliseconds
  const istTime = new Date(now.getTime() + istOffset);
  const timestamp = istTime.toISOString().slice(0, 19).replace(/[:T]/g, '-');

  const fileName = `${leadStageValue}${leadStageValue && leadSourceValue ? '-' : ''}${leadSourceValue}${(leadStageValue || leadSourceValue) ? '-' : ''}${ownerValue}-${timestamp}.csv`;

  // Export only selected rows
  if (selectedRows.length > 0) {
  gridRef.current.api.exportDataAsCsv({
    fileName: fileName,
    onlySelected: true,  // This ensures only selected rows are exported
  });
}else{
  toast.info('Please Select the rows');
}
};


const onExportClick1 = () => {
  debugger;
  const leadStageValue = leadStage ? leadStage.substring(0, 3).toUpperCase() : ''; 
  const leadSourceValue = source ? source.substring(0, 3) : ''; 
  const ownerValue = reportees2 || ''; 

  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000; // 5.5 hours in milliseconds
  const istTime = new Date(now.getTime() + istOffset);
  const timestamp = istTime.toISOString().slice(0, 19).replace(/[:T]/g, '-');

  const fileName = `${leadStageValue}${leadStageValue && leadSourceValue ? '-' : ''}${leadSourceValue}${(leadStageValue || leadSourceValue) ? '-' : ''}${ownerValue}-${timestamp}.xlsx`;

  // Export selected rows or all rows if nothing is selected
  //const exportData = selectedRows.map(id => rowData.find(row => row.customer_id === id)) ;

  if (selectedRows.length > 0) {
    // Convert data to Excel format using SheetJS
    const worksheet = XLSX.utils.json_to_sheet(selectedRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Leads");

    // Save the Excel file
    XLSX.writeFile(workbook, fileName);
  } else {
    toast.info('Please select the rows or ensure data is available for export.');
  }
};




  const update = id => {
    localStorage.setItem("leadId", id);
    navigate("/updateLead")

  }

  function getallleads(){
    navigate('/getallLeads');
   }
  

  useEffect(() => {
    if(reportees2 !=''){
    axios.get(`${window.baseUrl}customer/leads/get/priorityList/${reportees2}`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
    })
        .then((res) => {
            setAvailableLists(res.data);
        })
      }
}, [reportees2]);


  const PAGE_SIZE = 50;  // Define your page size
  const lastIdRef = useRef(0); // Use a ref to store the last ID fetched

// // Cache to store previously fetched data
 const dataCache = {};


const fetchData = (params) => {
  const { startRow, endRow } = params; // Get start and end row for pagination
  const currentLastId = lastIdRef.current; // Use this for pagination
  const formData = new FormData();

  leadStage && formData.append("leadStg", leadStage);
  source && formData.append("leadSrc", source);

  if (localStorage.getItem("checkAllLeads")) {
      localStorage.removeItem("checkAllLeads");
  } else {
      const userId = localStorage.getItem("user_id2") || localStorage.getItem("user_id");
      formData.append("owner", userId);
  }

  // Build your fetch URL
  const fetchUrl = `${window.baseUrl}customer/leadsByFilters/${currentLastId}/50`;

  fetch(fetchUrl, {
      headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      method: "POST",
      body: formData,
  })
  .then((result) => result.json())
  .then((data) => {
    
      if (data.length > 0) {
          lastIdRef.current = data[data.length - 1].id; // Update last ID for pagination
          console.log(lastIdRef.current);
          
          const newLastRow = data.length < PAGE_SIZE ? startRow + data.length : -1; // Determine if this is the last page
          params.successCallback(data, newLastRow); // Pass data and new last row to grid
      } else {
          params.successCallback([], startRow); // No more data
      }
  })
  .catch((error) => {
      console.error("Error fetching data:", error);
      params.failCallback(); // Handle failure
  });
};


const onGridReady = (params) => {
  setGridApi(params.api); 
  const datasource = {
      getRows: (params) => {
          // Fetch data from the server or cache
          fetchData(params);
      },
  };
  params.api.setDatasource(datasource);
  params.api.setGridOptions({
    cacheQuickFilter: true, // Enable client-side quick filtering
  });
  
};

const CustomButtonComponent1 = (params) => {
    return <div onClick={() => handleDelete(params.data.id)} style={{ cursor: "pointer" }}>
      < MdDeleteForever style={{fontSize:'20px'}}/>
    </div>
  };

    const handleDelete = async (id) => {
      try {
          const response = await axios.post(`${window.baseUrl}customer/deleteRecords/${id}`, {
              headers: {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
                  'Content-Type': 'application/json',
              },
          });
  
          // Check if the response indicates success
          if (response.status === 200) {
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
  
  const gridRef = useRef();
  const rowHeight = 30;
  const [reportees, setReportees] = useState([]);
  const [reportees1, setReportees1] = useState(null);
 
  const [rowData, setRowData] = useState([]);
 
  const [columnDefs, setColumnDefs] = useState([
    { field: 'id', headerName: 'ID', hide: true },
    {
      headerName: "Checkbox",
      headerCheckboxSelection: true,
      checkboxSelection: true,
      pinned: true, maxWidth: 58
    },
  //  {  headerName: 'LEAD NAME',  cellStyle: { 'text-align': 'center' },valueGetter: (params) => `${params.data.first_name} `+ `${params.data.last_name}`},
    { field: 'first_name', headerName: 'LEAD NAME', filter: true, cellStyle: { 'text-align': 'center' } },
    { field: 'email_id', filter: true, headerName: 'EMAIL', cellStyle: { 'text-align': 'center' } },
    
    { field: 'ph_number', filter: true, headerName: 'NUMBER', cellStyle: { 'text-align': 'center' } },
    { field: "lead_stage", headerName: 'LEAD STAGE', filter: true, cellStyle: { 'text-align': 'center' } },
    { field: "lead_source", headerName: 'LEAD SOURCE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: 'prgs_inrstd', headerName: 'PROGRAM INTERESTED', filter: true, cellStyle: { 'text-align': 'center' },minWidth:240 },
    { field: 'alt_ph_number', filter: true, headerName: 'ALT NUMBER', cellStyle: { 'text-align': 'center' },minWidth:160 },
    { field: 'alt_email_id', filter: true, headerName: 'ALT EMAIL', cellStyle: { 'text-align': 'center' } },
    { field: 'country', filter: true, headerName: 'COUNTRY', cellStyle: { 'text-align': 'center' } },
    { field: 'state', filter: true, headerName: 'STATE', cellStyle: { 'text-align': 'center' } },
    { field: 'city', filter: true, headerName: 'CITY', cellStyle: { 'text-align': 'center' } },
    { field: 'dept', filter: true, headerName: 'DEPARTMENT', cellStyle: { 'text-align': 'center' },minWidth:160 },
    { field: 'domain', filter: true, headerName: 'DOMAIN', cellStyle: { 'text-align': 'center' } },
    { field: 'company_name', filter: true, headerName: 'COMPANY NAME', cellStyle: { 'text-align': 'center' } ,minWidth:190},
    { field: 'yrs_exp', filter: true, headerName: 'EXPERIENCE', cellStyle: { 'text-align': 'center' } },
    
   { field: "actvty_type", headerName: 'ACTIVITY TYPE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    {
      field: "last_creation_date",
      headerName: 'ACTIVITY DATE',
      filter: true,
      minWidth: 170,
      cellStyle: { 'text-align': 'center' },
      valueFormatter: (params) => {
          const date = new Date(params.value);
          const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with zero if needed
          const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (0-indexed)
          const year = date.getFullYear(); // Get full year
          return `${day}-${month}-${year}`; // Format as dd-mm-yyyy
      }
  },
    { field: "lead_score", headerName: 'LEAD SCORE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    
    //{ field: "lead_stage", headerName: 'LEAD STAGE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: "lead_age", headerName: 'LEAD AGE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: "created_date_time", headerName: 'CREATED ON', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170,valueFormatter: (params) => {
      const date = new Date(params.value);
      const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with zero if needed
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (0-indexed)
      const year = date.getFullYear(); // Get full year
      return `${day}-${month}-${year}`; // Format as dd-mm-yyyy
  }  },
    { field: "created_by", headerName: 'CREATED BY', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: "lead_assigned_date", headerName: 'ASSIGNMENT DATE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 190,valueFormatter: (params) => {
      const date = new Date(params.value);
      const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with zero if needed
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (0-indexed)
      const year = date.getFullYear(); // Get full year
      return `${day}-${month}-${year}`; // Format as dd-mm-yyyy
  } },
     
     { field: "updated_date_time", headerName: 'MODIFIED ON', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 190,valueFormatter: (params) => {
      const date = new Date(params.value);
      const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with zero if needed
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (0-indexed)
      const year = date.getFullYear(); // Get full year
      return `${day}-${month}-${year}`; // Format as dd-mm-yyyy
  } },
     {field:'updated_by', headerName:'MODIFIED BY',filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170},
    { field: "owner_name", headerName: 'OWNER NAME', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: "owner_email", headerName: 'OWNER EMAIL', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: "owner_id", headerName: 'OWNER ID', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: "yr_of_passing", headerName: 'YEAR OF PASSING', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 190 },
    { field: 'prospect_id', headerName: 'PROSPECT ID', filter: true, cellStyle: { 'text-align': 'center' }, },
    //{ field: 'lead_number', headerName: 'LEAD NUMBER', filter: true, cellStyle: { 'text-align': 'center' },minWidth:190 },
    
    { field: 'payment_pitched', headerName: 'PAYMENT PITCHED', filter: true, cellStyle: { 'text-align': 'center' }, minWidth:218},
    { field: 'onboarding_stage', headerName: 'ONBOARDING STAGE', filter: true, cellStyle: { 'text-align': 'center' },minWidth:240 },
    { field: 'languages', headerName: 'LANGUAGE KNOWN', filter: true, cellStyle: { 'text-align': 'center' }, },
    { field: 'engagement_score', headerName: 'ENGAGEMENT SCORE', filter: true, cellStyle: { 'text-align': 'center' },minWidth:190 },
    { field: 'lead_quality', headerName: 'LEAD QUALITY', filter: true, cellStyle: { 'text-align': 'center' },minWidth:190 },
    { field: 'tech_session', headerName: 'TECHNICAL SESSION', filter: true, cellStyle: { 'text-align': 'center' }, minWidth:206},
    { field: 'tech_engg', headerName: 'TECHNICAL ENGINEER', cellStyle: { 'text-align': 'center' },minWidth:218 },
   { field: 'DELETE', cellRenderer: CustomButtonComponent1, pinned: 'right', maxWidth: 90 },
    
  ]);
 

  const defaultColDef = useMemo(() => {
    return {
      flex: 1,
      minWidth: 150,
      editable: false,
      resizable: true,
      
      
    };
  }, []);


  const [leadStages, setLeadStages] = useState([]);
  const [leadStage, setLeadStage] = useState();
  const [leadSource,setleadSource] = useState([]);
  const [leadSources,setleadSources] = useState();
  useEffect(() => {
    axios.get(`${window.baseUrl}utility/get/GKCSLDSTG`).then((res) => {
      setLeadStages(res.data);
    });
  }, []);

  useEffect(() => {
    axios.get(`${window.baseUrl}customer/getLeadSource`).then((res) => {
      setleadSource(res.data);
    });
  }, []);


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

 

let lastIdRef1 = { current: 0 }; // Initialize lastId to 0 for the first fetch
function handleSave() {
  if (showFilterFields) {
    const newDatasource = {
      getRows: (params) => {
        const { startRow, endRow } = params;
        const currentLastId1 = lastIdRef1.current;
        const headers = {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        };

        const formData = new FormData();
        if (leadStage) formData.append("leadStg", leadStage);
        if (source) formData.append("leadSrc", source);
        formData.append("owner", reportees2);

        axios
          .post(`${window.baseUrl}customer/leadsByFilters/${currentLastId1}/50`, formData, { headers })
          .then((res) => {
            if (res.status === 200 && res.data.length > 0) {
              lastIdRef1.current = res.data[res.data.length - 1].id;

              const data = res.data;
              const isLastPage = data.length < (endRow - startRow);
              const lastRow = isLastPage ? startRow + data.length : undefined;

              params.successCallback(data, lastRow);
            } else {
              params.successCallback([], startRow);
            }
          })
          .catch((error) => {
            console.error("Error fetching data:", error);
            params.failCallback();
          });
      },
    };

    if (gridApi) {
      gridApi.setDatasource(newDatasource);
    }
  } else {
    const newDatasource = {
      getRows: (params) => {
        const { startRow, endRow } = params;

        axios
          .get(`${window.baseUrl}customer/leads/get/leadsFrmList/${selectedListName}`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "multipart/form-data",
            },
          })
          .then((res) => {
            if (res.status === 200 && res.data.length > 0) {
              const data = res.data;
              const isLastPage = data.length < (endRow - startRow);
              const lastRow = isLastPage ? startRow + data.length : undefined;

              params.successCallback(data, lastRow);
            } else {
              params.successCallback([], startRow);
            }
          })
          .catch((error) => {
            console.error("Error fetching data:", error);
            params.failCallback();
          });
      },
    };

    if (gridApi) {
      gridApi.setDatasource(newDatasource);
    }
  }
}


  function getButtonStyles(value){
      let json = {
        border : "1px solid black",
        color : "blue",
        padding : "2px 12px"
      }
      if(value){
        json.backgroundColor = "blue";
        json.color = "white"
      }
      return json
  }
  // const onQuickFilterChanged = useCallback((event) => {
  //   if (gridRef.current && gridRef.current.api) {
     
  //     gridRef.current.api.setQuickFilter(event.target.value);
  //   }
  // }, []);
  
  // const handleQuickFilterChange = (event) => {
  //   setQuickFilter(event.target.value);
  //   gridRef.current.api.setQuickFilter(event.target.value); // Update the grid's quick filter
  // };
  
  const handleQuickFilterChange = (event) => {
    setQuickFilter(event.target.value);
    if (gridRef.current && gridRef.current.api) {
      gridRef.current.api.setQuickFilter(event.target.value); // Apply the quick filter
    }
  };
  

  // useEffect(() => {
  //   // Cleanup grid when it's destroyed or toggled
  //   return () => {
  //     if (gridRef.current) {
  //       gridRef.current.api && gridRef.current.api.destroy();
  //     }
  //   };
  // }, [showAllLeads]);

  return (
    <div className='container-fluid'>

      <h3>Leads</h3>
      <div className='row'>
        <div className='col-12 col-md-9' style={{backgroundColor:"whitesmoke",padding:"8px",borderRadius:"5px"}}>
          <div className='row'>
            <div className='col' style={{textAlign:"start"}}><button className='btn' style={getButtonStyles(showFilterFields)} onClick={e => setShowFilterFields(true)} >Filter By</button> <button className='btn' style={getButtonStyles(!showFilterFields)} onClick={e => setShowFilterFields(false)} >My Priority List</button></div>
          </div>
            <div className='row mt-1 '>
              {showFilterFields &&(
              
              <div className='col-12 col-sm-4 col-md-3'>
              <div className="input-group">
              <span className="col-6 col-md-5 col-sm-6 input-group-text" style={{padding:"2px 12px"}}>
                Lead Stage<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span>
              </span>
              <select
                className='col-6 col-md-7 form-select'
                value={leadStage}
                onChange={(e) => setLeadStage(e.target.value)}
                style={{padding:"2px 12px",cursor:'pointer'}}
              >
                <option value={""} hidden></option>
                {leadStages.map((leadStage, id) => (
                  <option value={leadStage.value}>{leadStage.value}</option>
                ))}
              </select>
            </div>
              </div>
              )}
              {showFilterFields &&(
              <div className='col-12 col-sm-4 col-md-3'>
              <div className="input-group">
              <span className="col-6 col-md-5 col-sm-6 input-group-text" style={{padding:"2px 12px"}}>
                Lead Source
              </span>
              <select
                className='col-6 col-md-7 form-select'
                value={source}
                onChange={(e) => setSource(e.target.value)}
                style={{padding:"2px 12px",cursor:'pointer'}}
              >
                <option value={""} hidden></option>
                {leadSource.map((leadSources, id) => (
                  <option value={leadSources.lead_source}>{leadSources.lead_source}</option>
                ))}
              </select>
            </div>
              </div>
              )}
              { user_authority.includes(12) ? null : <div className='col-12 col-sm-4 col-md-4'>
                <div className="input-group">
                <span className="col-6 col-md-5 col-sm-6 input-group-text" style={{padding:"2px 12px"}}>
                  Owner<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span>
                </span>
                <select
                  className="col-6 col-md-5 form-select"
                  id="mode"
                  value={reportees2}
                  onChange={e => {setReportees2(e.target.value)}}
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
                </div> }
              
              {!showFilterFields && (

                <div className='col-12 col-sm-4 col-md-5'>
                <div className="input-group">
                <span className="col-6 col-md-6 col-sm-6 input-group-text" style={{padding:"2px 12px"}}>
                  Available Lists<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span>
                </span>
                <select
                  className='col-6 col-md-6 form-select'
                  value={selectedListName}
                  onChange={(e) => setSelectedListName(e.target.value)}
                  style={{padding:"2px 12px",cursor:'pointer'}}
                  
                >
                  <option value={""} hidden></option>
                  {availableLists.map((availList, id) => (
                    <option value={availList.lstName}>{availList.lstName}</option>
                  ))}
                </select>
              </div>
                </div>
              )}
              
              
                
              <div className='col-12 col-sm-12 col-md-2'>
                <div className='row'>
                  <div className='col-6' style={{display:"flex",justifyContent:"center"}}>
                  <Button
              className="cusupdate12"
              type="submit"
              onClick={e => {
                handleSave();
              }}
              style={{padding:"2px 12px"}}
            >
              Filter
            </Button>
                  </div>
                  <div className='col-6' style={{display:"flex",justifyContent:"center"}}>
                  <Button
              className="cusupdate12"
              type="submit"
              style={{padding:"2px 12px"}}
              onClick={e => {
               setLeadStage("") ;setSource(""); setReportees2(localStorage.getItem("user_id"));setSelectedListName("");setRowData([]);
              }}
              
            >
              Clear
            </Button>
                  </div>
                </div>
              
            
              </div>
            </div>
        </div>
        {user_authority.includes(11) && 
        <div className='col-12 col-md-3'>
          
          <div className = 'row'>
          <div className='row mt-4'>
                
                <div className='col-8'><button className='btn btn-primary' onClick={e =>{ getallleads()}}>Get All Leads</button></div>

                {!showAllLeads && (
                  <>
                <Tippy content ="Export As Csv">
                <div className='col-4 '>
                <FaFileCsv  onClick={onExportClick} style={{ cursor: 'pointer',fontSize:'30px'}} /> 
                </div>
                </Tippy>
               
                </>
                //<div className='col-6' style={{textAlign:"start"}}><button className='btn btn-primary' onClick={e => onExportClick(e)} style={{padding:"2px 2px"}}>Download Leads</button> </div>)}
                )}

          </div>
          
          </div>
           
</div> }
      </div>
      
      {!showAllLeads ?
      <div className='row'>
        <div className ='col-2 '><input
            type="text"
            className="form-control"
            placeholder="Quick Filter..."
            //onChange={onQuickFilterChanged}
            onChange={handleQuickFilterChange}
            style={{ marginBottom: '-12px',marginTop:'4px' }}
          />
</div>
       
       <div className='col-3' style={{marginTop:'10px'}}> 
       <input
        type="checkbox"
        onChange={onHeaderCheckboxClick}
        style={{ marginBottom: 10 ,cursor:'pointer'}}
        />
        <span style={{marginLeft:"5px"}}>Select Current Page Rows</span>
      </div>
      
      


      <div className="my-custom-grid ag-theme-alpine" style={{ height: 350}}>
          <AgGridReact
          ref={gridRef}
          onGridReady={onGridReady}
          rowModelType="infinite"
          cacheBlockSize={50}
          rowBuffer={0}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={50}
          rowHeight={rowHeight}
          quickFilterText={quickFilter}
          rowSelection="multiple"
          singleClickEdit={true}
          onSelectionChanged={onSelectionChanged}
          onRowDoubleClicked ={onRowDoubleClicked }
        />
      </div>
            
         
      </div> : <InfinteTable  onSelection={(params) => onRowSelection(params)} /> }
    </div>
  );
};
export default DataTable;

