import React, { useState, useRef, useMemo,useEffect,useCallback} from 'react';
import { AgGridReact } from 'ag-grid-react'; 
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css'; 
import axios from 'axios';
import SageNMenu from '../../Component/sageNMenu/sageMenu'; 
import Card from 'react-bootstrap/Card';
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { CardGroup, Row } from 'react-bootstrap';
import {Button,ButtonGroup} from 'react-bootstrap';
import {ToggleButton} from 'react-bootstrap';
import Badge from 'react-bootstrap/Badge';
import "./SalesTarget.css";
import archer from "./Archer.png";


const Aggrid = () => {

  // useEffect(() => {
  //   axios
  //     .get(`${window.baseUrl}utility/get/FOREX`,{
  //       headers: {
  //         'Authorization': `Bearer ${localStorage.getItem("token")}`
  //       }
  //     })
  //     .then((res) => {
  //       if(cur.length == 0){
  //       res.data.map((a) => {
  //         cur.push(a.value);
  //       })
  //     }
        
        
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, []);
  
  
 const gridRef = useRef(); 
 const [rowData, setRowData] = useState(); 
 const[cur,setCur] = useState([]);
const formatNumber = (number) => {
  return isNaN(number.value)?Number(number.value):number.value;
};



 const [columnDefs, setColumnDefs] = useState([
   {field: 'id',hide:true},
   {field:'salesSpocName',filter:true,pinned:'left',editable:false},
   {field:'tgtyr',filter:true,headerName:'Year',pinned:'left',editable:false},
   {field:'fullYear',filter:true,headerName:'Yearly Target',pinned:'left',editable:true},
   {field: 'tgtApr', filter: true,headerName:'Apr',cellClass: 'number-cell',valueFormatter:formatNumber, editable:false},
   {field: 'tgtMay', filter: true,headerName:'May',cellClass: 'number-cell', editable:false},
   {field: 'tgtJun', filter: true,headerName:'Jun', editable:false},
   {field: 'tgtJul', filter: true,headerName:'Jul', editable:false},
   {field: 'tgtAug', filter: true,headerName:'Aug', editable:false},
   {field: 'tgtSep', filter: true,headerName:'Sep', editable:false},
   {field: 'tgtOct', filter: true,headerName:'Oct', editable:false},
   {field: 'tgtNov', filter: true,headerName:'Nov', editable:false},
   {field: 'tgtDec', filter: true,headerName:'Dec', editable:false},
   {field: 'tgtJan', filter: true,headerName:'Jan', editable:false},
   {field: 'tgtFeb', filter: true,headerName:'Feb', editable:false},
   {field: 'tgtMar', filter: true,headerName:'Mar', editable:false},

 ]);

 const defaultColDef = useMemo(() => {
  return {
    flex: 1,
    minWidth: 100,
    editable: false,
    resizable:true,
    
  };
}, []);
const getRowId = useMemo(() => {
  return (params) => params.data.id;
}, []);

 const colDefsMedalsExcluded = [
  {field:'salesSpocName',filter:true,pinned:'left',editable:false},
  {field:'tgtyr',filter:true,headerName:'Year',pinned:'left',editable:false},
  {field:'h1',filter:true,headerName:"HalfTarget1",editable:true},
  {field: 'tgtApr', filter: true,headerName:'Apr', editable:false},
  {field: 'tgtMay', filter: true,headerName:'May', editable:false},
  {field: 'tgtJun', filter: true,headerName:'Jun', editable:false},
  {field: 'tgtJul', filter: true,headerName:'Jul', editable:false},
  {field: 'tgtAug', filter: true,headerName:'Aug', editable:false},
  {field: 'tgtSep', filter: true,headerName:'Sep', editable:false},
 ]

 const satg1 = [
  {field:'salesSpocName',filter:true,pinned:'left',editable:false},
  {field:'tgtyr',filter:true,headerName:'Year',pinned:'left',editable:false},
  {field:'h2',filter:true,headerName:"HalfTarget2",editable : true},
  {field: 'tgtOct', filter: true,headerName:'Oct'},
   {field: 'tgtNov', filter: true,headerName:'Nov'},
   {field: 'tgtDec', filter: true,headerName:'Dec'},
   {field: 'tgtJan', filter: true,headerName:'Jan'},
   {field: 'tgtFeb', filter: true,headerName:'Feb'},
   {field: 'tgtMar', filter:true,headerName:'Mar'},

 ]

 const satg2 = [
  {field:'salesSpocName',filter:true,pinned:'left',editable:false},
   {field:'tgtyr',filter:true,headerName:'Year',pinned:'left',editable:false},
   {field:'q1',filter:true,headerName:"QuarterlyTarget 1",editable : true},
   {field: 'tgtApr', filter: true,headerName:'Apr'},
  {field: 'tgtMay', filter: true,headerName:'May'},
  {field: 'tgtJun', filter: true,headerName:'Jun'},
 ]

 const satg3 =[
  {field:'salesSpocName',filter:true,pinned:'left',editable:false},
   {field:'tgtyr',filter:true,headerName:'Year',pinned:'left',editable:false},
   {field:'q2',filter:true,headerName:"QuarterlyTarget 2",editable : true},
{field: 'tgtJul', filter: true,headerName:'Jul'},
   {field: 'tgtAug', filter: true,headerName:'Aug'},
   {field: 'tgtSep', filter: true,headerName:'Sep'},
 ]
 
 const satg4 =[
  {field:'salesSpocName',filter:true,pinned:'left',editable:false},
   {field:'tgtyr',filter:true,headerName:'Year',pinned:'left',editable:false},
   {field:'q3',filter:true,headerName:"QuarterlyTarget 3",editable : true},
   {field: 'tgtOct', filter: true,headerName:'Oct'},
   {field: 'tgtNov', filter: true,headerName:'Nov'},
   {field: 'tgtDec', filter: true,headerName:'Dec'},
 ]

 const satg5 =[
  {field:'salesSpocName',filter:true,pinned:'left',editable:false},
  {field:'tgtyr',filter:true,headerName:'Year',pinned:'left',editable:false},
  {field:'q4',filter:true,headerName:"QuarterlyTarget 4",editable : true},
  {field: 'tgtJan', filter: true,headerName:'Jan'},
   {field: 'tgtFeb', filter: true,headerName:'Feb'},
   {field: 'tgtMar', filter:true,headerName:'Mar'},
 ]

 const satg =[
  {field:'salesSpocName',filter:true,pinned:'left',editable:false},
   {field:'tgtyr',filter:true,headerName:'Year',pinned:'left',editable:false},
   {field:'fullYear',filter:true,headerName:'Yearly Target',pinned:'left',editable : true},
   {field: 'tgtApr', filter: true,headerName:'Apr'},
   {field: 'tgtMay', filter: true,headerName:'May'},
   {field: 'tgtJun', filter: true,headerName:'Jun'},
   {field: 'tgtJul', filter: true,headerName:'Jul'},
   {field: 'tgtAug', filter: true,headerName:'Aug'},
   {field: 'tgtSep', filter: true,headerName:'Sep'},
   {field: 'tgtOct', filter: true,headerName:'Oct'},
   {field: 'tgtNov', filter: true,headerName:'Nov'},
   {field: 'tgtDec', filter: true,headerName:'Dec'},
   {field: 'tgtJan', filter: true,headerName:'Jan'},
   {field: 'tgtFeb', filter: true,headerName:'Feb'},
   {field: 'tgtMar', filter:true,headerName:'Mar'},

 ]
 

 
 
 useEffect(() => {
   fetch(`${window.baseUrl}salesTarget/getTargetsByManager`,{
    headers: {
      'Authorization': `Bearer ${localStorage.getItem("token")}`
    }
  })
   .then(result => result.json())
   .then(rowData => setRowData(rowData))
 }, []);


