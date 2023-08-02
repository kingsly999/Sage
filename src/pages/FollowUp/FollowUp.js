// import React, { useState, useRef, useMemo,useEffect,useCallback, Component} from 'react';
// import { AgGridReact } from 'ag-grid-react';
// import 'ag-grid-community/styles/ag-grid.css';
// import 'ag-grid-community/styles/ag-theme-alpine.css';
// import SageNMenu from '../../Component/sageNMenu/sageMenu';
// import DateTimePicker from 'react-datetime-picker';
// import Typography from '@mui/material/Typography';
// import Stack from '@mui/material/Stack';
// import Switch from '@mui/material/Switch';
// import { styled } from '@mui/material/styles';
// import axios from 'axios';
// import EditIcon from "@mui/icons-material/Edit";
// import { utcToZonedTime } from 'date-fns-tz';
// import { toast } from 'react-toastify';

// export default function Followup(){
//     const AntSwitch = styled(Switch)(({ theme }) => ({
//         width: 40,
//         height: 16,
//         padding: 0,
//         display: 'flex',
//         '&:active': {
//           '& .MuiSwitch-thumb': {
//             width: 15,
//           },
//           '& .MuiSwitch-switchBase.Mui-checked': {
//             transform: 'translateX(9px)',
//           },
//         },
//         '& .MuiSwitch-switchBase': {
//           padding: 2,
//           '&.Mui-checked': {
//             transform: 'translateX(23px)',
//             color: '#fff',
//             '& + .MuiSwitch-track': {
//               opacity: 1,
//               backgroundColor: theme.palette.mode === 'dark' ? '#177ddc' : '#1890ff',
//             },
//           },
//         },
//         '& .MuiSwitch-thumb': {
//           boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
//           width: 12,
//           height: 12,
//           borderRadius: 6,
//           transition: theme.transitions.create(['width'], {
//             duration: 200,
//           }),
//         },
//         '& .MuiSwitch-track': {
//           borderRadius: 16 / 2,
//           opacity: 1,
//           backgroundColor:
//             theme.palette.mode === 'dark' ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.25)',
//           boxSizing: 'border-box',
//         },
//       }));

//       const sleep = ms => new Promise(
//         resolve => setTimeout(resolve, ms)
//       );

//     const gridRef = useRef();
//     const defaultColDef = useMemo(() => {
//         return {
//           flex: 1,
//           minWidth: 100,
//           editable: true,
//           resizable:true,
          
//         };
//       }, []);

//       useEffect(()=> {
//         fetch(`${window.baseUrl}followUp/getToDoTasks`,{
//           headers: {
//             'Authorization': `Bearer ${localStorage.getItem("token")}`
//           }
//         })
//         .then(res => res.json())
//         .then(records => {
//           setRowData(records);
//       });
//       },[]);

// const [rowData,setRowData] = useState([]);
// const [columnDefs,setColumnDefs] =  useState([
//     {headerName: "Content", field: "content"},
//     {headerName: "Remind On", field: "reminderDateTime"}
// //     {field : 'id',headerName: "Actions",cellStyle: {'text-align':'center'}, editable :false,cellRendererFramework : (params) =>
// // <div><EditIcon /></div>
// // }
    
// ]);
// const [date,setDate] = useState(new Date());
// const[taskId,setTaskId] = useState(null);
// const[content,setContent] = useState('');
// const[remainder,setRemainder] = useState(false);
// const handleSubmit = async()=>{
//   const id = toast.loading("Please wait...",{
//   })
//     const nyDate = utcToZonedTime(date, 'Asia/Kolkata');

    
//     let data = {
//       "taskId" : taskId ,
//         "reminderDateTime" : {
//             "dateTime" : nyDate.toISOString(),
//             "timeZone" : "Asia/Kolkata"
//         },
//         "importance" : "high",
//         "body" : {
//             "content" : content
//         },
//         "isRemainderOn" : true
//     }

//     const config ={ 
//         headers: {
//             'Authorization': `Bearer ${localStorage.getItem("token")}`
//           }
//     }
//     try{
//       if((nyDate - new Date()) <= 3600000){
//         toast.update(id, { render: "Please select the time with atleast 1 hour interval to current time", type: "alert", isLoading: false, autoClose:true,closeButton:true});
        
//       }
//       else 
//       { 
        
//     await axios.post(`${window.baseUrl}followUp/registerFollowUp`,data,config)
//     .then(() =>{
//       toast.update(id, { render: "Reminder set Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
//       sleep(5000);
//         window.location.reload(false);
//     })
//   }
// }
// catch(e){
//   toast.update(id, { render: "Error while setting reminder", type: "error", isLoading: false, autoClose:true,closeButton:true});
// }

// }

// return(

//   <div>
//     <SageNMenu/>
//       <div className='row mt-3 '>
//         {/* <div className='col-md-1'></div> */}
//         <div><h4>FollowUp</h4></div>
//       </div>
//       <div className='row mt-3 px-3'>
        
//         <div className='col-md-4'>
//           <div className='input-group'>
//            <span className=" input-group-text">Content</span>
//            <input class="  form-control" value={content} onChange = {e => {setContent(e.target.value)}} ></input></div>
//         </div>

