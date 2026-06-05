import {React} from 'react'
import SageMenu from "../../Component/sageNMenu/sageMenu";
import Notification from '../../images/Notification.png';
// import Account from '../../images/Account.png';
import { VictoryBar,VictoryChart,VictoryStack,VictoryAxis,VictoryLabel} from 'victory';
import GaugeChart from 'react-gauge-chart';
import { ReactComponent as TargetIcon } from '../../images/target.svg';
import { ReactComponent as RevenueIcon } from '../../images/target vs revenue.svg';
import { ReactComponent as TechwiseIcon } from '../../images/target wise revenue.svg';
import { ReactComponent as ClientwiseIcon } from '../../images/clientwiserevenue.svg';
import {useState,useEffect} from 'react';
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






export default function Halfyearly() {
  
  const [quarterlyclient, setquarterlyclient] = useState([]);
  const [quarterlytargetvalue,setquarterlytarget] = useState('');
  const [halfyearlyvalue,sethalfyearlytarget] = useState('');
  const [annual,setannual] = useState('');
  const [quarterlytech,setquarterlytech] = useState([]);
  const [halfyearlyclient,sethalfyearlyclient] = useState([]);
  const [halfyearlytech,sethalfyearlytech] = useState([]);
  const [annualclient,setannualclient] = useState([]);
  const [annualtech,setannualtech] = useState([]);


 

  const handleChange = (event) => {
    let value = event.target.value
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


   function quarterlyclientwise(value){
        fetch(`http://localhost:8082/gktsage/dashBoard/customerRevenueByQuarter?quarter=${value}`,{
            headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          } 
        })
        .then(res => res.json())
        .then(response => {
            setquarterlyclient(response);        
             console.log("Quarterlyclientwise:", response);
        });
      }


     function quarterlytarget(value){
        axios.get(`http://localhost:8082/gktsage/dashBoard/salesTargetByQuarter?quarter=${value}`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          } 
        })
        .then(res => res.data)
        .then(target => {
         setquarterlytarget(target);
         console.log("QuarterlyTarget:", target);
        });
      }

function quarterlytechwise(value){
    axios.get(`http://localhost:8082/gktsage/dashBoard/technologyRevenueByQuarter?quarter=${value}`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        } 
      })
      .then(res => res.data)
      .then(target => {
        setquarterlytech(target);
       console.log("QuarterlyTechWise:", target);
      });
    }


function halfyearlytarget(value){
    axios.get(`http://localhost:8082/gktsage/dashBoard/salesTargetByHalfYear?halfYear=${value}`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        } 
      })
      .then(res => res.data)
      .then(target => {
       sethalfyearlytarget(target);
       console.log("HalfyearlyTarget:", target);
      });
    }

 function  halfyearlyclientwise(value){
    axios.get(`http://localhost:8082/gktsage/dashBoard/customerRevenueByHalfYear?halfYear=${value}`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        } 
      })
      .then(res => res.data)
      .then(target => {
       sethalfyearlyclient(target);
       console.log("HalfyearlyClientWise:", target);
      });
 }


 function  halfyearlytechwise(value){
    axios.get(`http://localhost:8082/gktsage/dashBoard/technologyRevenueByHalfYear?halfYear=${value}`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        } 
      })
      .then(res => res.data)
      .then(target => {
       sethalfyearlytech(target);
       console.log("HalfyearlyTechWise:", target);
      });
 }

 function annualtarget(){
    axios.get(`http://localhost:8082/gktsage/dashBoard/salesTargetByYear`,{
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      } 
    })
    .then(res => res.data)
    .then(target => {
     setannual(target);
     console.log("AnnualTarget:", target);
    });
  }

  function annualclientwise(){
    axios.get(`http://localhost:8082/gktsage/dashBoard/customerRevenueByYear`,{
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      } 
    })
    .then(res => res.data)
    .then(target => {
     setannualclient(target);
     console.log("AnnualClientWise:", target);
    });
  }


  function annualtechwise(){
    axios.get(`http://localhost:8082/gktsage/dashBoard/technologyRevenueByYear`,{
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      } 
    })
    .then(res => res.data)
    .then(target => {
     setannualtech(target);
     console.log("AnnualTechWise:", target);
    });
  }


const [notifications,setnotification] = useState([]);

