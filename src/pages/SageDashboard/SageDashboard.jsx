// import "./SageDashboard.css";
// import SageMenu from "../../Component/sageNMenu/sageMenu";
// import { useEffect , useState} from "react";
// import { useNavigate } from "react-router-dom";
// import Notification from '../../images/Notification.png';
// import { VictoryBar,VictoryChart,VictoryStack,VictoryAxis,VictoryLabel} from 'victory';
// import GaugeChart from 'react-gauge-chart';
// import { ReactComponent as TargetIcon } from '../../images/target.svg';
// import { ReactComponent as RevenueIcon } from '../../images/target vs revenue.svg';
// import { ReactComponent as TechwiseIcon } from '../../images/target wise revenue.svg';
// import { ReactComponent as ClientwiseIcon } from '../../images/clientwiserevenue.svg';
// import Card from 'react-bootstrap/Card';
// import './dash.css';
// import axios from 'axios';
// import 'react-bootstrap-table-next/dist/react-bootstrap-table2.min.css';
// import { AgGridReact } from 'ag-grid-react';
// import 'ag-grid-community/dist/styles/ag-grid.css';
// import 'ag-grid-community/dist/styles/ag-theme-alpine.css';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { fontSize } from '@mui/system';
// import DashTable from './DashTable';
// import { BsCheck2All } from "react-icons/bs";
// import {VictoryPolarAxis, VictoryTheme,VictoryContainer } from 'victory';
// import { duration } from "@mui/material";



// export default function SageHome() {
//     const navigate = useNavigate();
//     useEffect( () => { 
//         if(!(localStorage.getItem("token"))){
//            navigate('/');
//           }
//         },[]);
//         if(localStorage.getItem("Id")){
//           localStorage.removeItem("Id");
//         }
//         let user_name = localStorage.getItem('user_name');
//         const user_authority = localStorage.getItem('user_authority');


//   const [quarterlyclient, setquarterlyclient] = useState([]);
//   const [quarterlytargetvalue,setquarterlytarget] = useState('');
//   const [halfyearlyvalue,sethalfyearlytarget] = useState('');
//   const [annual,setannual] = useState('');
//   const [quarterlytech,setquarterlytech] = useState([]);
//   const [halfyearlyclient,sethalfyearlyclient] = useState([]);
//   const [halfyearlytech,sethalfyearlytech] = useState([]);
//   const [annualclient,setannualclient] = useState([]);
//   const [annualtech,setannualtech] = useState([]);
//   const [notificationId,setnotificationId] = useState([]);
//   const [Reqnum,setreqnum] = useState([]);

//   useEffect(() => {
//     handleChange({ target: { value: 'annual' } });
//   }, []);
 

//   const handleChange = (event) => {
//     let value = event.target.value;
//     setList(event.target.value);
//     console.log("Parameter:",value);
//     if (value === 'q1' || value === 'q2' || value === 'q3' || value === 'q4') {
//         quarterlyclientwise(value);
//         quarterlytarget(value);
//         quarterlytechwise(value);
//         sethalfyearlytarget('');
//         setannual('');
//         sethalfyearlyclient('');
//         sethalfyearlytech('');
//         setannualclient('');
//         setannualtech('');
//       }
//     else if (value === 'h1' || value === 'h2') {
//         halfyearlytarget(value)
//         halfyearlyclientwise(value);
//         halfyearlytechwise(value);
//         setquarterlyclient('');
//         setquarterlytarget('');
//         setannual('');
//         setquarterlytech('');
//         setannualclient('');
//         setannualtech('');
//       } 
//       else if(value == 'annual'){
//         annualclientwise();
//         annualtechwise();
//         annualtarget();
//         setquarterlyclient('');
//         setquarterlytarget('');
//         sethalfyearlytarget('');
//         setquarterlytech('');
//         sethalfyearlyclient('');
//         sethalfyearlytech('');
//       }
//     else { 
//       setquarterlyclient('');
//       setquarterlytarget('');
//       sethalfyearlytarget('');
//       setannual('');
//       setquarterlytech('');
//       sethalfyearlyclient('');
//       sethalfyearlytech('');
//       setannualclient('');
//       setannualtech('');
//     }
// }


// const requestOptions ={
//   // method : "POST",
//   headers : {
//     Authorization: `Bearer ${localStorage.getItem("token")}`,
//   }
// }
// function quarterlyclientwise(value){
//   axios.post(`${window.baseUrl}dashBoard/customerRevenueByQuarter?quarter=${value}`,null,requestOptions)
//   .then(res => res.data)
//   .then(response => {
//       setquarterlyclient(response);        
//        console.log("Quarterlyclientwise:", response);
//   });
// }



// function quarterlytechwise(value){
// axios.post(`${window.baseUrl}dashBoard/technologyRevenueByQuarter?quarter=${value}`,null,requestOptions)
// .then(res => res.data)
// .then(target => {
//   setquarterlytech(target);
//  console.log("QuarterlyTechWise:", target);
// });
// }



// function quarterlytarget(value){
//   axios.post(`${window.baseUrl}dashBoard/salesTargetByQuarter?quarter=${value}`,null,requestOptions)
//   .then(res => res.data)
//   .then(target => {
//    setquarterlytarget(target);
//    console.log("QuarterlyTarget:", target);
//   });
// }


// function halfyearlytarget(value){
// axios.post(`${window.baseUrl}dashBoard/salesTargetByHalfYear?halfYear=${value}`,null,requestOptions)
// .then(res => res.data)
// .then(target => {
//  sethalfyearlytarget(target);
//  console.log("HalfyearlyTarget:", target);
// });
// }

// function  halfyearlyclientwise(value){
// axios.post(`${window.baseUrl}dashBoard/customerRevenueByHalfYear?halfYear=${value}`,null,requestOptions)
// .then(res => res.data)
// .then(target => {
//  sethalfyearlyclient(target);
//  console.log("HalfyearlyClientWise:", target);
// });
// }


// function  halfyearlytechwise(value){
// axios.post(`${window.baseUrl}dashBoard/technologyRevenueByHalfYear?halfYear=${value}`,null,requestOptions)
//  .then(res => res.data)
// .then(target => {
//  sethalfyearlytech(target);
//  console.log("HalfyearlyTechWise:", target);
// });
// }

// function annualtarget(){
// axios.post(`${window.baseUrl}dashBoard/salesTargetByYear`,null,requestOptions)
// .then(res => res.data)
// .then(target => {
// setannual(target);
// console.log("AnnualTarget:", target);
// });
// }

// function annualclientwise(){
// axios.post(`${window.baseUrl}dashBoard/customerRevenueByYear`,null,requestOptions)
// .then(res => res.data)
// .then(target => {
// setannualclient(target);
// console.log("AnnualClientWise:", target);
// });
// }


// function annualtechwise(){
// axios.post(`${window.baseUrl}dashBoard/technologyRevenueByYear`,null,requestOptions)
// .then(res => res.data)
// .then(target => {
// setannualtech(target);
// console.log("AnnualTechWise:", target);
// });
// }

// const[notifications,setnotification] = useState([]);
// useEffect(() => {
// if (typeof window !== 'undefined') {
// axios.get(`${window.baseUrl}notification/getNotifications`,{
// headers: {
//   'Authorization': `Bearer ${localStorage.getItem("token")}`
// }
// })
// .then(res => res.data)
// .then(target => {
//   setnotification(target);
//   console.log("Notification:", target);
// })
// }
// }, [localStorage.getItem("token")]);

// let percentH = 0;
// if (
//   halfyearlyvalue.length > 0 &&
//   halfyearlyvalue[0].halfYearlyTarget !== null &&
//   halfyearlyvalue[0].halfYearlyTarget !== 0
// ) {
//   percentH = (halfyearlyvalue[0].revenue / halfyearlyvalue[0].halfYearlyTarget);
// }

// let percentA = 0;
// if (annual.length > 0 && annual[0].yearlyTarget !== null && annual[0].yearlyTarget !== 0) {
//   percentA = (annual[0].revenue / annual[0].yearlyTarget) ;
// }

// let percentQ = 0;
// if (
//   quarterlytargetvalue.length > 0 &&
//   quarterlytargetvalue[0].quarterlyTarget !== null &&
//   quarterlytargetvalue[0].quarterlyTarget !== 0
// ) {
//   percentQ = (quarterlytargetvalue[0].revenue / quarterlytargetvalue[0].quarterlyTarget);
// }


//    const width = 500;
//    const height = 420;

//   const quarterlytechwisedata = quarterlytech && quarterlytech.map(item => {
//    return { x: item.technology,
//     y: quarterlytech.length > 1 ? item.revenue.toLocaleString("en-IN") : (quarterlytech.length === 1 ? item.revenue.toLocaleString("en-IN") : null) }
//   });


//   const annualTechData = annualtech && annualtech.map(item => {
//     return {
//       x: item.technology,
//       y: annualtech.length > 1 ? item.revenue.toLocaleString("en-IN") : (annualtech.length === 1 ? item.revenue.toLocaleString("en-IN") : null) }
//     });
  

//  const halftechwisedata =halfyearlytech && halfyearlytech.map(item=>{
//    return { x: item.technology,
//     y: halfyearlytech.length > 1 ? item.revenue.toLocaleString("en-IN") : (halfyearlytech.length === 1 ? item.revenue.toLocaleString("en-IN") : null) }
//   });


