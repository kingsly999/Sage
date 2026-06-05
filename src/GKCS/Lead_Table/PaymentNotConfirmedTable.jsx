import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { FaEdit } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
// import "./table.css";
import { Button } from "react-bootstrap";
import { toast } from "react-toastify";


function DataTable() {
  const [source, setSource] = useState('');
  const user_authority = localStorage.getItem("user_authority");
  const user_id = localStorage.getItem("user_id");
  const user_name = localStorage.getItem("user_name");
  const navigate = useNavigate();
  
  const [selectedRows, setSelectedRows] = useState([]);

  const onSelectionChanged = () => {
    if (gridRef.current && gridRef.current.api) {
      const selectedNodes = gridRef.current.api.getSelectedNodes();
      const selectedRows = selectedNodes.map(node => node.data.customer_id);
      setSelectedRows(selectedRows);
      console.log(selectedRows);
    }
  };

  const update3 = id => {
    localStorage.setItem("leadId", id);
    navigate("/payment")

  }



useEffect(() => {
  axios.get(`${window.baseUrl}salesactivity/getSalesactivityRecords`, {
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
})
    .then((res) => {
        setRowData2(res.data);
    })
},[])


  const CustomButtonComponent3 = (params) => {
    return <div onClick={() => update3(params.data.id)} style={{ cursor: "pointer" }}>
      <FaEdit />
    </div>
  };

  const gridRef = useRef();
  const rowHeight = 30;
  const [rowData2, setRowData2] = useState([]);



const [columnDefs2, setColumnDefs2] = useState([{field:'id',headerName:"ID",hide:true},
{field:'prospectId',headerName:"prospect Id"},
{field:'transactionId',headerName:"Transaction #",filter:true},
{field:'paymentMode',headerName:"paymentmode"},
{field:'orderValue',headerName:"order value"},
{field:'program',headerName:"program"},
{field: 'ACTION', cellRenderer: CustomButtonComponent3, pinned: 'right', maxWidth: 58 }]);

 


  const defaultColDef = useMemo(() => {
    return {
      flex: 1,
      minWidth: 150,
      editable: false,
      resizable: true,
    };
  }, []);


  return (
    <div className='container-fluid'>

      <h3>Leads</h3>
      <div className='row'>
          <div className="ag-theme-alpine" style={{ height: 475 }}>
          <AgGridReact
          ref={gridRef}
          rowData={rowData2} 
          columnDefs={columnDefs2}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={15}
          rowHeight={rowHeight}
          // rowSelection="multiple"
          //    singleClickEdit={true}
          suppressHorizontalScroll={true}
          onSelectionChanged={onSelectionChanged}
        />
      
            
          </div>
      </div>
    </div>
  );
};



export default DataTable;