import React, { useState, useRef, useMemo,useEffect,useCallback, Component} from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import SageNMenu from '../../Component/sageNMenu/sageMenu';
import DateTimePicker from 'react-datetime-picker';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import { styled } from '@mui/material/styles';
import axios from 'axios';
import EditIcon from "@mui/icons-material/Edit";
import { utcToZonedTime } from 'date-fns-tz';
import { toast } from 'react-toastify';
import { DeleteOutline } from '@material-ui/icons';
import 'react-toastify/dist/ReactToastify.css';


export default function Followup(){
    

    const gridRef = useRef();
    const defaultColDef = useMemo(() => {
        return {
          flex: 1,
          minWidth: 100,
          editable: true,
          resizable:true,
          
        };
      }, []);


      function getToDOTasks(){
        fetch(`${window.baseUrl}followUp/getToDoTasks`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then(res => res.json())
        .then(records => {
          setRowData(records);
      });
      }

      useEffect(()=> {
        getToDOTasks();
      },[]);

// const deletedata =()=>{
//  {onRowClicked}
// }

const token = localStorage.getItem("token");

const requestOptions ={
  headers : {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }
}

const onRowClicked = (params) => {
  const id = toast.loading("Please wait...",{
  })
  // const { data } = params;
  const jsonData = {
    taskId: params,
    status: 'completed'
  };

  axios.post(`${window.baseUrl}followUp/registerFollowUp`, jsonData, requestOptions)
    .then(response => {
      console.log('Response:', response.data);
      toast.update(id, { render: "Reminder removed Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
      getToDOTasks();
    }) 
    .catch(error => {
      console.error('Error:', error);
    });
};



function ActionCellRenderer(params) {
        return (
          <div>
            <DeleteOutline onClick={() => onRowClicked(params.data.taskId)} style={{cursor:"pointer"}}/>
          </div>
        );
      }

const [rowData,setRowData] = useState([]);
const [columnDefs,setColumnDefs] =  useState([
    {headerName: "Content", field: "content"},
    {headerName: "Remind On", field: "reminderDateTime"},
    {headerName: "Action",field:"action",cellRenderer: ActionCellRenderer}
  ]);
const [date,setDate] = useState(new Date());
const[taskId,setTaskId] = useState(null);
const[content,setContent] = useState('');
const[remainder,setRemainder] = useState(false);


const handleSubmit = async()=>{
  const id = toast.loading("Please wait...",{
  })
    const nyDate = utcToZonedTime(date, 'Asia/Kolkata');

    
    let data = {
      "taskId" : taskId ,
        "reminderDateTime" : {
            "dateTime" : nyDate.toISOString(),
            "timeZone" : "Asia/Kolkata"
        },
        "importance" : "high",
        "body" : {
            "content" : content
        },
        "isRemainderOn" : true
    }

    const config ={ 
        headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
    }
    try{
      if((nyDate - new Date()) <= 3600000){
        toast.update(id, { render: "Please select the time with atleast 1 hour interval to current time", type: "alert", isLoading: false, autoClose:true,closeButton:true});
      }
      else 
      { 
        
    await axios.post(`${window.baseUrl}followUp/registerFollowUp`,data,config)
    .then(() =>{
      toast.update(id, { render: "Reminder set Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
      getToDOTasks();
      setContent("");
      setDate(new Date());
      
    })
  }
}
catch(e){
  toast.update(id, { render: "Error while setting reminder", type: "error", isLoading: false, autoClose:true,closeButton:true});
}

}



return(

  <div>
    {/* <SageNMenu/> */}
      <div className='row mt-3' style={{margin:0}}>
        {/* <div className='col-md-1'></div> */}
        <div><h4>FollowUp</h4></div>
      </div>
      <div className='row mt-3 px-3' style={{margin:0}}>
        
        <div className='col-md-4'>
          <div className='input-group'>
           <span className=" input-group-text">Content</span>
           <input class="  form-control" value={content} onChange = {e => {setContent(e.target.value)}} ></input></div>
        </div>

        <div className="col-md-5">  
          <div className='row'>
            <div className='col-md-3' style={{paddingRight : 0 +"px"}}>
              <span className=" input-group-text">FollowUp Date</span>
            </div>
            <div className='col-md-6' style={{paddingLeft : 0 +"px",marginTop : 3+"px"}}>
            <DateTimePicker value={date} onChange = {e =>{setDate(e)}} minDate={new Date()} />
            </div>
          </div>
      </div>

      <div className='row mt-4'>
       <div className=' ms-auto'>
        <button type="button" class="btn btn-primary" onClick={handleSubmit}>Submit</button>
       </div>
      </div>
      </div>
        <div className="ag-theme-alpine"  style={{ height: 300}}>
        <AgGridReact
                 	columnDefs={columnDefs}
				         	rowData={rowData} 
                  pagination= {true}
                  defaultColDef= {defaultColDef}
                  // onRowClicked={onRowClicked}
                    />	
        </div>
    </div>
    )
}

