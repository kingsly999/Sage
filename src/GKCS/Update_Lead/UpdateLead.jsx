import React, { useEffect, useState, useRef, useMemo } from "react";
// import logo from "../Iamges/GK cloud solution 2 (1).png";
import { HiOutlineLogout } from "react-icons/hi";
import { PiUserListFill } from "react-icons/pi";
import { FaRegUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { BsBuildingsFill } from "react-icons/bs";
import { FaPhoneAlt } from "react-icons/fa";
import { LuCalendarPlus } from "react-icons/lu";
import { PiNotePencilBold } from "react-icons/pi";
import { BiTask } from "react-icons/bi";
import { MdPointOfSale } from "react-icons/md";
import { FaAngleDown } from "react-icons/fa6";
import { AiFillEdit } from "react-icons/ai";
import { Modal } from "react-bootstrap";
import { IoMdArrowBack } from "react-icons/io";
import { TiUserAdd } from "react-icons/ti";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { DeleteOutline } from "@material-ui/icons";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import "./UpdateLead.css";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { IoMdAttach } from "react-icons/io";
import OpportunityImg from "./opportunity.png";
import Activity from "../ButtonComponents/Activity";
import Note from "../ButtonComponents/Note";
import FollowUp from "../ButtonComponents/FollowUp";
import Opportunity from "../ButtonComponents/Opportunity";
import UpdateLeadDetails from "../ButtonComponents/UpdateLeadDetails";
import SalesActivity from "../ButtonComponents/SalesActivity";
import SendEmail from "../ButtonComponents/SendEmail";
import AddToList from "../ButtonComponents/AddToList";
import Activity1 from "../ButtonComponents/Activity";
const UpdateLead = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [showModal1, setShowModal1] = useState(false);
  const handleCloseModal = () => {
    setShowModal(false);
    setToggle(false);
  };
  const handleShowModal = () => setShowModal(true);
  const handleShowModal1 = () => setShowModal1(true);
  const handleCloseModal1 = () => setShowModal1(false);
  const [toggle, setToggle] = useState(false);
  const leadId = localStorage.getItem("leadId");
  const [leadData, setLeadData] = useState();
  const userName = localStorage.getItem("user_name");
  const userId = localStorage.getItem("user_id");
  const user_authority = localStorage.getItem("user_authority");
  const [reportees, setReportees] = useState([]);
  const [ownerId, setOwnerId] = useState();
  const [leadActions, setLeadActions] = useState([
   
    "Change Stage",
    "Share Via Email",
  ]);
  const [prospectId, setProspectId] = useState();
  const [activities, setActivities] = useState([]);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [showOpportunityModal, setShowOpportunityModal] = useState(false);
  const [leadNumber, setLeadNumber] = useState("");
  const [listOfNotes, setListOfNotes] = useState([]);
  const[changeLeadStage,setChangeLeadStage] = useState(false);
  const[leadStage,setLeadStage] = useState();
  const[showSalesActivityModal,setShowSalesActivityModal] = useState(false);
  const[showSendEmail,setShowSendEmail] = useState(false);
  const[showAddToList,setShowAddToList] = useState(false);
  const [returnedId,setReturnedId] = useState();


  function getListOfNotes(leadNumber) {
    axios.get(`${window.baseUrl}Note/getNote/leadNumber/${leadNumber}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => {
        setListOfNotes(res.data);
      })
  }

  function getActivity(leadProspectId) {
    axios
      .get(`${window.baseUrl}customer/lead/lastActivities/${leadProspectId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setActivities(res.data);  
      });
  }


  function storeActivityLog(LeadNumber){
    const newLeadData = {
      leadId :leadId,
      leadNumber:LeadNumber
      
    }; 
 
axios.post(`${window.baseUrl}activityLog/storeActivityLog`,newLeadData,{
headers: {
Authorization: `Bearer ${localStorage.getItem("token")}`,
},
})
.then((postRes) => {
      setReturnedId(postRes.data.id);// Handle success scenarios here, e.g., updating the UI or state
})
.catch((error) => {
       console.error("Error:", error);
        // Handle error scenarios here, e.g., showing a notification
     });
  }

 console.log(returnedId);
 
 
  

  async function getleadDetails(){
    await axios
    .get(`${window.baseUrl}customer/leads/id/${leadId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
    .then((res) => {
      if (res.data.leads && res.data.leads.length > 0) {
      setLeadData(res.data);
      //setOwnerId(res.data.leads[0].ownerId);
      
      setProspectId(res.data.leads[0].prospectId);
      setLeadNumber(res.data.leads[0].leadNumber);
      getActivity(res.data.leads[0].prospectId);
      getListOfNotes(res.data.leads[0].leadNumber);
      storeActivityLog(res.data.leads[0].leadNumber)
      getPaymentActivityDetails(res.data.leads[0].prospectId);
      //setLeadNumber(prev => res.data.leads[0].leadNumber);
      if((res.data.leads[0].ownerId === userId) && !leadActions.includes("Add to list")){
        leadActions.push( "Add to list");
      }
      else{
      setLeadData(res.data);
      setOwnerId(res.data.leads[0].ownerId);
      setProspectId(res.data.leads[0].prospectId);
      setLeadNumber(res.data.leads[0].leadNumber);
      getActivity(res.data.leads[0].prospectId);
      storeActivityLog(res.data.leads[0].leadNumber)
      getListOfNotes(res.data.leads[0].leadNumber);
      getPaymentActivityDetails(res.data.leads[0].prospectId);
      if((res.data.leads[0].ownerId === userId) && !leadActions.includes("Add to list")){
        leadActions.push( "Add to list");
      }
      }
    }
    });

    
    

  }
  // function getLeadDetails() {
  //   axios
  //     .get(`${window.baseUrl}customer/leads/id/${leadId}`, {
  //       headers: {
  //         Authorization: `Bearer ${localStorage.getItem("token")}`,
  //       },
  //     })
  //     .then((res) => {
  //       if (res.data.leads && res.data.leads.length > 0) {
  //         const lead = res.data.leads[0];
  
  //         // Set lead data and related information
  //         setLeadData(res.data);
  //         setOwnerId(lead.ownerId);
  //         setProspectId(lead.prospectId);
  //         setLeadNumber(lead.leadNumber);
  
  //         // Fetch additional data
  //         getActivity(lead.prospectId);
  //         getListOfNotes(lead.leadNumber);
  //         getPaymentActivityDetails(lead.prospectId);
  
  //         // Manage lead actions
  //         if (lead.ownerId === userId && !leadActions.includes("Add to list")) {
  //           leadActions.push("Add to list");
  //         }
  
  //         // Example of data to post
  //         const newLeadData = {
  //           leadId :leadId
  //           leadNumber: leadNumber,
  //         };
  
  //         // POST request to add new lead data
  //         return axios.post(`${window.baseUrl}activityLog/storeActivityLog`, newLeadData, {
  //           headers: {
  //             Authorization: `Bearer ${localStorage.getItem("token")}`,
  //             'Content-Type': 'application/json',
  //           },
  //         });
  //       }
  //     })
  //     .then((postRes) => {
  //       console.log("Lead data posted successfully:", postRes.data);
  //       // Handle success scenarios here, e.g., updating the UI or state
  //     })
  //     .catch((error) => {
  //       console.error("Error:", error);
  //       // Handle error scenarios here, e.g., showing a notification
  //     });
  // }
  function getPaymentActivityDetails(prospectId){
    axios.get(`${window.baseUrl}salesactivity/getrecordsbyprospectid/${prospectId}`)
    .then((res)=>{
      setPaymentActivityRowData(res.data);
    })
  }

  function getFollowUpDetails(){
    fetch(`${window.baseUrl}followUp/getToDoTasks`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((records) => {
        setRowData(records);
      });
  }



  useEffect(() => {

    if(user_authority.includes(11) && !(leadActions.includes("Clone" || "Delete"))){
      leadActions.push("Clone");
      leadActions.push("Delete");
    }
    getleadDetails();

  }, []);


  useEffect(() => {
    user_authority.includes(11) &&
      axios
        .get(`${window.baseUrl}user/get/reportees`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
        .then((res) => {
          setReportees(res.data);
        });
  }, []);

  const handleLeadActionsChange = (e) => {
      if(e.target.value === "Change Stage"){
          setShowActivityModal(true);
          setChangeLeadStage(true);
      }
      if(e.target.value === "Add to list"){
        setShowAddToList(true);
      }
      setLeadStage("");
  }

  const handleUpdate = (e) => {
    e.preventDefault();
    let leadDataObj = { ...leadData };
    leadDataObj.leads[0].ownerId = ownerId;
    setLeadData(leadDataObj);
    console.log(leadData);
    const formData = new FormData();
    formData.append("csLead", JSON.stringify(leadData));

    axios
      .post(`${window.baseUrl}customer/updateLead`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        if (res.status === 200) {
          toast.success("Lead Updated Succesfully");
          setTimeout(() => {
            window.location.reload();
          }, 5000);

          // navigate("/leadList")
        }
        console.log(res.data);
      });
  };

  const [activityFilter, setActivityFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  // Sample data
  const data = [
    { id: 1, activity: "Type A", date: "2024-04-30" },
    { id: 2, activity: "Type B", date: "2024-04-29" },
    { id: 3, activity: "Type A", date: "2024-04-19" },
    // Add more data...
  ];

  // Filtered data based on selected filters, sorted by date
  const filteredData = data
    .filter((item) => {
      let isActivityMatch = true;
      let isDateMatch = true;

      if (activityFilter && item.activity !== activityFilter) {
        isActivityMatch = false;
      }

      if (dateFilter) {
        const today = new Date();
        const itemDate = new Date(item.date);
        const diffTime = Math.abs(today - itemDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        switch (dateFilter) {
          case "today":
            isDateMatch = diffDays === 1;
            break;
          case "yesterday":
            isDateMatch = diffDays === 1;
            break;
          case "lastMonth":
            isDateMatch = diffDays <= 30;
            break;
          // Add more cases as needed...
          default:
            isDateMatch = true;
            break;
        }
      }

      return isActivityMatch && isDateMatch;
    })
    .sort((a, b) => {
      // Sort by date in descending order (recent dates first)
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateB - dateA;
    });

  const gridRef = useRef();
  const defaultColDef = useMemo(() => {
    return {
      flex: 1,
      minWidth: 100,
      editable: false,
      resizable: true,
    };
  }, []);

  useEffect(() => {
    getFollowUpDetails();
  }, []);

  // const deletedata =()=>{
  //  {onRowClicked}
  // }

  const token = localStorage.getItem("token");

  const requestOptions = {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  };

  const onRowClicked = (params) => {
    const { data } = params;
    const jsonData = {
      taskId: data.taskId,
      status: "completed",
    };
    const id = toast.loading("Please wait...", {});

    axios
      .post(
        `${window.baseUrl}followUp/registerFollowUp`,
        jsonData,
        requestOptions
      )
      .then((response) => {
        console.log("Response:", response.data);
        toast.update(id, {
          render: "Remainder Removed:Sucessfull!",
          type: "success",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
        setTimeout(() => {
          window.location.reload(false);
        }, 3000);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  function ActionCellRenderer(params) {
    return (
      <div>
        <DeleteOutline
          onClick={() => onRowClicked(params)}
          style={{ cursor: "pointer" }}
        />
      </div>
    );
  }

 function handleNotesFileDownload(note){
      window.open(`${window.baseUrl}Note/download/oneDrive/certs/${note.fileName}`,{
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
  }

  const[paymentActivtyRowData,setPaymentActivityRowData] = useState([]);
  const[paymentActivityColumnDefs,setPaymentActivityColumnDefs] = useState([
    { headerName: "Transaction Id", field: "transactionId" },
    { headerName: "Program", field: "program" },
    { headerName: "Payment Mode", field: "paymentMode" },
    { headerName: "Order Value", field: "orderValue" },
    { headerName: "Payment Date", field: "date" },
    { headerName: "FileName", field: "fileName" },
  ])

  const [rowData, setRowData] = useState([]);
  const [columnDefs, setColumnDefs] = useState([
    { headerName: "Content", field: "content" },
    { headerName: "Remind On", field: "reminderDateTime" },
    { headerName: "Action", field: "action", cellRenderer: ActionCellRenderer },
  ]);

  function leadDetailsTab() {
    return (
      <div
        className="row "
        style={{
          backgroundColor: "white",
          borderRadius: "5px",
          border: "1.5px solid rgba(0, 0, 0, 0.1)",
          marginLeft: "-8px",
          height: "67vh",
          overflowY:"scroll",
          scrollbarWidth:"thin"
        }}
      >
        <div className="col">
          
          <div className="row mt-2 mb-2">
            <div className="col-6" style={{textAlign:"start"}}><b style={{ fontSize: "x-large" }}>Lead details</b></div>
            {user_authority.includes(11) && <div className="col-6" style={{textAlign:"right"}}><button
                    type="button"
                    className="btn btn-sm"
                    title="edit"
                    style={{ border: "none" }}
                    onClick={handleShowModal} 
                  >
                    <AiFillEdit />
                  </button> </div> }
            <hr />
          </div>
          
          <div className="row">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Lead Number
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.leads[0].prospectId || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Lead Stage
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.leads[0].leadStage || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              First Name
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.firstName || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Last Name
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.lastName || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Email
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.emailId || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Phone Number
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.phNumber || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Company
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.companyName || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Alt Email
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.altEmailId || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Alt Phone Number
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.altPhNumber || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Domain
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.domain || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Department
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.dept || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Languages Known
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.languages || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Lead Source
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.leads[0].leadSource || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Programs Interested
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.prgsInrstd || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              City
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.city || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              State
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.state || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Country
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.country || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Created On
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {new Date(leadData?.leads[0].createdDateTime).toLocaleString() || "-"}
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-6 col-md-3" style={{ textAlign: "start" }}>
              Created By
            </div>
            <div className="col-6 col-md-8" style={{ textAlign: "start" }}>
              {leadData?.leads[0].createdBy || "-"}
            </div>
          </div>
        </div>
      </div>
    );
  }

  function ActivityTab() {
    return (
      <div
        className="row mt-2"
        style={{
          backgroundColor: "white",
          borderRadius: "5px",
          border: "1.5px solid rgba(0, 0, 0, 0.1)",
          marginLeft: "-8px",
          height: "67vh",
          overflowY:"scroll",
          scrollbarWidth:"thin"
        }}
      >
        <div className="col">
          {activities.map((activity) => {
            const [hours, minutes] = activity.creationTime.split(":");

            // Convert hours to 12-hour format
            const ampm = hours >= 12 ? "PM" : "AM";
            const formattedHours = hours % 12 || 12;

            // Construct the formatted time string
            const formattedTime = `${formattedHours}:${minutes} ${ampm}`;
            return (
              <div
                className="row"
                style={{
                  // borderBottom: "1px solid lightGray",
                  padding: "5px",
                  display: "flex",
                  alignItems: "center",
                  fontFamily: "serif",
                }}
              >
                <div className="col-3 col-md-2">
                  <div className="row">
                    <span>
                      {`${new Date(activity.creationDate).getDate()} ${months[new Date(activity.creationDate).getMonth()]
                        }`}
                    </span>
                  </div>
                  <div className="row">
                    <span style={{ fontSize: "12px" }}>{formattedTime}</span>
                  </div>
                  {/* {new Date(activity.creationDate).toLocaleDateString()}   */}
                </div>
                <div className="col-9 col-md-10" style={{ textAlign: "start" }}>
                  <span style={{ color: "#3dc3ed" }}>
                    {activity.actvtyType}
                  </span>{" "}
                  by {activity.actvtyBy}. {activity.actvtyCmnt}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  function NotesTab() {

    return (
      <div className="row" style={{ backgroundColor: "white", height: "67vh",overflowY:"scroll",scrollbarWidth:"thin" }}>
        <div className="col">
          <div className="row mt-3" style={{ textAlign: "start" }}>
            <h4>Notes</h4>
            <hr style={{width:"95%",marginLeft:"1rem"}} />
          </div>

          <div className="row">
            <div className="col">
              {
                listOfNotes.map((note) =>
                  <div className="row mb-3" style={{ textAlign: "start" }}>
                    <div className="col-12"><span style={{color:"dimgray"}}>{`Created by ${note.createdBy} on ${new Date(note.creationDateTime).toLocaleString()}`}</span></div>
                    <div className="col-11">
                    <div className="row" style={{ border: "2px solid lightGray", padding: "10px",marginLeft:"0.1rem",borderRadius:"5px",backgroundColor:"#d3d3d326" }}>
                      <div className="row">{note.description}</div>
                      {note.fileName && <div className="row" style={{padding:0}}><span> <IoMdAttach style={{color:"dimgray"}} /> Attachment: <span onClick={e => handleNotesFileDownload(note)} style={{color:"#0a58ca",cursor:"pointer"}}>{note.fileName}</span></span></div>}
                    </div>
                    </div>
                    
                  </div>
                )
              }
            </div>
          </div>
        </div>
      </div>
    )

  }


  return (
    <div className="container-fluid">
      <div className="row p-1">
        <div className="col col-md-3 mt-2">
          <div
            className="row"
            style={{
              backgroundColor: "rgb(237 237 237)",
              borderRadius: "5px",
              border: "1.5px solid rgba(0, 0, 0, 0.1)",
            }}
          >
            <div className="col">
            
              <div className="row">
                <div className="col-10 cl-sm-10 col-md-9 ">
                  <span
                    style={{
                      fontWeight: "bold",
                      fontSize: "20px",
                      fontStyle: "italic",
                      color: "dimgray",
                      display: "flex",
                      gap: "5px",
                    }}
                  >
                    {" "}
                    <FaRegUser
                      style={{ marginRight: "5px", marginTop: "7px" }}
                    />
                    {leadData?.firstName + " " + leadData?.lastName}
                  </span>
                </div>
                
                <div className="col-2 cl-sm-2 col-md-3 " >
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
                  width: "100%",
                  marginTop:"2px",
                  textAlign:'end'
                }}
                
                onClick={e=>history.back(e)}
              ><IoMdArrowBack  style={{marginTop:'3px'}}/>Back</button>
                </div>
              </div>
             
              <div className="row mb-2">
                <div
                  className="col col-md-6"
                  style={{ display: "flex", justifyContent: "center" }}
                >
                  <span
                    style={{
                      fontWeight: "bold",
                      fontStyle: "italic",
                      fontSize: "12px",
                    }}
                  >
                    ({leadData?.leads[0].leadStage})
                  </span>
                </div>
              </div>

              <div className="row" style={{ textAlign: "start" }}>
                <span
                  style={{
                    fontWeight: "bold",
                    marginLeft: "5px",
                    fontSize: "15px",
                    color: "dimgray",
                    display: "flex",
                    gap: "5px",
                  }}
                >
                  {" "}
                  <BsBuildingsFill
                    style={{ marginBottom: "3px", marginRight: "5px" }}
                  />
                  {leadData?.companyName}
                </span>
              </div>
              <div className="row mt-2" style={{ textAlign: "start" }}>
                <span
                  style={{
                    fontWeight: "bold",
                    marginLeft: "5px",
                    fontSize: "15px",
                    color: "dimgray",
                    display: "flex",
                    gap: "5px",
                  }}
                >
                  {" "}
                  <MdEmail
                    style={{ marginBottom: "3px", marginRight: "5px" }}
                  />
                  {leadData?.emailId}
                </span>
              </div>
              <div className="row mt-2" style={{ textAlign: "start" }}>
                <span
                  style={{
                    fontWeight: "bold",
                    marginLeft: "5px",
                    fontSize: "15px",
                    color: "dimgray",
                    display: "flex",
                    gap: "5px",
                  }}
                >
                  {" "}
                  <FaPhoneAlt
                    style={{ marginBottom: "3px", marginRight: "5px" }}
                  />
                  {leadData?.phNumber}
                </span>
              </div>
              
              
              <div
                className="row mt-2"
                style={{ backgroundColor: "whitesmoke" }}
              >
                <div className="col">
                  <div className="row">
                    <span style={{ fontWeight: "bold", textAlign: "center" }}>
                      {leadData?.leads[0].leadScore}
                    </span>
                  </div>
                  <div className="row">
                    {" "}
                    <label
                      style={{
                        fontSize: "12px",
                        fontWeight: "bold",
                        color: "dimgray",
                        textAlign: "center",
                      }}
                    >
                      Lead Score
                    </label>
                  </div>
                </div>
                <div className="col">
                  <div className="row">
                    <span style={{ fontWeight: "bold", textAlign: "center" }}>
                      500
                    </span>
                  </div>
                  <div className="row">
                    {" "}
                    <label
                      style={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        color: "dimgray",
                        textAlign: "center",
                      }}
                    >
                      Engaged Score
                    </label>
                  </div>
                </div>
                <div className="col">
                  <div className="row">
                    <span style={{ fontWeight: "bold", textAlign: "center" }}>
                      {leadData?.leads[0].leadQuality}/5
                    </span>
                  </div>
                  <div className="row">
                    {" "}
                    <label
                      style={{
                        fontSize: "12px",
                        fontWeight: "bold",
                        color: "dimgray",
                        textAlign: "center",
                      }}
                    >
                      Lead Quality
                    </label>
                  </div>
                </div>
              </div>
            </div>
           
          </div>
          <div
            className="row mt-1"
            style={{
              backgroundColor: "rgb(237 237 237)",
              borderRadius: "5px",
              border: "1.5px solid rgba(0, 0, 0, 0.1)",
            }}
          >
            <div className="col">
              <div className="row mt-1" style={{ textAlign: "start" }}>
                <h6 style={{ color: "dimgray", fontWeight: "bold" }}>
                  Lead Properties
                </h6>
              </div>
              <div className="row p-1">
                <table class="table table-striped table-sm  table-hover">
                  <tbody style={{ textAlign: "start" }}>
                    <tr>
                      <td>Owner</td>
                      <th>{leadData?.leads[0].ownerName}</th>
                    </tr>
                    <tr>
                      <td>Lead Source</td>
                      <th>{leadData?.leads[0].leadSource}</th>
                    </tr>
                    <tr>
                      <td>lead Age</td>
                      <th>{leadData?.leads[0].leadAge}</th>
                    </tr>
                    <tr>
                      <td>last Activity</td>
                      <th>{activities[0]?.actvtyType}</th>
                    </tr>
                    <tr>
                      <td>last Activity Date</td>
                      <th>{new Date(activities[0]?.creationDate).toLocaleDateString()}</th>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          {user_authority.includes(11) && (
            <div
              className="row mt-2"
              style={{
                backgroundColor: "whitesmoke",
                borderRadius: "5px",
                border: "1.5px solid rgba(0, 0, 0, 0.1)",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <div className="row form" style={{ textAlign: "center" }}>
                <label className="text">Owner</label>
                <select
                  value={ownerId}
                  onChange={(e) => setOwnerId(e.target.value)}
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                    borderRadius: "5px",
                    fontSize: "0.75rem",
                    padding: "4px 10px",
                  }}
                >
                  <option value={""} hidden></option>
                  <option value={userId}>{userId + " " + userName}</option>
                  {reportees.map((reportee, id) => (
                    <option value={reportee.employeeId}>
                      {reportee.employeeId + " " + reportee.userName}
                    </option>
                  ))}
                </select>
              </div>
              <div className="row mt-2 mb-1" style={{ textAlign: "center" }}>
                <div className="col">
                  <button
                    className="btn btn-primary"
                    onClick={(e) => handleUpdate(e)}
                    style={{padding:"2px 12px"}}
                  >
                    Reassign
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="col col-md-9">
          <div className="row mt-1 p-1" style={{ columnGap: "1.5px" }}>
            <div style={{display:"flex",gap:"10px",overflowX:"scroll"}}>
            <div
              className="col col-md-2"
              style={{
                backgroundColor: "rgb(237 237 237)",
                fontSize: "10px",
                borderRadius: "3px",
                width:"fit-content"
              }}
            >
              <button
                type="button"
                className="btn btn-sm"
                style={{
                  fontWeight: "bold",
                  border: "none",
                  fontSize: "16px",
                  display: "flex",
                  gap: "8px",
                }}
                onClick={(e) => setShowActivityModal(true)}
              >
                <LuCalendarPlus
                  style={{ fontSize: "15px", marginTop: "5px" }}
                />{" "}
                Activity
              </button>
            </div>
            <div
              className="col col-md-2"
              style={{
                backgroundColor: "rgb(237 237 237)",
                borderRadius: "3px",
                fontSize: "10px",
                width:"fit-content"
              }}
            >
              <button
                type="button"
                className="btn btn-sm"
                style={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  border: "none",
                  display: "flex",
                  gap: "8px",
                }}
                onClick={(e) => setShowNoteModal(true)}
              >
                <PiNotePencilBold
                  style={{ fontSize: "15px", marginTop: "5px" }}
                />{" "}
                Note
              </button>
            </div>
            <div
              className="col col-md-2"
              style={{
                backgroundColor: "rgb(237 237 237)",
                borderRadius: "3px",
                fontSize: "10px",
                width:"fit-content"
              }}
            >
              <button
                type="button"
                className="btn btn-sm"
                style={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  border: "none",
                  display: "flex",
                  gap: "8px",
                  width: "100%",
                }}
                onClick={handleShowModal1}
              >
                <BiTask style={{ fontSize: "15px", marginTop: "5px" }} />
                FollowUp
              </button>
            </div>
            <div
              className="col col-md-2"
              style={{
                backgroundColor: "rgb(237 237 237)",
                borderRadius: "3px",
                fontSize: "10px",
                width:"fit-content"
              }}
            >
              <button
                type="button"
                className="btn btn-sm"
                style={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  border: "none",
                  display: "flex",
                  gap: "8px",
                  width: "100%",
                }}
                onClick={e => setShowSendEmail(true)}
              >
                <MdEmail style={{ fontSize: "15px", marginTop: "5px" }} />
                Send Email
              </button>
            </div>
            {/* <div
              className="col col-md-2"
              style={{
                backgroundColor: "rgb(237 237 237)",
                borderRadius: "3px",
                fontSize: "10px",
                width:"fit-content"
              }}
            >
              <button
                type="button"
                className="btn btn-sm"
                style={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  border: "none",
                  display: "flex",
                  gap: "2px",
                  width: "100%",
                }}
                onClick={e => {setShowSalesActivityModal(true)}}
              >
                <MdPointOfSale style={{ fontSize: "15px", marginTop: "5px" }} />{" "}
                Sales Activity
              </button>
            </div> */}
            {/* <div
              className="col col-md-2"
              style={{
                backgroundColor: "rgb(237 237 237)",
                borderRadius: "3px",
                fontSize: "10px",
              }}
            >
              <button
                type="button"
                className="btn btn-sm"
                style={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  border: "none",
                  display: "flex",
                  gap: "2px",
                  width: "100%",
                }}
                onClick={e => setShowOpportunityModal(true)}
              >
                <img src={OpportunityImg} alt="Opportunity Img" width={20} height={20}></img>
                Opportunity
              </button>
            </div> */}
            <div
              className="col col-md-2"
              style={{ borderRadius: "3px", fontSize: "10px", width:"fit-content" }}
            >
              <select
                style={{
                  fontWeight: "bold",
                  fontSize: "12px",
                  float: "right",
                  backgroundColor: "#4ed4ff",
                  display: "flex",
                  gap: "2px",
                  width: "fit-content",
                  height: "33px",
                  borderRadius: "5px",
                  outline:"none"
                }}
                value={leadStage}
                onChange={e => handleLeadActionsChange(e)}
              >
                <option value={""} hidden>
                  Lead Actions
                </option>
                {leadActions.map((action) => (
                  <option value={action} >{action}</option>
                ))}
              </select>
              {/* <button type="button" className="btn btn-sm" style={{fontWeight:"bold",fontSize:"12px",float:"right",backgroundColor:"#4ed4ff",display:"flex",gap:"2px",width:"fit-content",height:"33px"}}>Lead Actions <FaAngleDown  style={{fontSize:"10px",marginTop:"5px"}}/></button> */}
            </div>
            
          </div>
          </div>
          {/* <div className="row">
                <div className="col" >
                <button type="button" className="btn btn-sm" style={{fontWeight:"bold",fontSize:"12px",float:"right",backgroundColor:"#4ed4ff",display:"flex",gap:"2px",width:"fit-content"}}>Lead Actions <FaAngleDown  style={{fontSize:"10px",marginTop:"5px"}}/></button>
                </div>
            </div> */}
          <div
            className="row mt-1 p-1"
            style={{
              backgroundColor: "rgb(237 237 237)",
              borderRadius: "5px",
              border: "1.5px solid rgba(0, 0, 0, 0.1)",
              marginLeft: "-8px",
              height: "78vh",
            }}
          >
            <div className="col" style={{ overflow: "auto" }}>
              <Tabs defaultActiveKey="Activity" transition={false}>
                <Tab eventKey="Activity" title="Activity">
                  {ActivityTab()}
                </Tab>
                <Tab eventKey="Lead Details" title="Lead Details">
                  
                  {leadDetailsTab()}{" "}
                </Tab>
                {/* <Tab eventKey="Opportunities" title="Opportunities"></Tab> */}
                <Tab eventKey="Notes" title="Notes">
                  {NotesTab()}
                </Tab>
                <Tab eventKey="followup" title="FollowUp">
                  <div className="row">
                    <div className="col">
                      <div className="ag-theme-alpine" style={{ height: 380 }}>
                        <AgGridReact
                          columnDefs={columnDefs}
                          rowData={rowData}
                          pagination={true}
                          defaultColDef={defaultColDef}
                        // onRowClicked={onRowClicked}
                        />
                      </div>
                    </div>
                  </div>
                </Tab>
                <Tab eventKey="1" title="Payment Activity">
                <div className="row">
                    <div className="col">
                      <div className="ag-theme-alpine" style={{ height: 380 }}>
                        <AgGridReact
                          columnDefs={paymentActivityColumnDefs}
                          rowData={paymentActivtyRowData}
                          defaultColDef={defaultColDef}
                        // onRowClicked={onRowClicked}
                        />
                      </div>
                    </div>
                  </div>
                </Tab>
                { <Tab eventKey="2" title="User OnBoarding">
                  
                </Tab> }
              </Tabs>
            </div>
          </div>
        </div>
      </div>
      <UpdateLeadDetails
        show={showModal}
        onHide={() => {setShowModal(false);getleadDetails();}}
        leadId={localStorage.getItem("leadId")}
      />
      <FollowUp show={showModal1} onHide={() => {setShowModal1(false);getFollowUpDetails();}} leadData={leadData}  />
      <Activity
        show={showActivityModal}
        onHide={() => {setShowActivityModal(false);setChangeLeadStage(false);getActivity(prospectId);getPaymentActivityDetails(prospectId)}}
        changeStage = {changeLeadStage}
        leadData={leadData}
        returnedId={returnedId} 
      />

      <SalesActivity show={showSalesActivityModal} onHide={()=> {setShowSalesActivityModal(false)}} />
      <Note show={showNoteModal} onHide={() => {setShowNoteModal(false);getListOfNotes(leadNumber)}} leadNumber={leadNumber}  />
      <Opportunity
        show={showOpportunityModal}
        onHide={() => setShowOpportunityModal(false)}
      />
      <SendEmail show={showSendEmail} onHide={()=>{setShowSendEmail(false)}} leadDetails={leadData} />

      <AddToList show={showAddToList} onHide={() => {setShowAddToList(false);}} leadDetails={leadData} />
      <Activity1 value={returnedId} />
    </div>
  );
};
export default UpdateLead;
