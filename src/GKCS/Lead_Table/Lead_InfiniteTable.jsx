import React, { useState, useMemo, useCallback, useRef,useEffect } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";
import { MdDeleteForever } from "react-icons/md";
import axios from 'axios';
import { IoMdArrowBack } from "react-icons/io";


function DataTable1({ onSelection }) {
    const gridApiRef = useRef(); // Reference to ag-Grid API
    const navigate = useNavigate();
    const rowHeight = 30;
    const lastIdRef = useRef(0); // Use a ref to store the last ID fetched
    const [reportees1,setReportees1] = useState(null);
    const [ reportees,setReportees] = useState([]);
    const user_id = localStorage.getItem("user_id");
    const user_name = localStorage.getItem("user_name");
    const [selectedRows,setSelectedRows] = useState([]);


    const update = id => {
        localStorage.setItem("leadId", id);
        navigate("/updateLead");
    };
  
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

      const updatedata = () => {
        
        console.log(selectedRows);
        const id = toast.loading("Please wait...", {});
    
        const jsonData = {
          ids : selectedRows
        }
    
        axios.post(`${window.baseUrl}customer/bulkUpdate/leads/${reportees1}`, jsonData, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`,
            'Content-Type': 'application/json'
          }
        })
          .then(res => {
              if(res.status === 200){
                toast.update(id, {
                  render: "Leads Reassigned Succesfully",
                  type: "success",
                  isLoading: false,
                  autoClose: true,
                  closeButton: true,
                  theme: "colored",
                });
                setTimeout(()=>{
                  window.location.reload();
                },2000);
              }
              navigate('/leadlist')
          })
          .catch(err => {
            toast.update(id, {
              render: "Error while reassigning leads",
              type: "error",
              isLoading: false,
              autoClose: true,
              closeButton: true,
              theme: "colored",
            });
          })
      }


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

    
    const onExportClick = () => {
        const selectedRows = gridApiRef.current.api.getSelectedRows();
        
        // Check if selected rows have data
        if (selectedRows.length > 0) {
            // Get stage and owner_id from local storage (leave as empty string if not present)
            const stage = localStorage.getItem('stage') || '';
            const ownerId = localStorage.getItem('user_id') || '';
            
    
            // Build the filename
           // const stageValue = stage ? stage.substring(0, 3).toUpperCase() : ''; // Get first 3 chars of stage or leave empty
            const ownerValue = ownerId || ''; // Leave empty if ownerId not found
            const now = new Date();
            const istOffset = 5.5 * 60 * 60 * 1000; // 5.5 hours in milliseconds
            const istTime = new Date(now.getTime() + istOffset);
            const timestamp = istTime.toISOString().slice(0, 19).replace(/[:T]/g, '-');

            const fileName = `${ownerValue}_${timestamp}.csv`.replace(/^_+|_+$/g, ''); // Remove leading/trailing underscores if any part is missing
    //const fileName = `${leadStageValue}${leadStageValue && leadSourceValue ? '-' : ''}${leadSourceValue}${(leadStageValue || leadSourceValue) ? '-' : ''}${ownerValue}-${timestamp}.csv`;

            // Export the selected rows with the generated filename
            const params = {
                fileName: fileName || 'export.csv', // Fallback to 'export.csv' if filename is empty
                onlySelected: true,  // Ensures only selected rows are exported
            };
            gridApiRef.current.api.exportDataAsCsv(params);
    
        } else {
            toast.info('Please select the rows to export');
        }
    };
    

    const [columnDefs] = useState([
        {
            maxWidth: 50,
            checkboxSelection: true,
            pinned: true,
            filter:true
        },
        
        
        { field: 'first_name', headerName: 'LEAD NAME',  cellStyle: { 'text-align': 'center' } ,},
        //{ field: 'last_name', headerName: 'LEAD NAME',  cellStyle: { 'text-align': 'center' } },
    { field: 'email_id', filter: true, headerName: 'EMAIL', cellStyle: { 'text-align': 'center' } },
    { field: 'alt_email_id', filter: true, headerName: 'ALT EMAIL', cellStyle: { 'text-align': 'center' } },
    { field: 'ph_number', filter: true, headerName: 'NUMBER', cellStyle: { 'text-align': 'center' } },
    { field: "lead_stage", headerName: 'LEAD STAGE', filter: true, cellStyle: { 'text-align': 'center' } },
    { field: "lead_source", headerName: 'LEAD SOURCE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: 'prgs_inrstd', headerName: 'PROGRAM INTERESTED', filter: true, cellStyle: { 'text-align': 'center' },minWidth:240 },
   // { field: 'alt_ph_number', filter: true, headerName: 'ALT NUMBER', cellStyle: { 'text-align': 'center' },minWidth:160 },

    { field: 'alt_ph_number', filter: true, headerName: 'ALT NUMBER', cellStyle: { 'text-align': 'center' },minWidth:160 },
    { field: 'email_id', filter: true, headerName: 'EMAIL', cellStyle: { 'text-align': 'center' } },
    { field: 'country', filter: true, headerName: 'COUNTRY', cellStyle: { 'text-align': 'center' } },
    { field: 'state', filter: true, headerName: 'STATE', cellStyle: { 'text-align': 'center' } },
    { field: 'city', filter: true, headerName: 'CITY', cellStyle: { 'text-align': 'center' } },
    { field: 'dept', filter: true, headerName: 'DEPARTMENT', cellStyle: { 'text-align': 'center' },minWidth:160 },
    { field: 'domain', filter: true, headerName: 'DOMAIN', cellStyle: { 'text-align': 'center' } },
    { field: 'company_name', filter: true, headerName: 'COMPANY NAME', cellStyle: { 'text-align': 'center' } ,minWidth:190},
    { field: 'yrs_exp', filter: true, headerName: 'EXPERIENCE', cellStyle: { 'text-align': 'center' } },
    //{ field: "lead_stage", headerName: 'LEAD STAGE', filter: true, cellStyle: { 'text-align': 'center' } },
    { field: "lead_score", headerName: 'LEAD SCORE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    //{ field: "lead_source", headerName: 'LEAD SOURCE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    //{ field: "lead_stage", headerName: 'LEAD STAGE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: "lead_age", headerName: 'LEAD AGE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    
    { field: "created_date_time", headerName: 'CREATED ON', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 ,valueFormatter: (params) => {
        const date = new Date(params.value);
        const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with zero if needed
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (0-indexed)
        const year = date.getFullYear(); // Get full year
        return `${day}-${month}-${year}`; // Format as dd-mm-yyyy
    } },
    { field: "created_by", headerName: 'CREATED BY', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: "lead_assigned_date", headerName: 'ASSIGNED DATE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 190 ,valueFormatter: (params) => {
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
   // { field: "lead_assigned_date", headerName: 'ASSIGNED DATE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 190 },
    { field: "owner_name", headerName: 'OWNER NAME', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: "owner_email", headerName: 'OWNER EMAIL', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: "owner_id", headerName: 'OWNER ID', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 },
    { field: "yr_of_passing", headerName: 'YEAR OF PASSING', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 190 },
    { field: 'prospect_id', headerName: 'PROSPECT ID', filter: true, cellStyle: { 'text-align': 'center' }, },
   // { field: 'lead_number', headerName: 'LEAD NUMBER', filter: true, cellStyle: { 'text-align': 'center' },minWidth:190 },
   // { field: 'prgs_inrstd', headerName: 'PROGRAM INTRUSTED', filter: true, cellStyle: { 'text-align': 'center' },minWidth:240 },
    { field: 'payment_pitched', headerName: 'PAYMENT PITCHED', filter: true, cellStyle: { 'text-align': 'center' }, },
    { field: 'onboarding_stage', headerName: 'ONBOARDING STAGE', filter: true, cellStyle: { 'text-align': 'center' },minWidth:240 },
    { field: 'languages', headerName: 'LANGUAGE KNOWN', filter: true, cellStyle: { 'text-align': 'center' }, },
    { field: 'engagement_score', headerName: 'ENGAGEMENY SCORE', filter: true, cellStyle: { 'text-align': 'center' },minWidth:190 },
    { field: 'lead_quality', headerName: 'LEAD QUALITY', filter: true, cellStyle: { 'text-align': 'center' },minWidth:190 },
    { field: 'tech_session', headerName: 'TECHNICAL SESSION', filter: true, cellStyle: { 'text-align': 'center' }, minWidth:190},
    { field: 'tech_engg', headerName: 'TECHNICAL ENGINEER', filter: true, cellStyle: { 'text-align': 'center' }, },
    { field: 'DELETE', cellRenderer: CustomButtonComponent1, pinned: 'right', maxWidth: 90 },

          ]);

    const defaultColDef = useMemo(() => ({
        flex: 1,
        minWidth: 150,
        editable: true,
        resizable: true,
        editable: false,
        
    }), []);

    
    
    
const PAGE_SIZE = 20;  // Define your page size

// Cache to store previously fetched data
const dataCache = {};

const fetchData = (params) => {
    const { startRow, endRow } = params;
    const currentLastId = lastIdRef.current;

    // Check if the data is already cached
    if (dataCache[startRow]) {
        console.log('Serving data from cache');
        console.log(dataCache);
        
        params.successCallback(dataCache[startRow], -1);
        return;
    }

    // Build your fetch URL
    const fetchUrl = `${window.baseUrl}customer/leads/load/${currentLastId}`;
    fetch(fetchUrl, {
        headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
        },
        method: "GET"
    })
    .then(result => result.json())
    .then(data => {
        if (data.length > 0) {
            // Update lastIdRef to track the last fetched item
            lastIdRef.current = data[data.length - 1].id;
            console.log(lastIdRef.current);

            // Cache the fetched data based on the startRow
            dataCache[startRow] = data;

            // If data fetched is less than PAGE_SIZE, it means this is the last batch
            const newLastRow = data.length < PAGE_SIZE ? startRow + data.length : -1;

            // Pass the data and new last row to the success callback
            params.successCallback(data, newLastRow);
        } else {
            // If no data, we're at the end, so set last row equal to startRow (no more data)
            params.successCallback([], startRow);
        }
    })
    .catch(error => {
        console.error('Error fetching data:', error);
        params.failCallback();
    });
};

const onGridReady = (params) => {
    const datasource = {
        getRows: (params) => {
            // Fetch data from the server or cache
            fetchData(params);
        },
    };
    params.api.setDatasource(datasource);
};


    const getRowId = useCallback(function (params) {
        return params.data.id;
   }, []);
    const onSelectionChanged = useCallback(() => {
        if (gridApiRef.current) {
            
            const selectedNodes = gridApiRef.current.api.getSelectedNodes();
            const selectedRows = selectedNodes.map(node => node.data.customer_id);
            console.log(selectedRows);
            setSelectedRows(selectedRows);
            
            
            //onSelection(selectedNodes);
           
            
        }
    }, []);

    const onRowDoubleClicked = useCallback((event) => {
        update(event.data.id); // Navigate when a row is double-clicked
        localStorage.setItem("checkAllLeads", true);
    }, []);

const paginationGetRowRangeString = (params) => {
  return `Page ${params.currentPage + 1} of Many`;
};

    

    return (
        <div className='container-fluid'>
        <div className='row mt-2'>
        <div className='col-2'>
        <button
                type="button"
                className="btn btn-sm"
                style={{
                  fontWeight: "bold",
                  fontSize: "10px",
                  border: "none",
                  backgroundColor: "#4ed4ff",
                  display: "flex",
                  gap: "8px",
                  width: "50%",
                  marginTop:"2px",
                  textAlign:'end'
                }}
                
                onClick={e=>history.back(e)}
              ><IoMdArrowBack  style={{marginTop:'3px'}}/>Back</button>
              </div>
              <div className='col-8'>
              <h3>AllLeads</h3>
              </div>
        </div>
            
            <div className='row'>
            <div className='col-10 col-md-6' style={{backgroundColor:"whitesmoke",padding:"8px",borderRadius:"5px"}}>
            <div className='row'>
            <div className='col-6'>
            <div className="input-group">
                <span className="col-6 col-md-5 input-group-text">
                  Reportees
                </span>
                <select
                  className="col-6 col-md-5 form-select"
                  id="mode"
                  value={reportees1}
                  onChange={e => setReportees1(e.target.value)}
                  style={{cursor:'pointer'}}
                >
                <option value="" hidden ></option>
                <option value={user_id} >{user_id + " " + user_name}</option>
                {reportees.map(leads => (
                  <option value={leads.employeeId}> {leads.employeeId + " " + leads.userName}</option>
                ))}
                  
                  
                </select>
              </div>
              </div>
            <div className='col-4 mt-1'>
            <button className='btn btn-primary' onClick={e =>{updatedata()}} disabled={selectedRows.length > 0 && reportees1 ? false : true}
            style={{padding:"2px 12px",cursor:'pointer'}}>Reassign</button>
            </div>
            </div>
            
            </div>
            <div className='col-2 mt-2' style={{ textAlign: "start" }}>
                <button className='btn btn-primary' onClick={onExportClick} style={{ padding: "2px 2px" }}>
                    Download Selected Leads
                </button>
            </div>
            </div>

            <div className="my-custom-grid ag-theme-alpine" style={{ height: 390 ,marginTop:'34px'}}>
                <AgGridReact
                    ref={gridApiRef}
                    columnDefs={columnDefs}
                    defaultColDef={defaultColDef}
                    rowSelection={'multiple'}
                    rowModelType={'infinite'}
                    rowHeight={rowHeight}
                    cacheBlockSize={20} // Number of rows to load initially
                    cacheOverflowSize={2}
                    maxConcurrentDatasourceRequests={1}
                    infiniteInitialRowCount={20} // Number of rows to display initially
                    maxBlocksInCache={2} // Maximum number of cache blocks
                    onGridReady={onGridReady}
                    onSelectionChanged={onSelectionChanged} // Listen for selection changes
                    onRowDoubleClicked={onRowDoubleClicked} // Listen for double-click events
                    pagination={true}
                    paginationPageSize={20}
                    getRowId={getRowId}
                    paginationPageSizeSelector={[10, 25, 50]}
                   // paginationNumberFormatter={}
                />
            </div>
        </div>
    );
}

export default DataTable1;