useEffect(() => {
  if (typeof window !== 'undefined') {
    axios.get(`http://localhost:8082/gktsage/notification/getAllNotifications`,{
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


 const percentA = [
      (annual.revenue / annual.yearlyTarget)
  ]

  const percentH = [
    (halfyearlyvalue.revenue / halfyearlyvalue.halfYearlyTarget) 
  ]

  const percentQ = [
    (quarterlytargetvalue.revenue / quarterlytargetvalue.quarterlyTarget)
  ]

   const width = 500;
   const height = 420;

  const quarterlytechwisedata = quarterlytech && quarterlytech.map(item => {
      return {x: item.technology, y: item.revenue};
  });

  const annualTechData = annualtech && annualtech.map(item => {
    return {x:item.technology,y:item.revenue};
});

 const halftechwisedata =halfyearlytech && halfyearlytech.map(item=>{
    return {x:item.technology,y:item.revenue};
  });


  const quarterlyclientwisedata = quarterlyclient && quarterlyclient.map(item=>{
    return {x:item.customerName,y:item.revenue}
  })
  const halfyearlyclientwisedata = halfyearlyclient && halfyearlyclient.map(item=>{
    return {x:item.customerName,y:item.revenue}
  })
  const annualclientwisedata = annualclient && annualclient.map(item=>{
    return {x:item.customerName,y:item.revenue}
  })


  const [customerdetails, setcustomerdetails] = useState([]);

 
  
    useEffect(() => {
      if (typeof window !== 'undefined') {
        axios.get(`${window.baseUrl}customer/getCustomers`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
          .then(res => res.data)
          .then(customer => {
            setcustomerdetails(customer);
            console.log("Customer Details:", customer);
          })
      }
    }, [localStorage.getItem("token")]);
  
    const columns = [{
      field: 'cusName',
      headerName: 'Customer Name'
    }, {
      field: 'conPerName',
      headerName: 'Contact Name'
    }, {
      field: 'mobileNum',
      headerName: 'Mobile Number'
    }];

  const rowData = customerdetails.reduce((acc, cur) => {
     return [...acc, ...cur.contactPersonDetails.map((contact) => ({
        cusName: cur.cusName,
        conPerName: contact.conPerName,
        mobileNum: contact.mobileNum
}))];
    }, []);

    const CustomContainer = (props) => (
      <svg viewBox="0 0 380 390" {...props}/>
    ); 
    
    const quarterlytechwisedatareverse = quarterlytechwisedata && [...quarterlytechwisedata].reverse();   
    const halftechwisedatareverse = halftechwisedata && [...halftechwisedata] .reverse(); 
    const annualTechDatareverse = annualTechData && [...annualTechData].reverse();
    const quarterlyclientwisedatareverse = quarterlyclientwisedata && [...quarterlyclientwisedata].reverse();
    const halfyearlyclientwisedatareverse = halfyearlyclientwisedata && [...halfyearlyclientwisedata].reverse();
    const annualclientwisedatareverse = annualclientwisedata && [...annualclientwisedata].reverse();
return (
    <div>
    {/* <SageMenu/> */}
    <div class="container px-2 mt-1">
        <div class="row">
            <div class="col-lg-3">
                <div class="halfyearly">
                Dashboard 
                </div>
            </div>
            <div class="col-lg">
              <select class="dropdwn" onChange={handleChange}   style={{textAlign:"center"}} >
                <option value="">--Select--</option>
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
                      {quarterlytargetvalue.quarterlyTarget?<div class="col-target">{"₹"+quarterlytargetvalue.quarterlyTarget}</div>:null}
                      {halfyearlyvalue.halfYearlyTarget?<div class="col-target">{"₹"+halfyearlyvalue.halfYearlyTarget}</div>:null}
                      {annual.yearlyTarget?<div class="col-target">{"₹"+annual.yearlyTarget}</div>:null}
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
                    <div class="col-lg-6 ">


                    {quarterlytargetvalue.quarterlyTarget?
                  <div>
                   <GaugeChart 
                      nrOfLevels={10}
                      colors={["red","green","blue", "blue"]}
                      textColor={"black"} 
                      arcWidth={0.3}
                      percent={percentQ} 
                    /> 
                    <div style={{fontSize:"12px"}}>{quarterlytargetvalue.revenue}/{quarterlytargetvalue.quarterlyTarget}</div>
                    </div>: null}

                  {halfyearlyvalue.halfYearlyTarget?
                  <div>
                   <GaugeChart 
                      nrOfLevels={10}
                      colors={["red","green","blue", "blue"]}
                      textColor={"black"} 
                      arcWidth={0.3}
                      percent={percentH} 
                    /> 
                    <div style={{fontSize:"12px"}}>{halfyearlyvalue.revenue}/{halfyearlyvalue.halfYearlyTarget}</div>
                    </div>: null}


                    {annual.yearlyTarget?
                  <div>
                   <GaugeChart 
                      nrOfLevels={10}
                      colors={["red","green","blue", "blue"]}
                      textColor={"black"} 
                      arcWidth={0.3}
                      percent={percentA} 
                    /> 
                    <div style={{fontSize:"12px"}}>{annual.revenue}/{annual.yearlyTarget}</div>
                    </div>: null}

                    </div>
                    <div class="col-lg-6">
                    <div>

                    {/* <GaugeChart 
                      nrOfLevels={10}
                      colors={["red","green","blue", "blue"]}
                      textColor={"black"} 
                      arcWidth={0.3}
                      percent={0.00}
                    />
                    <div  style={{fontSize:"12px"}}>123/123</div> */}
                    </div>
                    </div>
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
                <Card.Body>
                <div class="row">
                        <div class="col">
                       <div className='cardbody'>
   {quarterlytech.length ? (
    <div class="row">
        <div class="col">
        <VictoryChart horizontal
       //  height={height}
         width={width}
         containerComponent={<CustomContainer />}
        // domainPadding={{x:[50,50],y: [50,50]}} 
        >
                <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
                    <VictoryBar 
                        style={{ data: { fill: "#4765CB"}}} 
                        data={quarterlytechwisedatareverse}
                        labels={({ datum }) => (`${Math.abs(datum.y)}`)}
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


{halftechwisedata.length ? (
    <div class="row">
        <div class="col">
       <VictoryChart horizontal
          width={width}
          containerComponent={<CustomContainer />}
      //   domainPadding={{x:[50,50],y: [20,20]}} 
        > 
        <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
                    <VictoryBar 
                        style={{ data: { fill: "#4765CB"} }} 
                        data={halftechwisedatareverse}
                        labels={({ datum }) => (`${Math.abs(datum.y)}`)}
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



 {annualTechData.length ? (
    <div class="row">
        <div class="col">
        <VictoryChart horizontal
       //  height={height}
       containerComponent={<CustomContainer />}
         width={width}
       //  domainPadding={{x:[50,50],y: [20,20]}} 
        >
        <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
                    <VictoryBar 
                        style={{ data: { fill: "#4765CB"} }} 
                        data={annualTechDatareverse}
                        labels={({ datum }) => (`${Math.abs(datum.y)}`)}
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


 </div>
   </div>
  </div>
 </Card.Body>
              </Card>
            </div>
                <div class="col-lg-6">
                <Card style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)',borderRadius:'10px'}} className="clientwisecard">
                    <div class="row mt-3 px-2">
                        <div class="col-lg-7" style={{fontWeight:"500"}}>Client wise Revenue</div>
                        <div class="col-lg-3"></div>
                        <div class="col-lg-2"><ClientwiseIcon/></div>
                    </div>
                <Card.Body >
                <div className='cardbody'>
   {quarterlyclient.length ? (
    <div class="row">
        <div class="col">
        <VictoryChart horizontal
       //  height={height}
         width={width}
         containerComponent={<CustomContainer />}
        domainPadding={{x:[50,50],y: [20,20]}} 
        >
        <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
                    <VictoryBar 
                        style={{ data: { fill: "#4765CB"} }} 
                        data={quarterlyclientwisedatareverse}
                        labels={({ datum }) => (`${Math.abs(datum.y)}`)}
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

    {halfyearlyclient.length ? (
    <div class="row">
        <div class="col">
        <VictoryChart horizontal
        //  height={height}
        containerComponent={<CustomContainer />}
          width={width}
        domainPadding={{x:[50,50],y: [20,20]}} 
        > 
        <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
                    <VictoryBar 
                        style={{ data: { fill: "#4765CB"} }} 
                        data={halfyearlyclientwisedatareverse}
                        labels={({ datum }) => (`${Math.abs(datum.y)}`)}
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

    {annualclient.length ? (
    <div class="row">
        <div class="col">
        <VictoryChart horizontal
       //  height={height}
         width={width}
         containerComponent={<CustomContainer />}
        domainPadding={{x:[50,50],y: [20,20]}} 
        >
        <VictoryStack style={{ data: { width: 35 }, labels: { fontSize: 15 }}}>
                    <VictoryBar 
                        style={{ data: { fill: "#4765CB"} }} 
                        data={annualclientwisedatareverse}
                        labels={({ datum }) => (`${Math.abs(datum.y)}`)}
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
                    </div>
      {/* <div class="notification">
         {notifications.map(notification => (
            <div key={notification.notificationId}>
            <div>{notification.subject}</div>
        </div>
      ))} 
    </div> */}
  <div class="notifications-container">
  {notifications.map(notification => (
    <div key={notification.notificationId} class="notification">
      <div class="notification-title">{notification.subject}</div>
    </div>
  ))} 
</div>

                    {/* <div class="row">
                        <div class="col mt-3">
                        <img src={Notification} class="img-fluid" alt="Responsive image" ></img>
                        </div>
                    </div> */}
                     </div>
                    </div>
                    </div>
                </div>
                <div class="row mt-1"style={{height:50+'%'}}>
                  <div class="col">
                  <div style={{ boxShadow: '2px 2px 5px 0px rgba(0, 0, 0, 0.25), -2px -2px 5px 0px rgba(0, 0, 0, 0.25)',borderRadius:'10px'}} class="accountcard">
                  <div class="row mt-3">
                        <div class="col-lg-4" style={{fontWeight:"500"}}>Account</div>
                    </div>
                 <div class="row mt-2 px-1">
                       <div>
                        <div className="ag-theme-alpine" style={{ height: '128px'}}>
                             <AgGridReact
                              rowData={rowData}
                              columnDefs={columns}
                              paginationPageSize={2}
                              >
                              </AgGridReact>
                      </div>
                      </div>
                    </div> 

          {/* <div class="row">
                    <div class="col mt-5">
                        <img src={Account} class="img-fluid" alt="Responsive image"></img>
                    </div>
                    </div>
                    <div class="row">
                        <div class="col">
                            No Data Available
                        </div>
                    </div> */}
                  </div>
                  </div>
                </div>
             </div>
        </div>
    </div>
 </div>
   )
}