//         <div className="col-md-5">  
//           <div className='row'>
//             <div className='col-md-3' style={{paddingRight : 0 +"px"}}>
//               <span className=" input-group-text">FollowUp Date</span>
//             </div>
//             <div className='col-md-6' style={{paddingLeft : 0 +"px",marginTop : 3+"px"}}>
//             <DateTimePicker value={date} onChange = {e =>{setDate(e)}} minDate={new Date()} />
//             </div>
//           </div>
//       </div>

//       <div className='row mt-4'>
//        <div className=' ms-auto'>
//         <button type="button" class="btn btn-primary" onClick={handleSubmit}>Submit</button>
//        </div>
//       </div>
//       </div>
//         <div className="ag-theme-alpine"  style={{ height: 300}}>
//         <AgGridReact
        
// 					columnDefs={columnDefs}
// 					rowData={rowData} 
//                     pagination= {true}
//                     defaultColDef= {defaultColDef}
//                     />	
//         </div>
//     </div>
//         // <div>
//         //     <SageNMenu/>
//         //     <h3>FollowUp</h3>
//         //     <div>
//         //         <div>
//         //         <div>
//         //             <label>Content</label>
//         //         <input type={"text"} value={content} onChange = {e => {setContent(e.target.value)}}></input>
//         //         </div>
//         //         <div>
//         //             <label>FollowUp Date</label>
//         //         <DateTimePicker value={date} onChange = {e =>{setDate(e)}} minDate={new Date()} />
//         //         </div>
//         //         <div className="row">
//         //             <div className="col-md-2"><span className="col-md">Remainder</span></div>
//         //             <div class="col  form-check form-switch">
//         //                     <input class="form-check-input" type="checkbox" name="Travel" checked={remainder} onChange={(e) => {{setRemainder(e.target.checked)}}}/>
//         //                     </div>
//         //                     </div>
//         // </div>
//         //         <div >
//         //             <button className='btn btn-primary btn-sm' onClick={handleSubmit}>Submit</button>
//         //         </div>
//         // <div className="ag-theme-alpine"  style={{ height: 300}}>
//         // <AgGridReact
        
// 				// 	columnDefs={columnDefs}
// 				// 	rowData={rowData} 
//         //             pagination= {true}
//         //             defaultColDef= {defaultColDef}
//         //             />	
//         // </div>
//         // </div>
//         // </div>
//     )
// }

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
    const AntSwitch = styled(Switch)(({ theme }) => ({
        width: 40,
        height: 16,
        padding: 0,
        display: 'flex',
        '&:active': {
          '& .MuiSwitch-thumb': {
            width: 15,
          },
          '& .MuiSwitch-switchBase.Mui-checked': {
            transform: 'translateX(9px)',
          },
        },
        '& .MuiSwitch-switchBase': {
          padding: 2,
          '&.Mui-checked': {
            transform: 'translateX(23px)',
            color: '#fff',
            '& + .MuiSwitch-track': {
              opacity: 1,
              backgroundColor: theme.palette.mode === 'dark' ? '#177ddc' : '#1890ff',
            },
          },
        },
        '& .MuiSwitch-thumb': {
          boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
          width: 12,
          height: 12,
          borderRadius: 6,
          transition: theme.transitions.create(['width'], {
            duration: 200,
          }),
        },
        '& .MuiSwitch-track': {
          borderRadius: 16 / 2,
          opacity: 1,
          backgroundColor:
            theme.palette.mode === 'dark' ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.25)',
          boxSizing: 'border-box',
        },
      }));

      const sleep = ms => new Promise(
        resolve => setTimeout(resolve, ms)
      );

    const gridRef = useRef();
    const defaultColDef = useMemo(() => {
        return {
          flex: 1,
          minWidth: 100,
          editable: true,
          resizable:true,
          
        };
      }, []);

      useEffect(()=> {
        fetch(`${window.baseUrl}followUp/getToDoTasks`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then(res => res.json())
        .then(records => {
          setRowData(records);
      });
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
  const { data } = params;
  const jsonData = {
    taskId: data.taskId,
    status: 'completed'
  };

  axios.post(`${window.baseUrl}followUp/registerFollowUp`, jsonData, requestOptions)
    .then(response => {
      console.log('Response:', response.data);
      toast.success('Remainder Removed:Sucessfull!'); 
      window.location.reload();
    })
    .catch(error => {
      console.error('Error:', error);
    });
};



function ActionCellRenderer() {
        return (
          <div>
            <DeleteOutline onClick={onRowClicked}/>
          </div>
        );
      }

const [rowData,setRowData] = useState([]);
const [columnDefs,setColumnDefs] =  useState([
    {headerName: "Content", field: "content"},
    {headerName: "Remind On", field: "reminderDateTime"},
    {headerName: "Action",field:"action",cellRendererFramework: ActionCellRenderer}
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
      sleep(5000);
        window.location.reload(false);
    })
  }
}
catch(e){
  toast.update(id, { render: "Error while setting reminder", type: "error", isLoading: false, autoClose:true,closeButton:true});
}

}



return(

  <div>
    <SageNMenu/>
      <div className='row mt-3 '>
        {/* <div className='col-md-1'></div> */}
        <div><h4>FollowUp</h4></div>
      </div>
      <div className='row mt-3 px-3'>
        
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
                  onRowClicked={onRowClicked}
                    />	
        </div>
    </div>
    )
}