const Year = useCallback(() => {
  gridRef.current.api.setColumnDefs(satg);
}, []);

const half1 = useCallback(() => {
  gridRef.current.api.setColumnDefs(colDefsMedalsExcluded);
}, []);
 
const half2 = useCallback(() => {
  gridRef.current.api.setColumnDefs(satg1);
}, []);
 
const Qua1 = useCallback(() => {
  gridRef.current.api.setColumnDefs(satg2);
}, []);
 

const Qua2 = useCallback(() => {
  gridRef.current.api.setColumnDefs(satg3);
}, []);
 
const Qua3 = useCallback(() => {
  gridRef.current.api.setColumnDefs(satg4);
}, []);
 
const Qua4 = useCallback(() => {
  
  gridRef.current.api.setColumnDefs(satg5);
}, []);



const onRowValueChanged = useCallback( async(event) => {
  const id = toast.loading("Please wait...",{
  })
  var data = event.data;
  let targetData = JSON.stringify({
    targets :[{
        id     : data.id,
        tgtyr  : data.tgtyr,
        fullYear : data.fullYear,
        h1   :data.h1,
        h2   :data.h2,
        q1   :data.q1,
        q2   :data.q2,
        q3   :data.q3,
        q4   :data.q4,
        salesSpocId : data.salesSpocId,
        salesSpocName : data.salesSpocName,
        tgtJan : data.tgtJan,
        tgtFeb : data.tgtFeb,
        tgtMar : data.tgtMar,
        tgtApr : data.tgtApr,
        tgtMay : data.tgtMay,
        tgtJun : data.tgtJun,
        tgtJul : data.tgtJul,
        tgtAug : data.tgtAug,
        tgtSep : data.tgtSep,
        tgtOct : data.tgtOct,
        tgtNov : data.tgtNov,
        tgtDec : data.tgtDec
    }]
  })
  
  let formdata = new FormData();
  formdata.append("jsonData",targetData);
  
  
  const config = {
    headers : {
      'Content-Type' : 'multipart/form-data','Authorization': `Bearer ${localStorage.getItem("token")}`
    }
  }

try{

  let res =  await axios.post(`${window.baseUrl}salesTarget/setSalesTargets`,formdata,config);
            if (res.status === 200) {
              toast.update(id, { render: "Updated Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});  
              
            } else {
              toast.update(id, { render: "Some Error Occured !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
            }
          }catch(err){
            toast.update(id, { render: "Some Error Occured !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
          }
         
}, []);

const onCellValueChanged = useCallback((event) => {
  console.log(
    'onCellValueChanged: ' + event.colDef.field + ' = ' + event.newValue
    
     
  );
}, []);

const[saltar,setSaltar] = useState([]);
let tar = {};
function dict(key,value){
   tar[key]=value;
  
}


let updatedata= async ()=>{
  const id = toast.loading("Please wait...",{
  })
  // setSaltar([]);
    saltar.push(tar);
    console.log(saltar);
   
  
let updateRows = [];
let filledMonths= tar;

   gridRef.current.api.forEachNode(function(rowNode, index) {
    
    rowNode.data.tgtOct= filledMonths['oct'] == undefined ? rowNode.data.tgtOct :filledMonths['oct'];
    rowNode.data.tgtNov= filledMonths['nov'] == undefined ? rowNode.data.tgtNov :filledMonths['nov'];
    rowNode.data.tgtDec= filledMonths['dec'] == undefined ? rowNode.data.tgtDec :filledMonths['dec'];
    rowNode.data.tgtJan= filledMonths['jan'] == undefined ? rowNode.data.tgtJan :filledMonths['jan'];
    rowNode.data.tgtFeb= filledMonths['feb'] == undefined ? rowNode.data.tgtFeb :filledMonths['feb'];
    rowNode.data.tgtMar= filledMonths['mar'] == undefined ? rowNode.data.tgtMar :filledMonths['mar'];
    rowNode.data.tgtApr= filledMonths['apr'] == undefined ? rowNode.data.tgtApr :filledMonths['apr'];
    rowNode.data.tgtMay= filledMonths['may'] == undefined ? rowNode.data.tgtMay :filledMonths['may'];
    rowNode.data.tgtJun= filledMonths['jun'] == undefined ? rowNode.data.tgtJun :filledMonths['jun'];
    rowNode.data.tgtJul= filledMonths['jul'] == undefined ? rowNode.data.tgtJul :filledMonths['jul'];
    rowNode.data.tgtAug= filledMonths['aug'] == undefined ? rowNode.data.tgtAug :filledMonths['aug'];
    rowNode.data.tgtSep= filledMonths['sep'] == undefined ? rowNode.data.tgtSep :filledMonths['sep'];
    
    updateRows.push(rowNode.data);
});

let jsonObjTgt ={};
jsonObjTgt.targets=updateRows;
let form = new FormData();
form.append("jsonData",JSON.stringify(jsonObjTgt));
const config ={
  headers : {
    'Content-Type' : 'multipart/form-data','Authorization': `Bearer ${localStorage.getItem("token")}`
  }
}
try{
let res = await axios.post(`${window.baseUrl}salesTarget/setSalesTargets`  ,form,config);
if(res.status === 200){
  toast.update(id, { render: "Sales Target Updated", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
  window.location.reload(false);
}
else{
  toast.update(id, { render: "Error !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
} 
}catch(err){
  toast.update(id, { render: "Error !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
}
   }

   const [radioValue, setRadioValue] = useState('');
    const [halfradiovalue,sethalfradiovalue]=useState('');

    const radios = [
        { name: 'Q1', value: 'Q1' },
        { name: 'Q2', value: 'Q2' },
        { name: 'Q3', value: 'Q3' },
        { name: 'Q4', value: 'Q4' }
      ];

      const  halfradio=[
        { name: 'H1', value: 'H1' },
        { name: 'H2', value: 'H2' },
      ];

      const sethalfradio=(e)=>{
        sethalfradiovalue(e.target.value);
        // if()
setRadioValue('');
      }
      const setradio=(e)=>{
        setRadioValue(e.currentTarget.value);
sethalfradiovalue('');
      }



 return (
  <div>
{/* <SageNMenu/> */}
<h3>SalesTarget</h3> 
  <div className='row'>


     <div className='col-12 col-md-7'>
{/* <br></br> */}

<Row >
    <CardGroup>
    <Card className='text-center cardcontent0'  >
      <Card.Body>
      </Card.Body>
    </Card>
    <Card className='text-center' id='cardcontent1'  >
      <Card.Body>
        <Card.Title id='title1'><h4>Yearly</h4></Card.Title>
        <Button variant="light" size='sm' onClick={Year} style={{color:"#227f6e",width : 100+"%"}}>Full Year</Button>
      </Card.Body>
    </Card>
    <Card className='text-center' id='cardcontent2'  >
      <Card.Body>
        <Card.Title id='title2'><h5>Half-Yearly</h5></Card.Title>
        <ButtonGroup style={{margin:'-10px',width : 100+"%"}}>
        {halfradio.map((halfradio, idx) => (
          <ToggleButton
            key={idx}
            onClick={idx==0 ? half1 : half2}
            id={`halfradio-${idx}`}
            type="radio"
            variant='light'
            name="halfradio"
            value={halfradio.value}
            checked={halfradiovalue === halfradio.value}
            onChange={(e) => sethalfradio(e)}
            style={{color:'#9b81fa'}}
          >
            {halfradio.name}
          </ToggleButton>
        ))}
      </ButtonGroup>
      </Card.Body>
    </Card>
    <Card className='text-center' id='cardcontent3'  >
      <Card.Body>
        <Card.Title id='title3'><h4>Quarterly</h4></Card.Title>
        <ButtonGroup style={{margin:'-10px',width:100+"%"}}>
        {radios.map((radio, idx) => (
          <ToggleButton
          size='sm'
            key={idx}
            id={`radio-${idx}`}
            type="radio"
            variant='light'
            name="radio"
            value={radio.value}
            checked={radioValue === radio.value}
            onClick = {idx === 0 ? Qua1 : (idx===1 ? Qua2 : (idx===2 ? Qua3: Qua4))}
            //  onClick={(e) =>setradio(e)}
            onChange={(e)=> setradio(e)}
            style={{color:'#b088b9'}}
          >
            {radio.name}
          </ToggleButton>
        ))}
      </ButtonGroup>
      </Card.Body>
    </Card>
    </CardGroup>

</Row>
      </div>
      {/* <div className='col-12 col-md-5'>
      <div className='col-12 col-md-9 boxshdow' >
    <div className='row  mt-1 px-2'>
      <div className='col-6 col-md-2 thTxtLeft'>Apr</div>
        <div className='col-6 col-md-2'><input className='inptTxtWdth'   id="trainer-name"  required  onChange={(e) =>{dict('apr', e.target.value)}}></input></div>
        <div className='col-6 col-md-2 thTxtLeft'  >May</div>
        <div className='col-6 col-md-2'><input className='inptTxtWdth'   required onChange={(e) =>dict('may',e.target.value)}></input>
           </div>
        <div className='col-6 col-md-2 thTxtLeft' >Jun</div>
        <div className='col-6 col-md-2'><input  className='inptTxtWdth'   id="phn" required onChange={(e) =>dict('jun',e.target.value)}></input></div>
    </div>
    <div className='row mt-1 px-2'>
        <div className='col-6 col-md-2 thTxtLeft'>Jul</div>
        <div className='col-6 col-md-2'><input className='inptTxtWdth'    id="brand" required onChange={(e) =>dict('jul',e.target.value)}></input> </div>
        <div className='col-6 col-md-2 thTxtLeft'>Aug</div>
        <div className='col-6 col-md-2'><input className='inptTxtWdth'    id="trtechnology" required onChange={(e) =>dict('aug',e.target.value)} ></input></div>
        <div className='col-6 col-md-2 thTxtLeft'>Sep</div>
        <div className='col-6 col-md-2'><input className='inptTxtWdth'    id="email"  required onChange={(e) =>dict('sep',e.target.value)} ></input></div>
    </div>
    <div className='row mt-1 px-2'>
        <div className='col-6 col-md-2 thTxtLeft'>Oct</div>
        <div className='col-6 col-md-2'><input className='inptTxtWdth'   name="experience" id="experience" required onChange={(e) =>dict('oct',e.target.value)} ></input> </div>
        <div className='col-6 col-md-2 thTxtLeft'>Nov</div>
        <div className='col-6 col-md-2'><input className='inptTxtWdth'     id="passport_no" required onChange={(e) =>dict('nov',e.target.value)}></input></div>
        <div className='col-6 col-md-2 thTxtLeft'>Dec</div>
        <div className='col-6 col-md-2'><input className='inptTxtWdth'   id="passportval" required onChange={(e) =>dict('dec',e.target.value)} ></input></div>
    </div>
    <div className='row mt-1 px-2'>
        <div className='col-6 col-md-2 thTxtLeft'>Jan</div>
        <div className='col-6 col-md-2'><input className='inptTxtWdth'  id="location" required onChange={(e) =>dict('jan',e.target.value)}></input> </div>
        <div className='col-6 col-md-2 thTxtLeft'>Feb</div>
        <div className='col-6 col-md-2'><input className='inptTxtWdth'   id="costing_india" required onChange={(e) =>dict('feb',e.target.value)}></input></div>
        <div className='col-6 col-md-2 thTxtLeft'>Mar</div>
        <div className='col-6 col-md-2'><input className='inptTxtWdth'    id="costing" required onChange={(e) =>dict('mar',e.target.value)}></input></div>
    </div><br/>
        <button className='but' onClick={updatedata}> Apply</button>
        <div class="check">

  <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault"></input>

  <label class="form-check-label" for="flexCheckDefault">

    Share Target

  </label>

</div>
        <br></br>
        <br></br>
    </div>  
    </div> */}
 </div>
   <div>
    
     <div className="ag-theme-alpine" style={{ height: 400}}>
       <AgGridReact
           ref={gridRef}
           rowData={rowData}
           columnDefs={columnDefs}
           defaultColDef={defaultColDef}
           columnHoverHighlight={true}
           singleClickEdit={true}
           onRowValueChanged={onRowValueChanged}
           editType={'fullRow'}
           rowSelection={'multiple'}
           pagination={true}
          onCellValueChanged={onCellValueChanged}
          //alwaysShowHorizontalScroll={true}
           />
     </div>
   </div>
   </div>
 );
};
export default Aggrid;