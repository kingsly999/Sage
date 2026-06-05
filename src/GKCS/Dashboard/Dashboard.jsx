import React, { useEffect, useState } from 'react';
import { ProgressBar } from 'react-bootstrap';
import axios from 'axios';
import Card from 'react-bootstrap/Card';
import './Dashboard.css';
import { VictoryBar, VictoryChart, VictoryAxis, VictoryTheme, VictoryLabel, VictoryArea } from 'victory';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Calendar } from 'primereact/calendar';
import 'primereact/resources/themes/saga-blue/theme.css'; // or your preferred theme
import 'primereact/resources/primereact.min.css'; // core css
//import 'primeicons/primeicons.css'; // icons
import { Button } from 'primereact/button';

const LeadScoreTable = () => {

  const [leaddata, setleaddata] = useState([]);
  const [leaddata1, setleaddata1] = useState([]);
  const userId = localStorage.getItem("user_id");
  const [reportees, setReportees] = useState([]);
  const [ownerId, setOwnerId] = useState(localStorage.getItem("user_id"));
  const user_authority = localStorage.getItem('user_authority');
  const userName = localStorage.getItem("user_name");
  const [loginDetails, setLoginDetails] = useState([]);
  const [activityDetails, setActivityDetails] = useState([]);
  const [today,setToday] = useState(0);
  const [view,setView] = useState(1);
  const [label, setLabel] = useState('Today'); // Initial label is 'Today'
  
 
  const tickFormat = (t) => {  
    if (t >= 2) {    
      return Math.floor(t); // Display as whole number  
      }
      // if (Math.abs(t) < 1) {    return t.toFixed(1); // Display with two decimal places  
      //   }
    //   if (Math.abs(t) < 1e-10) {    
    // return '0.0'; // Display as zero for very small values  
    // }  // Scale the value by multiplying by 1e10 to get the desired output  
    return t .toFixed(1);
  }; 


  const [value, setValue] = useState('1');
  const [dates,setDates] = useState(null);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  
  useEffect(() => {
    user_authority.includes(11) &&
      axios.get(`${window.baseUrl}user/get/reportees`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }).then((res) => {
        setReportees(res.data);
      });

  }, []);

 

  

  function getCurrentMonthDates() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = now;
  
    return {
      startOfMonth: startOfMonth.toISOString().split('T')[0], // format: YYYY-MM-DD
      endOfMonth: endOfMonth.toISOString().split('T')[0], // format: YYYY-MM-DD
    };
  }
  
  function handleButtonClick1() {
    const { startOfMonth, endOfMonth } = getCurrentMonthDates();
     // replace with actual ownerId
  
     axios.get(`${window.baseUrl}user/get/loginActivity/${startOfMonth}&${endOfMonth}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
    .then((res) => {
      setLoginDetails(res.data);
    })
    .catch((error) => {
      console.error("There was an error fetching the data!", error);
    });

    axios.get(`${window.baseUrl}dashBoard/leads/newLeads/${ownerId}?dates=${startOfMonth},${endOfMonth}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
    .then((res) => {
      setleaddata(res.data);
    })
    .catch((error) => {
      console.error("There was an error fetching the data!", error);
    });
    axios.get(`${window.baseUrl}dashBoard/leads/funnel/${ownerId}?dates=${startOfMonth},${endOfMonth}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        setleaddata1(res.data);
      });
      //setDates('');
      setToday(1);
      setLabel("This Month");
      setView(0);
  }

  function handleClick() {
    
    const currentDate = new Date();
    const formattedDate = currentDate.toISOString().split('T')[0];
  
    axios.get(`${window.baseUrl}dashBoard/leads/newLeads/${ownerId}?dates=${formattedDate},${formattedDate}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        setleaddata(res.data);
      });

      axios.get(`${window.baseUrl}user/get/loginActivity/${formattedDate}&${formattedDate}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
        .then((res) => {
          setLoginDetails(res.data);
        });

  axios.get(`${window.baseUrl}dashBoard/leads/funnel/${ownerId}?dates=${formattedDate},${formattedDate}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  })
    .then((res) => {
      setleaddata1(res.data);
    });
    setView(1);
    setLabel('Today')
  };

  
  

  const handleButtonClick = (e) => {
    
    // setOwnerId(e.target.value);
    if (dates) {
     
     const [startDate, endDate] = dates;
      const formattedStart = startDate.toLocaleString('en-CA');
      const [date1] = formattedStart.split(',');
      const formattedStartDate = date1.trim();
      const formattedEnd = endDate.toLocaleString('en-CA');
      const [date2] = formattedEnd.split(',');
      const formattedEndDate = date2.trim();
      
      function formatDate(originalDate) {
        const date = new Date(originalDate); // Create a Date object from the original date string
        const day = String(date.getDate()).padStart(2, '0'); // Get the day and pad with leading zero if needed
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Get the month (0-indexed) and pad with leading zero
        const year = date.getFullYear(); // Get the full year
      
        return `${day}-${month}-${year}`; // Return the formatted date
      }
      
      
      // You can make your API request or logic here
      console.log('Selected date range:', formattedStartDate, 'to', formattedEndDate);

      // Example API call (modify based on your backend endpoint)
      axios.get(`${window.baseUrl}dashBoard/leads/newLeads/${ownerId}?dates=${formattedStartDate},${formattedEndDate}`,{
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
        .then((res) => {
          setleaddata(res.data);
        })

        axios.get(`${window.baseUrl}user/get/loginActivity/${formattedStartDate}&${formattedEndDate}`,{
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
          .then((res) => {
            setLoginDetails(res.data);
          })

        axios.get(`${window.baseUrl}dashBoard/leads/funnel/${ownerId}?dates=${formattedStartDate},${formattedEndDate}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
          .then((res) => {
            setleaddata1(res.data);
          });
          //setDates('');
          setToday(1);
          const newFormattedDate = formatDate(formattedStartDate);
          const newFormattedDate1= formatDate(formattedEndDate);
          setLabel(`${newFormattedDate} to ${newFormattedDate1}`);
          
    } else {
      console.log('No date range selected.');
    }
    
  };


  useEffect(()=>{
    
    const currentDate = new Date();
    const formattedDate = currentDate.toISOString().split('T')[0];

    axios.get(`${window.baseUrl}user/get/loginActivity/${formattedDate}&${formattedDate}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => setLoginDetails(res.data));
      console.log(loginDetails);
      

  },[ownerId]);

  useEffect(() => {
    
    const currentDate = new Date();
    const formattedDate = currentDate.toISOString().split('T')[0];

    axios.get(`${window.baseUrl}dashBoard/leads/newLeads/${ownerId}?dates=${formattedDate},${formattedDate}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        setleaddata(res.data);
      });


  }, []);
  // useEffect(() => {
  //    axios.get(`${window.baseUrl}dashBoard/leads/newLeads/${ownerId}`, {
  //     headers: {
  //       Authorization: `Bearer ${localStorage.getItem("token")}`,
  //     },
  //   })
  //     .then((res) => {
  //       setleaddata(res.data);
  //     });


  // }, []);
  useEffect(() => {
    const currentDate = new Date();
    const formattedDate = currentDate.toISOString().split('T')[0];

    axios.get(`${window.baseUrl}dashBoard/leads/funnel/${ownerId}?dates=${formattedDate},${formattedDate}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        setleaddata1(res.data);
      });
  }, []);

  // const transformedData = leaddata1.map((data) => ({  
  //   lead_stage: data.lead_stage === 'Closed Won' ? 'Won' : data.lead_stage,  
  //   value: data.value,}));

  const handleOnChange = (e) => {
    var id = e.target.value
    setOwnerId(e.target.value);
    const currentDate = new Date();
    const formattedDate = currentDate.toISOString().split('T')[0];

    axios.get(`${window.baseUrl}dashBoard/leads/funnel/${id}?dates=${formattedDate},${formattedDate}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        setleaddata1(res.data);
      });
    axios.get(`${window.baseUrl}dashBoard/leads/newLeads/${id}?dates=${formattedDate},${formattedDate}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        setleaddata(res.data);
      });

  }
  return (
    <div className='container-fluid '>
      <div className='row mt-2'>
      
        {user_authority.includes(11) &&
          <>
          <div className='col-6'>
          <div className='row'>
          
            <div className='col col-md-5 mt-3' style={{ textAlign: "start" }}><span style={{ color: "#4765CB", fontWeight: "bolder", fontSize: "20px" }}>Sales User Dashboard</span></div>
           
            <div className='col col-md-3 mt-3'>
            
             <Button
              className="cusssupdate1"
              type="submit"
              style={{padding:"2px 12px",borderRadius:'7px'}}
              onClick={handleButtonClick1}
              
              >
             This Month
            </Button>
            
            </div>
            <div className='col col-md-3 mt-3' style={{textAlign:'end'}}>
            {today === 1 ? (
             <Button
              className="cusssupdate1"
              type="submit"
              style={{padding:"2px 12px",borderRadius:'7px'}}
              onClick={handleClick}
              
              >
            Today
            </Button>
            ):null}
            </div>
            </div>
            </div>
            
            <div className='col-6' style={{textAlign : 'justify'}}>
            <div className='row'>
            <div className='col col-md-5 mt-2'>
            <Calendar value={dates} onChange={(e) => setDates(e.value)} selectionMode="range" readOnlyInput hideOnRangeSelection dateFormat="dd/mm/yy" placeholder="Select a date range" style={{borderRadius:'2px'}}
            />
            </div>
            <div className='col col-md-3 mt-3'>
           
            <Button
              className="cussupdate12"
              type="submit"
              style={{padding:"2px 12px",borderRadius:'7px'}}
              onClick={handleButtonClick}
              >
             Get Data
            </Button>
            </div>
            <div className='col col-md-4 form'>
              <label className="text" style={{ color: "#4765CB" }}>Reportees</label>
              <select value={ownerId} onChange={e => handleOnChange(e)} style={{ backgroundColor: "transparent", color: "#4765CB", borderColor: "#4765CB", borderWidth: "1.5px", fontWeight: "bold", borderRadius: "5px", fontSize: "0.75rem", padding: "4px 10px" }}>
                <option value={""} hidden></option>
                <option style={{ fontWeight: "bold" }} value={userId}>{userId + " " + userName}</option>
                {reportees.map((reportee, id) =>
                  <option style={{ fontWeight: "bold" }} value={reportee.employeeId}>{reportee.employeeId + " " + reportee.userName}</option>
                )}
              </select>
            </div> 
            </div>
            </div></>}
            
      </div>
      
      <div className='row mt-2 p-1' style={{ columnGap: "20px" }}>
        {/* <div className='col col-md-1'></div> */}
        <div className='col col-md-6' style={{ position: "relative", height: "36vh", borderRadius: "2px", backgroundColor: "rgb(245 245 245)" }}>


          <div className='row' style={{ backgroundColor: "#4765CB", textAlign: "start", color: "white" }}>
          <div className='col col-md-8' style={{ textAlign: "start" }}>My Lead Growth</div>
          <div className='col col-md-4'>{label}{/* Change label based on state */}</div>
          </div>
          <div className='row' >
            <div className='col' >
              <VictoryChart
                domainPadding={12}
                // theme={VictoryTheme.material}
                height={400}
                width={1250}

              >
                <VictoryAxis
                  tickValues={leaddata1.map((d) => d.lead_stage ==='Closed Won' ? 'Won' : d.lead_stage ==='Closed Lost'? 'Lost' : d.lead_stage === 'New Lead'?'New' : d.lead_stage)}
                  //tickValues = {leaddata1.map((d) => d.lead_stage === 'Closed Won' ? 'Won' : d.lead_stage)}

                  // tickLabelAngle={0}
                  // tickLabelPlacement="end"
                  style={{
                    tickLabels: { fill: '#4765CB', fontSize: 30 }
                  }}
                />

                <VictoryAxis
                  dependentAxis
                  tickFormat={(tickFormat)}
                  style={{
                    tickLabels: { fill: '#4765CB', fontSize: 28, fontFamily: "monospace" } // Set the color of the tick labels to white
                  }}
                />

                <VictoryArea
                  interpolation="monotoneX"
                  data={leaddata1.map((d) => ({
                    ...d,
                    lead_stage: d.lead_stage === 'Closed Won' ? 'Won' : d.lead_stage === 'Closed Lost' ? 'Lost' : d.lead_stage === 'New Lead'?'New' : d.lead_stage
                  }))}
          
                  x="lead_stage"
                  y="lead_count"
                  labels={({ datum }) => ` ${datum.lead_count}`}
                  style={{
                    data: { fill: '#4765CB' },
                  }}
                  labelComponent={
                    <VictoryLabel
                      style={[
                        { fill: "#4765CB", fontSize: 30, fontFamily: "monospace" },
                      ]}
                    />
                  }
                />

              </VictoryChart></div></div>


        </div>

        {user_authority.includes(11) && <div className='col col-md-5'>
          <div className='row' style={{ backgroundColor: "#4765CB", color: "white" }}>
          <div className='col col-md-10' style={{ textAlign: "start" }}>Activity Logs</div>
          

          
        </div>
        <div className='row' style={{ height: "31vh", borderRadius: "2px", backgroundColor: "rgb(245 245 245)", scrollbarWidth: "thin", overflowY: "scroll" }}>
            <div className='col'>
              <table className="table" style={{ borderColor: "black", width: "100%", borderCollapse: "collapse" }}>
                <thead style={{ position: "sticky", top: 0, backgroundColor: "rgb(240 240 240)" }}>
                  <tr>
                    <th>User Name</th>
                    <th>Activity Count</th>
                    <th>Date</th>
                    <th>Time Spent</th>
                   
                  </tr>
                </thead>
                <tbody>
                
                  {loginDetails.map((val) => (
                    <tr >
                      <td style={{textAlign:"left"}}>{val.user_name}</td>
                      <td>{val.activity_count }</td>
                      <td>{new Date(val.actvy_current_date).toDateString()}</td>
                      <td>{val.duration+" Sec"}</td>
                    </tr>

                  ))}
                </tbody>
              </table></div>
          </div>
        </div> }
      </div>
      <div className='row mt-2 p-1' style={{ columnGap: "20px" }}>
        {/* <div className='col col-md-1'></div> */}
        <div className='col col-md-5'>
          <div className='row' style={{ backgroundColor: "#4765CB", color: "white" }}>
            <div className='col col-md-7' style={{ textAlign: "start" }}>My New Leads</div>
            <div className='col col-md-5'>{label} {/* Change label based on state */}</div>
          </div>
          <div className='row' style={{ height: "31vh", borderRadius: "2px", backgroundColor: "rgb(245 245 245)", scrollbarWidth: "thin", overflowY: "scroll" }}>
            <div className='col'>
              <table className="table" style={{ borderColor: "black", width: "100%", borderCollapse: "collapse" }}>
                <thead style={{ position: "sticky", top: 0, backgroundColor: "rgb(240 240 240)" }}>
                  <tr>
                    <th>Name</th>
                    <th>Lead Quality</th>
                    <th>Lead Source</th>
                    
                  </tr>
                </thead>
                <tbody>
                  {leaddata.map((lead, index) => (
                    <tr key={index}>
                      <td style={{ color: "#4765CB", fontWeight: "bolder", textAlign: "left" }}>{lead.firstName + " " + lead.lastName}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <ProgressBar now={lead.leads[0].leadQuality * 20} style={{ flex: '75%' }} />
                          <span style={{ flex: '25%', paddingLeft: '5px', color: "#4765CB", fontFamily: "monospace", fontWeight: "bolder" }}>{lead.leads[0].leadQuality}</span>
                        </div>
                      </td>
                      <td style={{ color: "#4765CB", fontWeight: "bolder" }}>{lead.leads[0].leadSource}</td>
                    </tr>
                  ))}
                </tbody>
              </table></div>
          </div>
        </div>

        <div className='col col-md-6' style={{ position: "relative", height: "35vh", borderRadius: "2px", backgroundColor: "rgb(245 245 245)" }}>

          <div className='row' style={{ backgroundColor: "#4765CB", textAlign: "start", color: "white" }}><span>My Lead Funnel</span></div>
          <div className='row' >
            <div className='col' >
              <VictoryChart
                domainPadding={15}
                //   theme={VictoryTheme.material}
                height={390}
                width={1000}

              >
                <VictoryAxis
                  //tickValues={leaddata1.map((d) => d.lead_stage)}
                  tickValues={leaddata1.map((d) => d.lead_stage ==='Closed Won' ? 'Won' : d.lead_stage ==='Closed Lost'? 'Lost' : d.lead_stage === 'New Lead'?'New' : d.lead_stage)}
                  // tickLabelAngle={0}
                  // tickLabelPlacement="end"
                  style={{
                    tickLabels: { fill: '#4765CB', fontSize: 30 } // Set the color of the tick labels to white
                  }}
                />

                <VictoryAxis
                  dependentAxis
                 // tickFormat={(x) => (x === 0 ? '0' : x.toFixed(1))}
                 tickFormat={(tickFormat)}
                  style={{
                    tickLabels: { fill: '#4765CB', fontSize: 28, fontFamily: "monospace" } // Set the color of the tick labels to white
                  }}
                />
                <VictoryBar horizontal
                 // data={leaddata1}
                 data={leaddata1.map((d) => ({
                  ...d,
                  lead_stage: d.lead_stage === 'Closed Won' ? 'Won' : d.lead_stage === 'Closed Lost' ? 'Lost' : d.lead_stage === 'New Lead'?'New' : d.lead_stage
                }))}
                  x="lead_stage"
                  y="lead_count"
                  labels={({ datum }) => ` ${datum.lead_count}`}
                  style={{
                    data: { fill: '#4765CB' },
                  }}
                  labelComponent={
                    <VictoryLabel
                      style={[
                        { fill: "#4765CB", fontSize: 30, fontFamily: "monospace" },
                      ]}
                    />
                  }
                />

              </VictoryChart></div></div>
        </div>
      </div>
    </div>
  );
};

export default LeadScoreTable;


//