import React, { useState, useEffect, useRef, useMemo,useCallback} from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import axios from 'axios';
import { GridOptions } from 'ag-grid-community';

function DataTable() {

    const[cur,setCur] = useState([]);
    const[costDes,setCostDes] = useState([]);
    const[delExp,setDelExp] = useState([]);
    let usd = 0;
    let sgd = 0;
    let eur = 0;
    
    
    useEffect(()=>{

        axios
        .get(`${window.baseUrl}rates/getRates`)
        .then((res) => {

          usd = (Math.round(res.data.usd * 1e2)/1e2);
          sgd = (Math.round(res.data.sgd * 1e2)/1e2);
          eur = (Math.round(res.data.eur * 1e2)/1e2);
        })
        .catch((error) => {
          console.log(error);
        });

        axios
      .get(`${window.baseUrl}utility/get/FOREX`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        if(cur.length == 0){
        res.data.map((a)=>{
            cur.push(a.value);
        })
    }
        
      })
      .catch((error) => {
        console.log(error);
      });
    



    
      axios
      .get(`${window.baseUrl}utility/get/COSTDESC`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        if(costDes.length == 0){
        res.data.map((b) =>{
            costDes.push(b.value);
        })
    }
        
      })
      .catch((error) => {
        console.log(error);
      });
    

      // axios
      //     .get(`${window.baseUrl}getDeliveryData/${window.Id}`,{
      //       headers: {
      //         'Authorization': `Bearer ${localStorage.getItem("token")}`
      //       }
      //     })
      //     .then((res) => {
            
      //       if(res.data != ''){
      //       setPropRowsData(res.data);
      //       }
            
      //     })
      //     .catch((error) => {
      //     console.log(error);
      //     }); 


   
      axios
      .get(`${window.baseUrl}utility/get/DLVEXPHD`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        if(delExp.length === 0){
        res.data.map((c) =>{
          delExp.push(c.value);
        })
    }
      })
      .catch((error) => {
        console.log(error);
      });
        

    },[]);

    let value1;

    const totalValue = (params) => {
        let currency_type  = params.data.currencyType;
        let cost = params.data.cost;
        let cost_des = params.data.costDesc;
        let pax = params.data.pax;
        let days = params.data.days;
        if(currency_type === "USD"){
            value1 = (cost * usd);
         }
         else if(currency_type === "SGD"){
           value1 = (cost*sgd);
         }
         else if(currency_type === "EUR"){
            value1 = (cost*eur);
         }
         else if(currency_type === "INR"){
           value1 = cost;
         }
         if(cost_des === "per pax"){
           value1 = value1 * pax;
           return (value1.toFixed(2));
         }
         else if(cost_des === "per day"){
           value1 = value1 * days;
          
           return value1.toFixed(2);
         }
         else if(cost_des === "per pax per day" ){
           value1 = value1 * pax * days;
             
           return (value1.toFixed(2));  
         }
         else if(cost_des === "per training" ){
             value1 = value1
           return (value1);
         }   
    }

   const gridRef = useRef();
   const [proprowsData, setRowsData] = useState([]);
   const [columnDefs, setColumnDefs] = useState([
   {field:'deliveryExpenseHead',filter:true,headerName:'Delivery Expense',pinned:true,cellEditor : 'agSelectCellEditor', cellEditorParams : {values : delExp}},
   {field:'cost',filter:true,headerName:'Cost'},
   {field: 'currencyType', filter: true,headerName:'Currency Type',cellEditor : 'agSelectCellEditor', cellEditorParams : {values : cur}},
   {field: 'costDesc', filter: true,headerName:'Cost Dec',cellEditor : 'agSelectCellEditor', cellEditorParams : {values : costDes}},
   {field: 'pax', filter: true,headerName:'Pax'},
   {field: 'days', filter: true,headerName:'Days'},
   { field: 'totalCost',filter: true,headerName:'Total Cost', valueGetter : totalValue, editable:false},
   {field:'Action',editable : false ,cellRendererFramework : (params) => <div><button onClick={e => {deleteTableRows(params)}}>Delete </button> </div> },
    ]);
   
   const onRemoveSelected = useCallback(() => { const selectedData = gridRef.current.api.getSelectedRows();
     const res = gridRef.current.api.applyTransaction({ remove: selectedData });}, []);

   let newCount = -1;
   const createNewRowData = () => {
     const newData = { 
      deliveryExpenseHead :'', cost:'', currencyType :'', costDesc :'', pax : '', days :'',totalCost : '' };
      setPropRowsData([...propRowsData,newData]);
        newCount++;
        return newData;
     };
     const addItems = useCallback((addIndex) => {
       const newItems = [ createNewRowData(), ];
     const res = gridRef.current.api.applyTransaction({ add: newItems,addIndex: addIndex, });}, []);
     const defaultColDef = useMemo(() => {return { flex: 1, minWidth: 100, editable: true, resizable:true,};}, []);// useEffect(() => {//   fetch(`${window.baseUrl}trainerdetails/getDeliveryData/{id}`)//   .then(result => result.json())//   .then(rowData => setRowData(rowData))// }, []);
     const[propRowsData,setPropRowsData] = useState([{'deliveryExpenseHead': "SME Cost"}]);

     function addTableRows(){
        const rowsInput={
          deliveryExpenseHead:'',
          cost:'',
          currencyType:'',
          costDesc : '',
          pax : '',
          days : '',
          inrCost : '',
          reqId : window.Id
      } 
      setPropRowsData([...propRowsData, rowsInput]) 
      console.log(propRowsData);
      
  }
    

     const deleteTableRows = (params)=>{
debugger;
      const rows = [...propRowsData];
        // console.log("Before splicing"+rowsData.length);
        rows.splice(params.node.id, 1);
        // console.log("After Splicing"+rowsData.length)
        setPropRowsData(rows);
      
      // const newList = propRowsData.filter( li => li.id === params.node.id)
      
      // setPropRowsData(newList);
 }
    
     return (
     <div>
        <div>
            <button onClick={(e) =>{addTableRows()}}>
                Add Rows
            </button>
         </div>
    <div  className="ag-theme-alpine" style={{ height: 200}}>
       
      <AgGridReact 
        ref={gridRef}
        rowData={propRowsData}
        editType={'fullRow'}
        columnDefs={columnDefs}
        singleClickEdit={true}
        defaultColDef={defaultColDef}
        rowSelection = {'multiple'}
        alwaysShowHorizontalScroll = {true}
    />
    </div>
    </div>
    );
    }
    export default DataTable;

   