//   const quarterlyclientwisedata = quarterlyclient && quarterlyclient.map(item=>{
//     return { x: item.customerName,
//       y: quarterlyclient.length > 1 ? item.revenue.toLocaleString("en-IN") : (quarterlyclient.length === 1 ? item.revenue.toLocaleString("en-IN") : null) }
//   })
//   const halfyearlyclientwisedata = halfyearlyclient && halfyearlyclient.map(item=>{
//     return { x: item.customerName,
//       y:  halfyearlyclient.length > 1 ? item.revenue.toLocaleString("en-IN") : ( halfyearlyclient.length === 1 ? item.revenue.toLocaleString("en-IN") : null) }
// })

// const annualclientwisedata = annualclient && annualclient.map(item => {
//     return {
//       x: item.customerName,
//       y: annualclient.length > 1 ? item.revenue.toLocaleString("en-IN") : item.revenue.toLocaleString("en-IN")
//     };
//   });

// const CustomContainer = (props) => (
//       <svg  viewBox="0 0 480 400" {...props}/>
//     ); 
    
//     const quarterlytechwisedatareverse = quarterlytechwisedata && [...quarterlytechwisedata].reverse();   
//     const halftechwisedatareverse = halftechwisedata && [...halftechwisedata] .reverse(); 
//     const annualTechDatareverse = annualTechData && [...annualTechData].reverse();
//     const quarterlyclientwisedatareverse = quarterlyclientwisedata && [...quarterlyclientwisedata].reverse();
//     const halfyearlyclientwisedatareverse = halfyearlyclientwisedata && [...halfyearlyclientwisedata].reverse();
//     const annualclientwisedatareverse = annualclientwisedata && [...annualclientwisedata].reverse();
// const[list,setList] = useState("annual");


// function clearallnotification() {
//   axios
//       .request({
//         method: 'post',
//         url: `${window.baseUrl}notification/deleteAll`,
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       })
//       .then(response => {
//         console.log(response.data);
//        // toast.success('Notification cleared', {
//         //  autoClose: 1000, 
//        // });
//         setTimeout(() => {
//            window.location.reload();
//         }, 1000);
//       })
//       .catch(error => {
//         console.error(error);
//         toast.error('Error deleting value!');
//       });
//   }



//   function ClearReqNum(notificationId) {
//     console.log('NotificationID:', notificationId);
//   axios
//       .request({
//         method: 'post',
//         url: `${window.baseUrl}notification/delete/${notificationId}`,
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       })
//       .then(response => {
//         console.log(response.data);
//       })
//       .catch(error => {
//         console.error(error);
//         toast.error('Error deleting value!');
//       });
//   }


