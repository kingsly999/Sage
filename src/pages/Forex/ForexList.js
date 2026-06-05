import React, { useState, useRef, useEffect, useMemo, useCallback} from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import SageNMenu from '../../Component/sageNMenu/sageMenu';
import {moment} from 'moment';
import { format } from 'date-fns';

export default function ForexList(){
 const gridRef = useRef();
 const [rowData, setRowData] = useState();
 const [columnDefs, setColumnDefs] = useState([
  {field :'datetime',filter: true,headerName :'DATE',
//   cellRenderer: (dateTime) => {
//     console.log(dateTime.data.datetime);
//     return moment(new Date(dateTime.data.datetime)).format("DD/MM/YYYY");
// }   
  },
   {field: 'rateId', filter: true,headerName :'ID',hide : true,cellStyle: {'text-align':'left'}},
   {field: 'usd', filter: true,headerName :'USD'},
   {field: 'sgd',filter: true,headerName :'SGD'},
   {field: 'eur',filter: true,headerName :'EUR'},
 ]);

   const defaultColDef = useMemo(() => {
       return {
         flex: 1,
         minWidth: 100,
         editable: true,
         resizable:true,
       };
     }, []);

 const cellClickedListener = useCallback( event => {
   console.log('cellClicked', event);
 }, []);

 useEffect(() => {
   fetch(`${window.baseUrl}rates/getAllRates`,{
    headers: {
      'Authorization': `Bearer ${localStorage.getItem("token")}`
    }
  })
   .then(result => result.json())
   .then(rowData => {setRowData(rowData)})
 }, []);

 return (
   <div>
    {/* <SageNMenu/> */}
   <h3 className='container mt-4'>Forex Rates</h3>
     <div className="ag-theme-alpine" style={{ height: 450}}>
       <AgGridReact
           ref={gridRef}
           rowData={rowData}
           columnDefs={columnDefs}
           defaultColDef={defaultColDef}
          pagination = {true}
           animateRows={true}
           paginationPageSize ={15}
           rowSelection='multiple'
           onCellClicked={cellClickedListener}
           />
     </div>
   </div>
 );
};