// function handleClearNotification(notificationId) {
//   console.log('NotificationID:', notificationId);
// axios
//     .request({
//       method: 'post',
//       url: `${window.baseUrl}notification/delete/${notificationId}`,
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem('token')}`,
//       },
//     })
//     .then(response => {
//       console.log(response.data);
//       setTimeout(() => {
//          window.location.reload();
//       }, 1000);
//     })
//     .catch(error => {
//       console.error(error);
//       toast.error('Error deleting value!');
//     });
// }



// function ReqNum(subject){
// axios
// .request({
//   method: 'post',
//   url: `${window.baseUrl}requirement/getReq/SqnNumber?sqnNumber=${subject}`,
//    headers: { 
//     Authorization: `Bearer ${localStorage.getItem('token')}`,
//   },
// })
// .then(response => {
//   console.log("REQ DATA:",response.data);
//   console.log("REQ ID:",response.data.id);
//    localStorage.setItem("Id",response.data.id);
//    navigate("/Requirement");
// })
// .catch(error => {
//   console.error(error);
//   toast.error('Error deleting value!');
// });
// }

//     return (
//         <div>
//             <SageMenu/>
//             {(user_authority.includes(5) || user_authority.includes(3)) ? 
//             <div class="container px-2 mt-1">
//             <div class="row">
//                 <div class="col-lg-5">
//                     <div class="halfyearly">
//                   My Dashboard 
//                     </div>
//                 </div>
//                 <div class="col-lg">
//                   <select class="dropdwn" onChange={handleChange} value={list}  style={{textAlign:"center"}} >
//                     <option value="h1">Half yearly H1</option>
//                     <option value="h2">Half yearly H2</option>
//                     <option value="q1">Quarterly Q1</option>
//                     <option value="q2">Quarterly Q2 </option>
//                     <option value="q3">Quarterly Q3</option> 
//                     <option value="q4">Quarterly Q4</option>
//                     <option value="annual">Annual </option>
//                     </select> 
//                 </div>
//             </div>
    
//             <div class="row mt-2 px-4">
//                 <div class="col-lg-8 mt-1 px-2">
//                  <div class="row mt-2">
//                     <div class="col-lg-4 mt-1 px-2">
//                     <Card style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)',height: "100% !important",minHeight: "155px"}}>
//                        <div class="row">
//                        <div class="col-lg-5" style={{fontWeight:"500"}}>Target</div>
//                        <div class="col-lg-4"></div>
//                        <div class="col-lg-3"><TargetIcon/></div>
//                        </div>
//                      <Card.Body>
//                           <div class="row mt-3 px-10">      
//                           {!annual.length > 0 && !quarterlytargetvalue.length > 0 && !halfyearlyvalue.length > 0 ? (
//                           <div class="row">
//                           <div class="col-lg">
//                           <b>NO DATA</b>
//                           </div>
//                           </div>
//                           ) : (
//                           <>
//                             {quarterlytargetvalue.length > 0 && quarterlytargetvalue[0].quarterlyTarget !== null ? (
//                             <div class="col-target">{"₹" + Number(quarterlytargetvalue[0].quarterlyTarget).toLocaleString('en-IN')}</div>
//                              ) : null}
//                             {halfyearlyvalue.length > 0 && halfyearlyvalue[0].halfYearlyTarget !== null ? (
//                             <div class="col-target">{"₹" + Number(halfyearlyvalue[0].halfYearlyTarget).toLocaleString('en-IN')}</div>
//                             ) : null}
//                             {annual.length > 0 && annual[0].yearlyTarget !== null ? (
//                             <div className="col-target">{"₹" + Number(annual[0].yearlyTarget).toLocaleString('en-IN')}</div>
//                             ) : null}
//                             </>
//                            )}
//                         </div>
//                     </Card.Body>
//                     </Card>
//                     </div> 
                   
//                     <div class="col-lg-8 mt-1 px-2">
//                     <div style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)',height: "100% !important",minHeight: "155px",borderRadius:'10px'}}>
//                             <div class="row">
//                             <div class="col-lg-5" style={{fontWeight:"500"}}>Target Vs Revenue</div>
//                             <div class="col-lg-5"></div>
//                             <div class="col-lg-2"><RevenueIcon/></div>
//                         </div>
//                        <div class="row">
//                         <div class="col-lg-3"></div>
//                         <div class="col-lg-6"> 
//                      {!annual.length > 0 && !quarterlytargetvalue.length > 0 && !halfyearlyvalue.length > 0 ? (
//                           <div class="row">
//                           <div class="col-lg" style={{marginTop:'25px'}}>
//                           <b>NO DATA</b>
//                           </div>
//                           </div>
//                           ) :(
//                       <>
// {quarterlytargetvalue.length > 0 && quarterlytargetvalue[0].quarterlyTarget !== null ? (
//   <div>
//     <GaugeChart
//       nrOfLevels={10}
//       colors={["red", "green", "blue", "blue"]}
//       textColor={"black"}
//       arcWidth={0.3}
//       percent={isFinite(percentQ) ? (percentQ > 1 ? 1 : percentQ) : 0}
//       formatTextValue={(value) => `${value}%`}
//     />
//     <div style={{ fontSize: "12px" }}>
//       {`${Number(quarterlytargetvalue[0].revenue).toLocaleString('en-IN')}/${Number(quarterlytargetvalue[0].quarterlyTarget).toLocaleString('en-IN')}`}
//     </div>
//   </div>
// ) : null}


// {halfyearlyvalue.length > 0 && halfyearlyvalue[0].halfYearlyTarget !== null ? (
//   <div>
//     <GaugeChart
//       nrOfLevels={10}
//       colors={["red", "green", "blue", "blue"]}
//       textColor={"black"}
//       arcWidth={0.3}
//       percent={isFinite(percentH) ? percentH > 1 ? 1 : percentH : 0 }              
//       formatTextValue={(value) => `${value}%`}
//     />
//     <div style={{ fontSize: "12px" }}>
//     {`${Number(halfyearlyvalue[0].revenue).toLocaleString('en-IN')}/${Number(halfyearlyvalue[0].halfYearlyTarget).toLocaleString('en-IN')}`}
//     </div>
//   </div>
// ) : null}

// {annual.length > 0 && annual[0].yearlyTarget !== null ? (
//   <div>
//     <GaugeChart
//       nrOfLevels={10}
//       colors={["red", "green", "blue", "blue"]}
//       textColor={"black"}
//       arcWidth={0.3}
//       percent={isFinite(percentA) ? percentA > 1 ? 1 : percentA : 0 }    
//       formatTextValue={(value) => `${value}%`}
//     />
//     <div style={{ fontSize: "12px" }}>
//     {`${Number(annual[0].revenue).toLocaleString('en-IN')}/${Number(annual[0].yearlyTarget).toLocaleString('en-IN')}`}
//     </div>
//   </div>
// ) : null} </> )}
//                         </div> 

//                         </div> 
//                      </div>
//                     </div>
//                  </div>   
                   
//                <div class="row mt-2">
//                     <div class="col-lg-6">
//                     <Card style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)',borderRadius:'10px'}} className="techwisecard">
//                         <div class="row">
//                             <div class="col-lg-6" style={{fontWeight:"500"}}>Tech wise Revenue</div>
//                             <div class="col-lg-4"></div>
//                             <div class="col-lg-2"><TechwiseIcon/></div>
//                         </div>
//                       <Card.Body style={{ minHeight: '350px', height: quarterlytech.length || halftechwisedata.length || annualTechData.length ? 'auto' : '100px' }}>
//                     <div class="techwiserevenue">
//                     <div class="row">
//                             <div class="col">
//                            <div className='cardbody'>
// {quarterlytech.length > 1 ? (
//            <div class="row">
//             <div class="col">
//   <VictoryChart polar
//    theme={VictoryTheme.material}
//    width={380}
// >
// <VictoryPolarAxis dependentAxis
//     style={{
//       axis: { stroke: "none" },
//       grid: { stroke: "black", strokeWidth: 0.25, opacity: 0.5 },
//       ticks: { strokeWidth: 0.25, size: 5 },
//       tickLabels: { fontSize: 11 }
//      }}
//     labelPlacement = "perpendicular"
//     tickFormat={() => ""}
// />
// <VictoryBar
//   style={{
//     data: { fill: "#4765CB", width: 25 },
//     labels: { fontWeight: "bold" }
//   }}
//   data={quarterlytechwisedatareverse}
//   labelComponent={
//     <VictoryLabel
//     angle={360}
//     dy={(d) => (d.y < 0 ? -15 : 15)}
//     labelPlacement={(d) => (d.y < 0 ? "top" : "bottom")}
//     />
//   }
//   labels={({ datum }) => [`${datum.x}`, ` ${datum.y}`]}
// />

// </VictoryChart>
          
//             </div>
//         </div>
//     ) : null} 



// {quarterlytech.length == 1 ? (
//            <div class="row" style={{marginTop:"70px"}}>
//             <div class="col">
//             <VictoryChart horizontal
//             containerComponent={<CustomContainer />}
//               width={width}
//             > 
//             <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
//                         <VictoryBar 
//                             style={{ data: { fill: "#4765CB"} }} 
//                             data={quarterlytechwisedatareverse}
//                             labels={({ datum }) => (`${(datum.y)}`)}
//                             labelComponent={<VictoryLabel style={{fontSize:"15px",fontWeight: 'bold' }}/>}
//                             alignment="middle"
//                         />
//                     </VictoryStack>
//                     <VictoryAxis
//                         style={{
//                             axis: { stroke: "transparent" },
//                             ticks: { stroke: "transparent" },
//                             tickLabels: { fontSize: 17,fontWeight:"bold" }
//                         }}
//                         tickLabelComponent={<VictoryLabel x={60/2} />}
//                     />
//                 </VictoryChart> 
//             </div>
//         </div>
//     ) : null} 
    
    
// {halftechwisedata.length > 1 ? (
//            <div class="row">
//             <div class="col">
//   <VictoryChart polar
//    theme={VictoryTheme.material}
//    width={380}
// >
// <VictoryPolarAxis dependentAxis
//     style={{
//       axis: { stroke: "none" },
//       grid: { stroke: "black", strokeWidth: 0.25, opacity: 0.5 },
//       ticks: { strokeWidth: 0.25, size: 5 },
//       tickLabels: { fontSize: 11 }
//      }}
//     labelPlacement = "perpendicular"
//     tickFormat={() => ""}
// />

// <VictoryBar
//   style={{
//     data: { fill: "#4765CB", width: 25 },
//     labels: { fontWeight: "bold" }
//   }}
//   data={halftechwisedatareverse}
//   labelComponent={
//     <VictoryLabel
//     angle={360}
//     dy={(d) => (d.y < 0 ? -15 : 15)}
//     labelPlacement={(d) => (d.y < 0 ? "top" : "bottom")}
//     />
//   }
//   labels={({ datum }) => [`${datum.x}`, ` ${datum.y}`]}
// />
// </VictoryChart>
//           </div>
//         </div>
//     ) : null} 


// {halftechwisedata.length == 1 ? (
//            <div class="row" style={{marginTop:"70px"}}>
//             <div class="col">
//             <VictoryChart horizontal
//             containerComponent={<CustomContainer />}
//               width={width}
//             > 
//             <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
//                         <VictoryBar 
//                             style={{ data: { fill: "#4765CB"} }} 
//                             data={halftechwisedatareverse}
//                             labels={({ datum }) => (`${datum.y}`)}
//                             labelComponent={<VictoryLabel style={{fontSize:"15px",fontWeight: 'bold' }}/>}
//                             alignment="middle"
//                         />
//                     </VictoryStack>
//                     <VictoryAxis
//                         style={{
//                             axis: { stroke: "transparent" },
//                             ticks: { stroke: "transparent" },
//                             tickLabels: { fontSize: 17,fontWeight:"bold" }
//                         }}
//                         tickLabelComponent={<VictoryLabel x={60/2} />}
//                     />
//                 </VictoryChart> 
//           </div>
//         </div>
//     ) : null} 
    
// {annualTechData.length > 1 ? (
//   <div class="row">
//     <div class="col">
//       <VictoryChart polar theme={VictoryTheme.material} width={380}>
//         <VictoryPolarAxis
//           dependentAxis
//           style={{
//             axis: { stroke: "none" },
//             grid: { stroke: "black", strokeWidth: 0.25, opacity: 0.5 },
//             ticks: { strokeWidth: 0.25, size: 5 },
//             tickLabels: { fontSize: 11 }
//           }}
//           labelPlacement="perpendicular"
//           tickFormat={() => ""}
//         />

//         <VictoryBar
//           style={{
//             data: { fill: "#4765CB", width: 25 },
//             labels: { fontWeight: "bold" }
//           }}
//           data={annualTechDatareverse}
//           labelComponent={
//             <VictoryLabel
//               angle={360}
//               dy={(d) => (d.y < 0 ? -15 : 15)}
//               labelPlacement={(d) => (d.y < 0 ? "top" : "bottom")}
//             />
//           }
//           labels={({ datum }) => [`${datum.x}`, ` ${datum.y}`]}
//         />
//       </VictoryChart>
//     </div>
//   </div>
// ) : null}


// {annualTechData.length == 1 ? (
//            <div class="row" style={{marginTop:"70px"}}>
//             <div class="col">
//             <VictoryChart horizontal
//             containerComponent={<CustomContainer />}
//               width={width}
//             > 
//             <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
//                         <VictoryBar 
//                             style={{ data: { fill: "#4765CB"} }} 
//                             data={annualTechDatareverse}
//                             labels={({ datum }) => (`${datum.y}`)}
//                             labelComponent={<VictoryLabel style={{fontSize:"15px",fontWeight: 'bold' }}/>}
//                             alignment="middle"
//                         />  

//                     </VictoryStack>
//                     <VictoryAxis
//                         style={{
//                             axis: { stroke: "transparent" },
//                             ticks: { stroke: "transparent" },
//                             tickLabels: { fontSize: 17,fontWeight:"bold" }
//                         }}
//                         tickLabelComponent={<VictoryLabel x={60/2} />}
//                     />
//                 </VictoryChart>        
//             </div>
//         </div>
//     ) : null} 


// {quarterlytech.length === 0 && halftechwisedata.length === 0 && annualTechData.length === 0 ? (
//   <div class="row">
//     <div class="col">
//       <div class="techdata">
//     <b> NO DATA AVAILABLE</b>
//       </div>
//     </div>
//   </div>
// ) : null}

    
//      </div>
//        </div>
//       </div>
//     </div>
//      </Card.Body>
//                   </Card>
//                 </div>
//                      <div class="col-lg-6">
//                     <Card style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)',borderRadius:'10px'}} className="clientwisecard">
//                         <div class="row ">
//                             <div class="col-lg-7" style={{fontWeight:"500"}}>Client wise Revenue</div>
//                             <div class="col-lg-3"></div>
//                             <div class="col-lg-2"><ClientwiseIcon/></div>
//                         </div>
//                     <Card.Body style={{ minHeight: '350px', height: quarterlyclient.length || halfyearlyclient.length || annualclient.length ? 'auto' : '100px' }}>
//                     <div className="clientwiserevenue">
//                     <div className='cardbody'>

//   {quarterlyclient.length > 1 ? (
//             <div class="row">
//             <div class="col">
//   <VictoryChart polar
//      theme={VictoryTheme.material}
//      width={380}
// >
// <VictoryPolarAxis dependentAxis
//     style={{
//       axis: { stroke: "none" },
//       grid: { stroke: "black", strokeWidth: 0.25, opacity: 0.5 },
//       ticks: { strokeWidth: 0.25, size: 5 },
//       tickLabels: { fontSize: 11 }
//      }}
//     labelPlacement = "perpendicular"
//     tickFormat={() => ""}
// />

// <VictoryBar
//   style={{
//     data: { fill: "#4765CB", width: 25 },
//     labels: { fontWeight: "bold" }
//   }}
//   data={quarterlyclientwisedatareverse}
//   labelComponent={
//     <VictoryLabel
//       angle={360}
//       dy={(d) => (d.y < 0 ? -15 : 15)}
//       labelPlacement={(d) => (d.y < 0 ? "top" : "bottom")}
//     />
//   }
//   labels={({ datum }) => [`${datum.x}`, ` ${datum.y}`]}
// />

// </VictoryChart>
//           </div>
//         </div>
//     ) : null}  
 

//  {quarterlyclient.length === 0 && halfyearlyclient.length === 0 && annualclient.length === 0 ? (
//   <div class="row">
//     <div class="col">
//     <div class="techdata">
//     <b> NO DATA AVAILABLE</b>
//       </div>
//     </div>
//   </div>
// ) : null}




// {quarterlyclient.length == 1 ? (
//             <div class="row"  style={{marginTop:"70px"}}>
//             <div class="col">
//             <VictoryChart horizontal
//             containerComponent={<CustomContainer />}
//               width={width}
//             > 
//             <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
//                         <VictoryBar 
//                             style={{ data: { fill: "#4765CB"} }} 
//                             data={quarterlyclientwisedatareverse}
//                             labels={({ datum }) => (`${datum.y}`)}
//                             labelComponent={<VictoryLabel style={{fontSize:"15px",fontWeight: 'bold' }}/>}
//                             alignment="middle"
//                         />
//                     </VictoryStack>
//                     <VictoryAxis
//                         style={{
//                             axis: { stroke: "transparent" },
//                             ticks: { stroke: "transparent" },
//                             tickLabels: { fontSize: 17,fontWeight:"bold" }
//                         }}
//                         tickLabelComponent={<VictoryLabel x={60/2} />}
//                     />
//                 </VictoryChart>
  
          
//             </div>
//         </div>
//     ) : null}  




    
// {halfyearlyclient.length > 1 ? (
//             <div class="row">
//             <div class="col">
//   <VictoryChart polar
//      theme={VictoryTheme.material}
//      width={380}
// >
// <VictoryPolarAxis dependentAxis
//     style={{
//       axis: { stroke: "none" },
//       grid: { stroke: "black", strokeWidth: 0.25, opacity: 0.5 },
//       ticks: { strokeWidth: 0.25, size: 5 },
//       tickLabels: { fontSize: 11 }
//      }}
//     labelPlacement = "perpendicular"
//     tickFormat={() => ""}
// />

// <VictoryBar
//   style={{
//     data: { fill: "#4765CB", width: 25 },
//     labels: { fontWeight: "bold" }
//   }}
//   data={halfyearlyclientwisedatareverse}
//   labelComponent={
//     <VictoryLabel
//       angle={360}
//       dy={(d) => (d.y < 0 ? -15 : 15)}
//       labelPlacement={(d) => (d.y < 0 ? "top" : "bottom")}
//     />
//   }
//   labels={({ datum }) => [`${datum.x}`, ` ${datum.y}`]}
// />
  
// </VictoryChart>
          
//             </div>
//         </div>
//     ) : null} 


// {halfyearlyclient.length == 1 ? (
//             <div class="row"  style={{marginTop:"70px"}}>
//             <div class="col">
//             <VictoryChart horizontal
//             containerComponent={<CustomContainer />}
//               width={width}
//             > 
//             <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
//                         <VictoryBar 
//                             style={{ data: { fill: "#4765CB"} }} 
//                             data={halfyearlyclientwisedatareverse}
//                             labels={({ datum }) => (`${datum.y}`)}
//                             labelComponent={<VictoryLabel style={{fontSize:"15px",fontWeight: 'bold' }}/>}
//                             alignment="middle"
//                         />
//                     </VictoryStack>
//                     <VictoryAxis
//                         style={{
//                             axis: { stroke: "transparent" },
//                             ticks: { stroke: "transparent" },
//                             tickLabels: { fontSize: 17,fontWeight:"bold" }
//                         }}
//                         tickLabelComponent={<VictoryLabel x={60/2} />}
//                     />
//                 </VictoryChart>
//               </div>
//         </div>
//     ) : null} 
    
 
// {annualclient.length && annualclientwisedatareverse.length > 1 ?(
//             <div class="row">
//             <div class="col">
//   <VictoryChart polar
//      theme={VictoryTheme.material}
//      width={380}
// >
// <VictoryPolarAxis dependentAxis
//     style={{
//       axis: { stroke: "none" },
//       grid: { stroke: "black", strokeWidth: 0.25, opacity: 0.5 },
//       ticks: { strokeWidth: 0.25, size: 5 },
//       tickLabels: { fontSize: 11 }
//      }}
//     labelPlacement = "perpendicular"
//     tickFormat={() => ""}
// />
// <VictoryBar
//   style={{
//     data: { fill: "#4765CB", width: 25 },
//     labels: { fontWeight: "bold" }
//   }}
//   data={annualclientwisedatareverse}
//   labelComponent={
//     <VictoryLabel
//     angle={360}
//       dy={(d) => (d.y < 0 ? -15 : 15)}
//       labelPlacement={(d) => (d.y < 0 ? "top" : "bottom")}
//     />
//   }
//   labels={({ datum }) => [`${datum.x}`, ` ${datum.y}`]}
// />

// </VictoryChart>
          
//             </div>
//         </div>
//     ):null}    

// {annualclient.length && annualclientwisedatareverse.length == 1 ?(
//             <div class="row" style={{marginTop:"70px"}}>
//             <div class="col">
//             <VictoryChart horizontal
//             containerComponent={<CustomContainer />}
//               width={width}
//             > 
//             <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
//                      <VictoryBar 
//                             style={{ data: { fill: "#4765CB"} }} 
//                             data={annualclientwisedata}
//                             labels={({ datum }) => (`${datum.y}`)}
//                             labelComponent={<VictoryLabel style={{fontSize:"15px",fontWeight: 'bold' }}/>}
//                             alignment="middle"
//                         /> 
//                     </VictoryStack>
//                     <VictoryAxis
//                         style={{
//                             axis: { stroke: "transparent" },
//                             ticks: { stroke: "transparent" },
//                             tickLabels: { fontSize: 17,fontWeight:"bold" }
//                         }}
//                         tickLabelComponent={<VictoryLabel x={60/2} />}
//                     />
//                 </VictoryChart>

//             </div>
//         </div>
//     ):null}   


//  </div>
//       </div>
//            </Card.Body>
//                     </Card>
//                   </div> 
//                 </div>
//              </div>
    
//                 <div class="col-lg-4 mt-1 px-2">
//                     <div class="row" style={{height:50+'%'}}>
//                     <div class="col mt-2"style={{height:100+'%'}} >
//                     <div style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)',borderRadius:'10px',height:100+'%'}}>
//   <div class="col">
//     <div class="row">
//       <div class="col-lg-5" style={{fontWeight:"500"}}>Notifications</div>
//       {notifications.length > 0 && (
//         <div class="col-lg-7">
//           <button class="btn btn-sm btn-link text-muted" style={{fontWeight:"100"}} onClick={clearallnotification}>Clear All</button>
//         </div>
//       )}
//     </div>
//     {notifications.length === 0 ? (
//       <div class="row">
//         <div class="col mt-3">
//           <img src={Notification} class="img-fluid" alt="Responsive image" />
//         </div>
//       </div>
//     ) : (
//       <div class="notifications-container">
//         {notifications.map(notification => (
//           <div class="notification">
//             <div class="row">
//             <div class="col-lg-9">
//             <div class="notification-title" style={{ textAlign: "left", padding: "3px" }}>

//   <button class="btn btn-link text-muted" style={{ fontSize: "8.8px", fontWeight: "bold" }} onClick={() => {ReqNum(notification.subject.substring(0, notification.subject.indexOf(':'))); ClearReqNum(notification.notificationId)}}>
//     {notification.subject.substring(0, notification.subject.indexOf(':'))}
//   </button>
//   {notification.subject.substring(notification.subject.indexOf(':') + 1)}
// </div>
//             </div>
//             <div class="col-lg-3">
//             <div class="btn btn-sm" onClick={() => handleClearNotification(notification.notificationId)}>
//              <BsCheck2All/> </div>
//            </div> 
//            </div>
//           </div>
//         ))}
//       </div>
//     )} 
//   </div>
// </div>
//      </div>
//              </div>
//                     <div class="row mt-1"style={{height:50+'%'}}>
//                       <div class="col" >
//                         <div style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)'}}>
//                       <DashTable/>  
//                        </div>
//                       </div>
//                     </div>
//                  </div>
//             </div>
//         </div>
//             :
//              <div className="welcomeMsg1">
//                 Hello <u><b> {user_name}</b></u>. Welcome to SAGE.
//                 <br/>Development is underway for your customized dashboard.
//                 <br/>Meanwhile, Kindly explore the Menu options available for you.
//             </div>}
//         </div>
//     );

// }


//07-06-2023

import "./SageDashboard.css";
import SageMenu from "../../Component/sageNMenu/sageMenu";
import { useEffect , useState} from "react";
import { useNavigate } from "react-router-dom";
import Notification from '../../images/Notification.png';
import { VictoryBar,VictoryChart,VictoryStack,VictoryAxis,VictoryLabel} from 'victory';
import GaugeChart from 'react-gauge-chart';
import { ReactComponent as TargetIcon } from '../../images/target.svg';
import { ReactComponent as RevenueIcon } from '../../images/target vs revenue.svg';
import { ReactComponent as TechwiseIcon } from '../../images/target wise revenue.svg';
import { ReactComponent as ClientwiseIcon } from '../../images/clientwiserevenue.svg';
import Card from 'react-bootstrap/Card';
import './dash.css';
import axios from 'axios';
import 'react-bootstrap-table-next/dist/react-bootstrap-table2.min.css';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/dist/styles/ag-grid.css';
import 'ag-grid-community/dist/styles/ag-theme-alpine.css';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { fontSize } from '@mui/system';
import DashTable from './DashTable';
import { BsCheck2All } from "react-icons/bs";
import {VictoryPolarAxis, VictoryTheme,VictoryContainer } from 'victory';
import { duration } from "@mui/material";



export default function SageHome() {
    const navigate = useNavigate();
    useEffect( () => { 
        if(!(localStorage.getItem("token"))){
           navigate('/');
          }
        },[]);
        if(localStorage.getItem("Id")){
          localStorage.removeItem("Id");
        }
        let user_name = localStorage.getItem('user_name');
        const user_authority = localStorage.getItem('user_authority');


  const [quarterlyclient, setquarterlyclient] = useState([]);
  const [quarterlytargetvalue,setquarterlytarget] = useState('');
  const [halfyearlyvalue,sethalfyearlytarget] = useState('');
  const [annual,setannual] = useState('');
  const [quarterlytech,setquarterlytech] = useState([]);
  const [halfyearlyclient,sethalfyearlyclient] = useState([]);
  const [halfyearlytech,sethalfyearlytech] = useState([]);
  const [annualclient,setannualclient] = useState([]);
  const [annualtech,setannualtech] = useState([]);
  const [notificationId,setnotificationId] = useState([]);
  const [Reqnum,setreqnum] = useState([]);

  useEffect(() => {
    handleChange({ target: { value: 'annual' } });
  }, []);
 

  const handleChange = (event) => {
    let value = event.target.value;
    setList(event.target.value);
    console.log("Parameter:",value);
    if (value === 'q1' || value === 'q2' || value === 'q3' || value === 'q4') {
        quarterlyclientwise(value);
        quarterlytarget(value);
        quarterlytechwise(value);
        sethalfyearlytarget('');
        setannual('');
        sethalfyearlyclient('');
        sethalfyearlytech('');
        setannualclient('');
        setannualtech('');
      }
    else if (value === 'h1' || value === 'h2') {
        halfyearlytarget(value)
        halfyearlyclientwise(value);
        halfyearlytechwise(value);
        setquarterlyclient('');
        setquarterlytarget('');
        setannual('');
        setquarterlytech('');
        setannualclient('');
        setannualtech('');
      } 
      else if(value == 'annual'){
        annualclientwise();
        annualtechwise();
        annualtarget();
        setquarterlyclient('');
        setquarterlytarget('');
        sethalfyearlytarget('');
        setquarterlytech('');
        sethalfyearlyclient('');
        sethalfyearlytech('');
      }
    else { 
      setquarterlyclient('');
      setquarterlytarget('');
      sethalfyearlytarget('');
      setannual('');
      setquarterlytech('');
      sethalfyearlyclient('');
      sethalfyearlytech('');
      setannualclient('');
      setannualtech('');
    }
}


const requestOptions ={
  // method : "POST",
  headers : {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  }
}
function quarterlyclientwise(value){
  axios.post(`${window.baseUrl}dashBoard/customerRevenueByQuarter?quarter=${value}`,null,requestOptions)
  .then(res => res.data)
  .then(response => {
      setquarterlyclient(response);        
       console.log("Quarterlyclientwise:", response);
  });
}



function quarterlytechwise(value){
axios.post(`${window.baseUrl}dashBoard/technologyRevenueByQuarter?quarter=${value}`,null,requestOptions)
.then(res => res.data)
.then(target => {
  setquarterlytech(target);
 console.log("QuarterlyTechWise:", target);
});
}



function quarterlytarget(value){
  axios.post(`${window.baseUrl}dashBoard/salesTargetByQuarter?quarter=${value}`,null,requestOptions)
  .then(res => res.data)
  .then(target => {
   setquarterlytarget(target);
   console.log("QuarterlyTarget:", target);
  });
}


function halfyearlytarget(value){
axios.post(`${window.baseUrl}dashBoard/salesTargetByHalfYear?halfYear=${value}`,null,requestOptions)
.then(res => res.data)
.then(target => {
 sethalfyearlytarget(target);
 console.log("HalfyearlyTarget:", target);
});
}

function  halfyearlyclientwise(value){
axios.post(`${window.baseUrl}dashBoard/customerRevenueByHalfYear?halfYear=${value}`,null,requestOptions)
.then(res => res.data)
.then(target => {
 sethalfyearlyclient(target);
 console.log("HalfyearlyClientWise:", target);
});
}


function  halfyearlytechwise(value){
axios.post(`${window.baseUrl}dashBoard/technologyRevenueByHalfYear?halfYear=${value}`,null,requestOptions)
 .then(res => res.data)
.then(target => {
 sethalfyearlytech(target);
 console.log("HalfyearlyTechWise:", target);
});
}

function annualtarget(){
axios.post(`${window.baseUrl}dashBoard/salesTargetByYear`,null,requestOptions)
.then(res => res.data)
.then(target => {
setannual(target);
console.log("AnnualTarget:", target);
});
}

function annualclientwise(){
axios.post(`${window.baseUrl}dashBoard/customerRevenueByYear`,null,requestOptions)
.then(res => res.data)
.then(target => {
setannualclient(target);
console.log("AnnualClientWise:", target);
});
}


function annualtechwise(){
axios.post(`${window.baseUrl}dashBoard/technologyRevenueByYear`,null,requestOptions)
.then(res => res.data)
.then(target => {
setannualtech(target);
console.log("AnnualTechWise:", target);
});
}

const[notifications,setnotification] = useState([]);
useEffect(() => {
if (typeof window !== 'undefined') {
axios.get(`${window.baseUrl}notification/getNotifications`,{
headers: {
  'Authorization': `Bearer ${localStorage.getItem("token")}`
}
})
.then(res => res.data)
.then(target => {
  setnotification(target);
  console.log("Notification:", target);
})
}
}, [localStorage.getItem("token")]);

let percentH = 0;
if (
  halfyearlyvalue.length > 0 &&
  halfyearlyvalue[0].halfYearlyTarget !== null &&
  halfyearlyvalue[0].halfYearlyTarget !== 0
) {
  percentH = (halfyearlyvalue[0].revenue / halfyearlyvalue[0].halfYearlyTarget);
}

let percentA = 0;
if (annual.length > 0 && annual[0].yearlyTarget !== null && annual[0].yearlyTarget !== 0) {
  percentA = (annual[0].revenue / annual[0].yearlyTarget) ;
}

let percentQ = 0;
if (
  quarterlytargetvalue.length > 0 &&
  quarterlytargetvalue[0].quarterlyTarget !== null &&
  quarterlytargetvalue[0].quarterlyTarget !== 0
) {
  percentQ = (quarterlytargetvalue[0].revenue / quarterlytargetvalue[0].quarterlyTarget);
}

let quarterlyremaining = 0;
if (
  quarterlytargetvalue.length > 0 &&
  quarterlytargetvalue[0].quarterlyTarget !== null &&
  quarterlytargetvalue[0].quarterlyTarget !== 0
) {
 quarterlyremaining = (((quarterlytargetvalue[0].revenue /quarterlytargetvalue[0].quarterlyTarget)*100)-100+"%");
}

let halfyearlyremaining = 0;
if (
  halfyearlyvalue.length > 0 &&
  halfyearlyvalue[0].halfYearlyTarget !== null &&
  halfyearlyvalue[0].halfYearlyTarget !== 0
) {
  halfyearlyremaining = (((halfyearlyvalue[0].revenue / halfyearlyvalue[0].halfYearlyTarget)*100)-100+"%");
}


let annualremaining = 0;
if (annual.length > 0 && 
  annual[0].yearlyTarget !== null &&
  annual[0].yearlyTarget !== 0) {
  annualremaining = (((annual[0].revenue / annual[0].yearlyTarget)*100)-100+"%");
}

   const width = 500;
   const height = 420;

  const quarterlytechwisedata = quarterlytech && quarterlytech.map(item => {
   return { x: item.technology,
    y: quarterlytech.length > 1 ? item.revenue.toLocaleString("en-IN") : (quarterlytech.length === 1 ? item.revenue.toLocaleString("en-IN") : null) }
  });


  const annualTechData = annualtech && annualtech.map(item => {
    return {
      x: item.technology,
      y: annualtech.length > 1 ? item.revenue.toLocaleString("en-IN") : (annualtech.length === 1 ? item.revenue.toLocaleString("en-IN") : null) }
    });
  

 const halftechwisedata =halfyearlytech && halfyearlytech.map(item=>{
   return { x: item.technology,
    y: halfyearlytech.length > 1 ? item.revenue.toLocaleString("en-IN") : (halfyearlytech.length === 1 ? item.revenue.toLocaleString("en-IN") : null) }
  });


  const quarterlyclientwisedata = quarterlyclient && quarterlyclient.map(item=>{
    return { x: item.customerName,
      y: quarterlyclient.length > 1 ? item.revenue.toLocaleString("en-IN") : (quarterlyclient.length === 1 ? item.revenue.toLocaleString("en-IN") : null) }
  })
  const halfyearlyclientwisedata = halfyearlyclient && halfyearlyclient.map(item=>{
    return { x: item.customerName,
      y:  halfyearlyclient.length > 1 ? item.revenue.toLocaleString("en-IN") : ( halfyearlyclient.length === 1 ? item.revenue.toLocaleString("en-IN") : null) }
})

const annualclientwisedata = annualclient && annualclient.map(item => {
    return {
      x: item.customerName,
      y: annualclient.length > 1 ? item.revenue.toLocaleString("en-IN") : item.revenue.toLocaleString("en-IN")
    };
  });

const CustomContainer = (props) => (
      <svg  viewBox="0 0 480 400" {...props}/>
    ); 
    
    const quarterlytechwisedatareverse = quarterlytechwisedata && [...quarterlytechwisedata].reverse();   
    const halftechwisedatareverse = halftechwisedata && [...halftechwisedata] .reverse(); 
    const annualTechDatareverse = annualTechData && [...annualTechData].reverse();
    const quarterlyclientwisedatareverse = quarterlyclientwisedata && [...quarterlyclientwisedata].reverse();
    const halfyearlyclientwisedatareverse = halfyearlyclientwisedata && [...halfyearlyclientwisedata].reverse();
    const annualclientwisedatareverse = annualclientwisedata && [...annualclientwisedata].reverse();
const[list,setList] = useState("annual");


function clearallnotification() {
  axios
      .request({
        method: 'post',
        url: `${window.baseUrl}notification/deleteAll`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      .then(response => {
        console.log(response.data);
       // toast.success('Notification cleared', {
        //  autoClose: 1000, 
       // });
        setTimeout(() => {
           window.location.reload();
        }, 1000);
      })
      .catch(error => {
        console.error(error);
        toast.error('Error deleting value!');
      });
  }



  function ClearReqNum(notificationId) {
    console.log('NotificationID:', notificationId);
  axios
      .request({
        method: 'post',
        url: `${window.baseUrl}notification/delete/${notificationId}`,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      .then(response => {
        console.log(response.data);
      })
      .catch(error => {
        console.error(error);
        toast.error('Error deleting value!');
      });
  }


function handleClearNotification(notificationId) {
  console.log('NotificationID:', notificationId);
axios
    .request({
      method: 'post',
      url: `${window.baseUrl}notification/delete/${notificationId}`,
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })
    .then(response => {
      console.log(response.data);
      setTimeout(() => {
         window.location.reload();
      }, 1000);
    })
    .catch(error => {
      console.error(error);
      toast.error('Error deleting value!');
    });
}



function ReqNum(subject){
axios
.request({
  method: 'post',
  url: `${window.baseUrl}requirement/getReq/SqnNumber?sqnNumber=${subject}`,
   headers: { 
    Authorization: `Bearer ${localStorage.getItem('token')}`,
  },
})
.then(response => {
  console.log("REQ DATA:",response.data);
  console.log("REQ ID:",response.data.id);
   localStorage.setItem("Id",response.data.id);
   navigate("/Requirement");
})
.catch(error => {
  console.error(error);
  toast.error('Error deleting value!');
});
}

    return (
        <div>
            {/* <SageMenu/> */}
            {(user_authority.includes(5) || user_authority.includes(3)) ? 
            <div class="container px-2 mt-1">
            <div class="row">
                <div class="col-lg-5">
                    <div class="halfyearly">
                  My Dashboard 
                    </div>
                </div>
                <div class="col-lg">
                  <select class="dropdwn" onChange={handleChange} value={list}  style={{textAlign:"center"}} >
                    <option value="h1">Half yearly H1</option>
                    <option value="h2">Half yearly H2</option>
                    <option value="q1">Quarterly Q1</option>
                    <option value="q2">Quarterly Q2 </option>
                    <option value="q3">Quarterly Q3</option> 
                    <option value="q4">Quarterly Q4</option>
                    <option value="annual">Annual </option>
                    </select> 
                </div>
            </div>
    
            <div class="row mt-2 px-4">
                <div class="col-lg-8 mt-1 px-2">
                 <div class="row mt-2">
                    <div class="col-lg-4 mt-1 px-2">
                    <Card style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)',height: "100% !important",minHeight: "155px"}}>
                       <div class="row">
                       <div class="col-lg-5" style={{fontWeight:"500"}}>Target</div>
                       <div class="col-lg-4"></div>
                       <div class="col-lg-3"><TargetIcon/></div>
                       </div>
                     <Card.Body>
                          <div class="row mt-3 px-10">      
                          {!annual.length > 0 && !quarterlytargetvalue.length > 0 && !halfyearlyvalue.length > 0 ? (
                          <div class="row">
                          <div class="col-lg">
                          <b>NO DATA</b>
                          </div>
                          </div>
                          ) : (
                          <>
                            {quarterlytargetvalue.length > 0 && quarterlytargetvalue[0].quarterlyTarget !== null ? (
                            <div class="col-target">{"₹" + Number(quarterlytargetvalue[0].quarterlyTarget).toLocaleString('en-IN')}</div>
                             ) : null}
                            {halfyearlyvalue.length > 0 && halfyearlyvalue[0].halfYearlyTarget !== null ? (
                            <div class="col-target">{"₹" + Number(halfyearlyvalue[0].halfYearlyTarget).toLocaleString('en-IN')}</div>
                            ) : null}
                            {annual.length > 0 && annual[0].yearlyTarget !== null ? (
                            <div className="col-target">{"₹" + Number(annual[0].yearlyTarget).toLocaleString('en-IN')}</div>
                            ) : null}
                            </>
                           )}
                        </div>
                    </Card.Body>
                    </Card>
                    </div> 
                   
                    <div class="col-lg-8 mt-1 px-2">
                    <div style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)',height: "100% !important",minHeight: "155px",borderRadius:'10px'}}>
                            <div class="row">
                            <div class="col-lg-5" style={{fontWeight:"500"}}>Target Vs Revenue</div>
                            <div class="col-lg-5"></div>
                            <div class="col-lg-2"><RevenueIcon/></div>
                        </div>
                       <div class="row">
                        <div class="col-lg-3">
                  <div class="row-lg-3"> 
                  {/* {quarterlytargetvalue.length > 0 && quarterlytargetvalue[0].quarterlyTarget !== null ? (
                       <div>
                      <b>
                        {isFinite(quarterlyremaining) ? (quarterlyremaining > 1 ? 1 : (quarterlyremaining < 0 ? 0 : quarterlyremaining)) : (quarterlyremaining === Infinity+"%" ? 0+"%" : quarterlyremaining)}
                      </b>
                       </div>
                   ) : null}  */}

{quarterlytargetvalue.length > 0 && quarterlytargetvalue[0].quarterlyTarget !== null ? (
<div>

  <b>

    {isFinite(quarterlyremaining)

      ? parseFloat(quarterlyremaining).toFixed(2) > 1

        ? 1

        : parseFloat(quarterlyremaining).toFixed(2) < 0

        ? 0

        : parseFloat(quarterlyremaining).toFixed(2) + "%"

      : quarterlyremaining === Infinity + "%"

      ? 0 + "%"

      : parseFloat(quarterlyremaining).toFixed(2) + "%"}

  </b>

</div>

) : null}

                  {/* {halfyearlyvalue.length > 0 && halfyearlyvalue[0].halfYearlyTarget !== null ? (
                      <div>
                      <b>
                        {isFinite(halfyearlyremaining) ? (halfyearlyremaining > 1 ? 1 : (halfyearlyremaining < 0 ? 0 : halfyearlyremaining)) : (halfyearlyremaining === Infinity+"%" ? 0+"%" : halfyearlyremaining)}
                      </b>
                      </div>
                  ) : null}  */}

{halfyearlyvalue.length > 0 && halfyearlyvalue[0].halfYearlyTarget !== null ? (

<div>

  <b>

    {isFinite(halfyearlyremaining)

      ? parseFloat(halfyearlyremaining).toFixed(2) > 1

        ? 1

        : parseFloat(halfyearlyremaining).toFixed(2) < 0

        ? 0

        : parseFloat(halfyearlyremaining).toFixed(2) + "%"

      : halfyearlyremaining === Infinity + "%"

      ? 0 + "%"

      : parseFloat(halfyearlyremaining).toFixed(2) + "%"}

  </b>

</div>

) : null}
                  
                        {annual.length > 0 && annual[0].yearlyTarget !== null ? (

<div>

  <b>

    {isFinite(annualremaining)

      ? parseFloat(annualremaining).toFixed(2) > 1

        ? 1

        : parseFloat(annualremaining).toFixed(2) < 0

        ? 0

        : parseFloat(annualremaining).toFixed(2) + "%"

      : annualremaining === Infinity + "%"

      ? 0 + "%"

      : parseFloat(annualremaining).toFixed(2) + "%"}

  </b>

</div>

) : null}
                        </div>
                      </div>



                    <div class="col-lg-6"> 
                     {!annual.length > 0 && !quarterlytargetvalue.length > 0 && !halfyearlyvalue.length > 0 ? (
                          <div class="row">
                          <div class="col-lg" style={{marginTop:'25px'}}>
                          <b>NO DATA</b>
                          </div>
                          </div>
                          ) :(
                      <>
{quarterlytargetvalue.length > 0 && quarterlytargetvalue[0].quarterlyTarget !== null ? (
  <div>
    <GaugeChart
      nrOfLevels={10}
      colors={["red", "green", "blue", "blue"]}
      textColor={"black"}
      arcWidth={0.3}
      percent={isFinite(percentQ) ? (percentQ > 1 ? 1 : percentQ) : 0}
      formatTextValue={(value) => `${value}%`}
    />
    <div style={{ fontSize: "12px" }}>
      {`${Number(quarterlytargetvalue[0].revenue).toLocaleString('en-IN')}/${Number(quarterlytargetvalue[0].quarterlyTarget).toLocaleString('en-IN')}`}
    </div>
  </div>
) : null}


{halfyearlyvalue.length > 0 && halfyearlyvalue[0].halfYearlyTarget !== null ? (
  <div>
    <GaugeChart
      nrOfLevels={10}
      colors={["red", "green", "blue", "blue"]}
      textColor={"black"}
      arcWidth={0.3}
      percent={isFinite(percentH) ? percentH > 1 ? 1 : percentH : 0 }              
      formatTextValue={(value) => `${value}%`}
    />
    <div style={{ fontSize: "12px" }}>
    {`${Number(halfyearlyvalue[0].revenue).toLocaleString('en-IN')}/${Number(halfyearlyvalue[0].halfYearlyTarget).toLocaleString('en-IN')}`}
    </div>
  </div>
) : null}

{annual.length > 0 && annual[0].yearlyTarget !== null ? (
  <div>
    <GaugeChart
      nrOfLevels={10}
      colors={["red", "green", "blue", "blue"]}
      textColor={"black"}
      arcWidth={0.3}
     // formatTextValue={(value) => `${value / 100}%`}
       percent={isFinite(percentA ) ? percentA > 1 ? 1 : percentA : 0 } 
      formatTextValue={(value) => `${value}%`}
    />
    <div style={{ fontSize: "12px" }}>
    {`${Number(annual[0].revenue).toLocaleString('en-IN')}/${Number(annual[0].yearlyTarget).toLocaleString('en-IN')}`}
    </div>
  </div>
) : null} </> )}
                        </div> 
                        <div class="col-lg-3"></div>

                        </div> 
                     </div>
                    </div>
                 </div>   
                   
               <div class="row mt-2">
                    <div class="col-lg-6">
                    <Card style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)',borderRadius:'10px'}} className="techwisecard">
                        <div class="row">
                            <div class="col-lg-6" style={{fontWeight:"500"}}>Tech wise Revenue</div>
                            <div class="col-lg-4"></div>
                            <div class="col-lg-2"><TechwiseIcon/></div>
                        </div>
                      <Card.Body style={{ minHeight: '350px', height: quarterlytech.length || halftechwisedata.length || annualTechData.length ? 'auto' : '100px' }}>
                    <div class="techwiserevenue">
                    <div class="row">
                            <div class="col">
                           <div className='cardbody'>
{quarterlytech.length > 1 ? (
           <div class="row">
            <div class="col">
  <VictoryChart polar
   theme={VictoryTheme.material}
   width={380}
>
<VictoryPolarAxis dependentAxis
    style={{
      axis: { stroke: "none" },
      grid: { stroke: "black", strokeWidth: 0.25, opacity: 0.5 },
      ticks: { strokeWidth: 0.25, size: 5 },
      tickLabels: { fontSize: 11 }
     }}
    labelPlacement = "perpendicular"
    tickFormat={() => ""}
/>
<VictoryBar
  style={{
    data: { fill: "#4765CB", width: 25 },
    labels: { fontWeight: "bold" }
  }}
  data={quarterlytechwisedatareverse}
  labelComponent={
    <VictoryLabel
    angle={360}
    dy={(d) => (d.y < 0 ? -15 : 15)}
    labelPlacement={(d) => (d.y < 0 ? "top" : "bottom")}
    />
  }
  labels={({ datum }) => [`${datum.x}`, ` ${datum.y}`]}
/>

</VictoryChart>
          
            </div>
        </div>
    ) : null} 



{quarterlytech.length == 1 ? (
           <div class="row" style={{marginTop:"70px"}}>
            <div class="col">
            <VictoryChart horizontal
            containerComponent={<CustomContainer />}
              width={width}
            > 
            <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
                        <VictoryBar 
                            style={{ data: { fill: "#4765CB"} }} 
                            data={quarterlytechwisedatareverse}
                            labels={({ datum }) => (`${(datum.y)}`)}
                            labelComponent={<VictoryLabel style={{fontSize:"15px",fontWeight: 'bold' }}/>}
                            alignment="middle"
                        />
                    </VictoryStack>
                    <VictoryAxis
                        style={{
                            axis: { stroke: "transparent" },
                            ticks: { stroke: "transparent" },
                            tickLabels: { fontSize: 17,fontWeight:"bold" }
                        }}
                        tickLabelComponent={<VictoryLabel x={60/2} />}
                    />
                </VictoryChart> 
            </div>
        </div>
    ) : null} 
    
    
{halftechwisedata.length > 1 ? (
           <div class="row">
            <div class="col">
  <VictoryChart polar
   theme={VictoryTheme.material}
   width={380}
>
<VictoryPolarAxis dependentAxis
    style={{
      axis: { stroke: "none" },
      grid: { stroke: "black", strokeWidth: 0.25, opacity: 0.5 },
      ticks: { strokeWidth: 0.25, size: 5 },
      tickLabels: { fontSize: 11 }
     }}
    labelPlacement = "perpendicular"
    tickFormat={() => ""}
/>

<VictoryBar
  style={{
    data: { fill: "#4765CB", width: 25 },
    labels: { fontWeight: "bold" }
  }}
  data={halftechwisedatareverse}
  labelComponent={
    <VictoryLabel
    angle={360}
    dy={(d) => (d.y < 0 ? -15 : 15)}
    labelPlacement={(d) => (d.y < 0 ? "top" : "bottom")}
    />
  }
  labels={({ datum }) => [`${datum.x}`, ` ${datum.y}`]}
/>
</VictoryChart>
          </div>
        </div>
    ) : null} 


{halftechwisedata.length == 1 ? (
           <div class="row" style={{marginTop:"70px"}}>
            <div class="col">
            <VictoryChart horizontal
            containerComponent={<CustomContainer />}
              width={width}
            > 
            <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
                        <VictoryBar 
                            style={{ data: { fill: "#4765CB"} }} 
                            data={halftechwisedatareverse}
                            labels={({ datum }) => (`${datum.y}`)}
                            labelComponent={<VictoryLabel style={{fontSize:"15px",fontWeight: 'bold' }}/>}
                            alignment="middle"
                        />
                    </VictoryStack>
                    <VictoryAxis
                        style={{
                            axis: { stroke: "transparent" },
                            ticks: { stroke: "transparent" },
                            tickLabels: { fontSize: 17,fontWeight:"bold" }
                        }}
                        tickLabelComponent={<VictoryLabel x={60/2} />}
                    />
                </VictoryChart> 
          </div>
        </div>
    ) : null} 
    
{annualTechData.length > 1 ? (
  <div class="row">
    <div class="col">
      <VictoryChart polar theme={VictoryTheme.material} width={380}>
        <VictoryPolarAxis
          dependentAxis
          style={{
            axis: { stroke: "none" },
            grid: { stroke: "black", strokeWidth: 0.25, opacity: 0.5 },
            ticks: { strokeWidth: 0.25, size: 5 },
            tickLabels: { fontSize: 11 }
          }}
          labelPlacement="perpendicular"
          tickFormat={() => ""}
        />

        <VictoryBar
          style={{
            data: { fill: "#4765CB", width: 25 },
            labels: { fontWeight: "bold" }
          }}
          data={annualTechDatareverse}
          labelComponent={
            <VictoryLabel
              angle={360}
              dy={(d) => (d.y < 0 ? -15 : 15)}
              labelPlacement={(d) => (d.y < 0 ? "top" : "bottom")}
            />
          }
          labels={({ datum }) => [`${datum.x}`, ` ${datum.y}`]}
        />
      </VictoryChart>
    </div>
  </div>
) : null}


{annualTechData.length == 1 ? (
           <div class="row" style={{marginTop:"70px"}}>
            <div class="col">
            <VictoryChart horizontal
            containerComponent={<CustomContainer />}
              width={width}
            > 
            <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
                        <VictoryBar 
                            style={{ data: { fill: "#4765CB"} }} 
                            data={annualTechDatareverse}
                            labels={({ datum }) => (`${datum.y}`)}
                            labelComponent={<VictoryLabel style={{fontSize:"15px",fontWeight: 'bold' }}/>}
                            alignment="middle"
                        />  

                    </VictoryStack>
                    <VictoryAxis
                        style={{
                            axis: { stroke: "transparent" },
                            ticks: { stroke: "transparent" },
                            tickLabels: { fontSize: 17,fontWeight:"bold" }
                        }}
                        tickLabelComponent={<VictoryLabel x={60/2} />}
                    />
                </VictoryChart>        
            </div>
        </div>
    ) : null} 


{quarterlytech.length === 0 && halftechwisedata.length === 0 && annualTechData.length === 0 ? (
  <div class="row">
    <div class="col">
      <div class="techdata">
    <b> NO DATA AVAILABLE</b>
      </div>
    </div>
  </div>
) : null}

    
     </div>
       </div>
      </div>
    </div>
     </Card.Body>
                  </Card>
                </div>
                     <div class="col-lg-6">
                    <Card style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)',borderRadius:'10px'}} className="clientwisecard">
                        <div class="row ">
                            <div class="col-lg-7" style={{fontWeight:"500"}}>Client wise Revenue</div>
                            <div class="col-lg-3"></div>
                            <div class="col-lg-2"><ClientwiseIcon/></div>
                        </div>
                    <Card.Body style={{ minHeight: '350px', height: quarterlyclient.length || halfyearlyclient.length || annualclient.length ? 'auto' : '100px' }}>
                    <div className="clientwiserevenue">
                    <div className='cardbody'>

  {quarterlyclient.length > 1 ? (
            <div class="row">
            <div class="col">
  <VictoryChart polar
     theme={VictoryTheme.material}
     width={380}
>
<VictoryPolarAxis dependentAxis
    style={{
      axis: { stroke: "none" },
      grid: { stroke: "black", strokeWidth: 0.25, opacity: 0.5 },
      ticks: { strokeWidth: 0.25, size: 5 },
      tickLabels: { fontSize: 11 }
     }}
    labelPlacement = "perpendicular"
    tickFormat={() => ""}
/>

<VictoryBar
  style={{
    data: { fill: "#4765CB", width: 25 },
    labels: { fontWeight: "bold" }
  }}
  data={quarterlyclientwisedatareverse}
  labelComponent={
    <VictoryLabel
      angle={360}
      dy={(d) => (d.y < 0 ? -15 : 15)}
      labelPlacement={(d) => (d.y < 0 ? "top" : "bottom")}
    />
  }
  labels={({ datum }) => [`${datum.x}`, ` ${datum.y}`]}
/>

</VictoryChart>
          </div>
        </div>
    ) : null}  
 

 {quarterlyclient.length === 0 && halfyearlyclient.length === 0 && annualclient.length === 0 ? (
  <div class="row">
    <div class="col">
    <div class="techdata">
    <b> NO DATA AVAILABLE</b>
      </div>
    </div>
  </div>
) : null}




{quarterlyclient.length == 1 ? (
            <div class="row"  style={{marginTop:"70px"}}>
            <div class="col">
            <VictoryChart horizontal
            containerComponent={<CustomContainer />}
              width={width}
            > 
            <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
                        <VictoryBar 
                            style={{ data: { fill: "#4765CB"} }} 
                            data={quarterlyclientwisedatareverse}
                            labels={({ datum }) => (`${datum.y}`)}
                            labelComponent={<VictoryLabel style={{fontSize:"15px",fontWeight: 'bold' }}/>}
                            alignment="middle"
                        />
                    </VictoryStack>
                    <VictoryAxis
                        style={{
                            axis: { stroke: "transparent" },
                            ticks: { stroke: "transparent" },
                            tickLabels: { fontSize: 17,fontWeight:"bold" }
                        }}
                        tickLabelComponent={<VictoryLabel x={60/2} />}
                    />
                </VictoryChart>
  
          
            </div>
        </div>
    ) : null}  




    
{halfyearlyclient.length > 1 ? (
            <div class="row">
            <div class="col">
  <VictoryChart polar
     theme={VictoryTheme.material}
     width={380}
>
<VictoryPolarAxis dependentAxis
    style={{
      axis: { stroke: "none" },
      grid: { stroke: "black", strokeWidth: 0.25, opacity: 0.5 },
      ticks: { strokeWidth: 0.25, size: 5 },
      tickLabels: { fontSize: 11 }
     }}
    labelPlacement = "perpendicular"
    tickFormat={() => ""}
/>

<VictoryBar
  style={{
    data: { fill: "#4765CB", width: 25 },
    labels: { fontWeight: "bold" }
  }}
  data={halfyearlyclientwisedatareverse}
  labelComponent={
    <VictoryLabel
      angle={360}
      dy={(d) => (d.y < 0 ? -15 : 15)}
      labelPlacement={(d) => (d.y < 0 ? "top" : "bottom")}
    />
  }
  labels={({ datum }) => [`${datum.x}`, ` ${datum.y}`]}
/>
  
</VictoryChart>
          
            </div>
        </div>
    ) : null} 


{halfyearlyclient.length == 1 ? (
            <div class="row"  style={{marginTop:"70px"}}>
            <div class="col">
            <VictoryChart horizontal
            containerComponent={<CustomContainer />}
              width={width}
            > 
            <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
                        <VictoryBar 
                            style={{ data: { fill: "#4765CB"} }} 
                            data={halfyearlyclientwisedatareverse}
                            labels={({ datum }) => (`${datum.y}`)}
                            labelComponent={<VictoryLabel style={{fontSize:"15px",fontWeight: 'bold' }}/>}
                            alignment="middle"
                        />
                    </VictoryStack>
                    <VictoryAxis
                        style={{
                            axis: { stroke: "transparent" },
                            ticks: { stroke: "transparent" },
                            tickLabels: { fontSize: 17,fontWeight:"bold" }
                        }}
                        tickLabelComponent={<VictoryLabel x={60/2} />}
                    />
                </VictoryChart>
              </div>
        </div>
    ) : null} 
    
 
{annualclient.length && annualclientwisedatareverse.length > 1 ?(
            <div class="row">
            <div class="col">
  <VictoryChart polar
     theme={VictoryTheme.material}
     width={380}
>
<VictoryPolarAxis dependentAxis
    style={{
      axis: { stroke: "none" },
      grid: { stroke: "black", strokeWidth: 0.25, opacity: 0.5 },
      ticks: { strokeWidth: 0.25, size: 5 },
      tickLabels: { fontSize: 11 }
     }}
    labelPlacement = "perpendicular"
    tickFormat={() => ""}
/>
<VictoryBar
  style={{
    data: { fill: "#4765CB", width: 25 },
    labels: { fontWeight: "bold" }
  }}
  data={annualclientwisedatareverse}
  labelComponent={
    <VictoryLabel
    angle={360}
      dy={(d) => (d.y < 0 ? -15 : 15)}
      labelPlacement={(d) => (d.y < 0 ? "top" : "bottom")}
    />
  }
  labels={({ datum }) => [`${datum.x}`, ` ${datum.y}`]}
/>

</VictoryChart>
          
            </div>
        </div>
    ):null}    

{annualclient.length && annualclientwisedatareverse.length == 1 ?(
            <div class="row" style={{marginTop:"70px"}}>
            <div class="col">
            <VictoryChart horizontal
            containerComponent={<CustomContainer />}
              width={width}
            > 
            <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
                     <VictoryBar 
                            style={{ data: { fill: "#4765CB"} }} 
                            data={annualclientwisedata}
                            labels={({ datum }) => (`${datum.y}`)}
                            labelComponent={<VictoryLabel style={{fontSize:"15px",fontWeight: 'bold' }}/>}
                            alignment="middle"
                        /> 
                    </VictoryStack>
                    <VictoryAxis
                        style={{
                            axis: { stroke: "transparent" },
                            ticks: { stroke: "transparent" },
                            tickLabels: { fontSize: 17,fontWeight:"bold" }
                        }}
                        tickLabelComponent={<VictoryLabel x={60/2} />}
                    />
                </VictoryChart>

            </div>
        </div>
    ):null}   


 </div>
      </div>
           </Card.Body>
                    </Card>
                  </div> 
                </div>
             </div>
    
                <div class="col-lg-4 mt-1 px-2">
                    <div class="row" style={{height:50+'%'}}>
                    <div class="col mt-2"style={{height:100+'%'}} >
                    <div style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)',borderRadius:'10px',height:100+'%'}}>
  <div class="col">
    <div class="row">
      <div class="col-lg-5" style={{fontWeight:"500"}}>Notifications</div>
      {notifications.length > 0 && (
        <div class="col-lg-7">
          <button class="btn btn-sm btn-link text-muted" style={{fontWeight:"100"}} onClick={clearallnotification}>Clear All</button>
        </div>
      )}
    </div>
    {notifications.length === 0 ? (
      <div class="row">
        <div class="col mt-3">
          <img src={Notification} class="img-fluid" alt="Responsive image" />
        </div>
      </div>
    ) : (
      <div class="notifications-container">
        {notifications.map(notification => (
          <div class="notification">
            <div class="row">
            <div class="col-lg-9">
            <div class="notification-title" style={{ textAlign: "left", padding: "3px" }}>

  <button class="btn btn-link text-muted" style={{ fontSize: "8.8px", fontWeight: "bold" }} onClick={() => {ReqNum(notification?.subject.substring(0, notification?.subject.indexOf(':'))); ClearReqNum(notification?.notificationId)}}>
    {notification?.subject.substring(0, notification?.subject.indexOf(':'))}
  </button>
  {notification?.subject.substring(notification?.subject.indexOf(':') + 1)}
</div>
            </div>
            <div class="col-lg-3">
            <div class="btn btn-sm" onClick={() => handleClearNotification(notification?.notificationId)}>
             <BsCheck2All/> </div>
           </div> 
           </div>
          </div>
        ))}
      </div>
    )} 
  </div>
</div>
     </div>
             </div>
                    <div class="row mt-1"style={{height:50+'%'}}>
                      <div class="col" >
                        <div style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)'}}>
                      <DashTable/>  
                       </div>
                      </div>
                    </div>
                 </div>
            </div>
        </div>
            :
             <div className="welcomeMsg1">
                Hello <u><b> {user_name}</b></u>. Welcome to SAGE.
                <br/>Development is underway for your customized dashboard.
                <br/>Meanwhile, Kindly explore the Menu options available for you.
            </div>}
        </div>
    );

}

