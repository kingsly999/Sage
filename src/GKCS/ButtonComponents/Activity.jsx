import React, { useState, useEffect } from 'react';
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { Modal } from 'react-bootstrap'
import { toast } from "react-toastify";
import axios from 'axios';
import Updatelead from '../Update_Lead/UpdateLead';
import { MdOutlineCurrencyRupee } from "react-icons/md";
import './Activity.css';

function Activity({ show, onHide, changeStage, leadData,returnedId }) {

  const [detailsBtn, setDetailsBtn] = useState(true);
  const [addTaskBtn, setAddTaskBtn] = useState(false);
  const [activityType, setActivityType] = useState(null);
  const [ActivityComment, setActiviyComment] = useState();
  const [activityTypes, setActivityTypes] = useState([]);
  const [leadStagesList, setLeadStagesList] = useState([]);
  const [changeLeadStage, setChangeLeadStage] = useState(changeStage);
  const [leadDetails, setLeadDetails] = useState();
  const [leadStage, setLeadStage] = useState();
  const [salesActivity, setSalesActivity] = useState(false);
  const[transactionId,setTrasnactionId] = useState();
  const[paymentMode,setPaymentMode]= useState();
  const[orderValue,setOrderValue] = useState();
  const[program,setprogram] = useState();
  const[programCode,setProgramCode] = useState();
  const[dateAndTime,setDateAndTime] = useState();
  const[fileUpload,setFileUpload] = useState(null);
  const[fileName,setFileName] = useState();
  const[rating,setRating] = useState(0);
  const[showFeedback,setShowFeedback] = useState(false);
  // {returnedId ? <p>Returned ID: {returnedId}</p> : <p>No ID yet</p>}

  useEffect(() => {
    setLeadDetails(leadData);
  }, [leadData]);


  useEffect(() => {
    axios.get(`${window.baseUrl}utility/get/Actvty`).then((res) => {
      setActivityTypes(res.data);
    });
    axios.get(`${window.baseUrl}utility/get/GKCSLDSTG`).then((res) => {
      setLeadStagesList(res.data);
    });
    setChangeLeadStage(changeStage)
  }, [changeStage]);


  const handleUpdate = (e) => {

    e.preventDefault();

    if (!activityType) {
      toast.warn("Please select an Activtiy Type");
      return;
    }

    if(salesActivity){
        if(!transactionId){
          toast.warn("Please enter Transaction #")
          return
        }
        if(!orderValue){
          toast.warn("Please enter Order Value")
          return
        }

        if(!paymentMode){
          toast.warn("Please enter Payment Mode")
          return
        }

        if(!dateAndTime){
          toast.warn("Please select Date&Time")
          return
        }

        if(!program){
          toast.warn("Please enter Program")
          return
        }
        if(!programCode){
          toast.warn("Please enter Program code")
          return
        }

        if(!fileUpload){
          toast.warn("Please upload the file")
          return
        }
    }

    const id = toast.loading("Please wait...", {});
    let leadDataObj = { ...leadDetails };
    if (changeLeadStage) {
      leadDataObj.leads[0].leadStage = leadStage
    }
    setLeadDetails(leadDataObj);
    let activityData = JSON.stringify({
      actvtyCmnt: salesActivity ? `${transactionId}-${orderValue}-${program}` : ActivityComment,
      actvtyType: activityType ,
    });
    console.log(leadDetails);
    let salesActivityJson = JSON.stringify({
      transactionId : transactionId,
      paymentMode : paymentMode,
      orderValue : orderValue,
      fileName : fileName,
      program : program,
      programCode : programCode,
      date: dateAndTime,
      leadNumber : leadData.leads[0].leadNumber,
      leadName : leadData.firstName,
      mobileNum : leadData.phNumber,
      email : leadData.emailId,
      prospectId : leadData.leads[0].prospectId
    })
    console.log(salesActivityJson);
    const formData = new FormData();
      formData.append("actvty", activityData);
      if(salesActivity){
        formData.append("salesActvty",salesActivityJson);
        formData.append("salesActvtyFile",fileUpload)
      }
    formData.append("csLead", JSON.stringify(leadDetails));

    axios
      .post(`${window.baseUrl}customer/updateLead`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        if (res.status === 200) {
          toast.update(id, {
            render:
              "Activity Added Successfully",
            type: "success",
            isLoading: false,
            autoClose: true,
            closeButton: true,
          });
          const newLeadData = {
            id :returnedId,
           }; 
       axios
          .post(`${window.baseUrl}activityLog/storeActivityLog`,newLeadData, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          })
          .then((secondRes) => {
            console.log("Second request successful:", secondRes.data);
          })
          .catch((secondError) => {
            console.error("Error in second request:", secondError);
          });

          onHide();
          handleCloseModal();
        }
        console.log(res.data);
      }
      )
      .catch((err) => {
        toast.update(id, {
          render:
            "Error while adding Activity",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
        });
      })
  };

  const handleCloseModal = () =>{
    setSalesActivity(false);
    setChangeLeadStage(false);
    setLeadStage("");
    setActivityType("");
    setActiviyComment("");
    setTrasnactionId();
    setOrderValue();
    setDateAndTime();
    setPaymentMode();
    setprogram();
    setFileUpload(null);
  }

  const handleLeadStageChange = (e) => {
    setSalesActivity(false);
    setLeadStage(e.target.value);
    setActivityType("Change Stage")
    if (e.target.value === "Closed Won") {
      setActivityType("Sales Activity");
      setSalesActivity(true);
    }
  }


  const getCurrentDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };


  const handleClick = (value) => {
    // setLeadDetails({ ...leadDetails, leadQuality: value })
    leadDetails.leads[0].leadQuality = value
    setRating(value);
    if (leadDetails.leads[0].leadQuality < 5) {
      setShowFeedback(true);
    } else {
      setShowFeedback(false);
    }
  };

  const handleLeadQualityCommentChange = (e) => {
    const newComment = e.target.value;
    setLeadDetails((prevDetails) => ({
      ...prevDetails,
      leads: prevDetails.leads.map((lead, index) => 
        index === 0 ? { ...lead, leadQltyCmnt: newComment } : lead
      )
    }));
  };

  return (

    <Modal
      show={show}
      onHide={()=>{onHide();handleCloseModal()}}
      size="lg"
    >
      <Modal.Header closeButton>
        <div className="row" style={{ textAlign: "start" }}>
          <span
            style={{
              color: "dimgray",
              fontSize: "20px",
              fontWeight: "bolder",
            }}
          >
            Add Notable Activity
          </span>
        </div>
      </Modal.Header>
      <Modal.Body>

        <div className="row">
          <div className="row">
            <div className="row"><div className="col"><button type="button" style={{ color: "#4765CB", border: "none", backgroundColor: "white", display: "flex", alignItems: "center" }} onClick={e => setDetailsBtn(!detailsBtn)}>{detailsBtn ? <IoIosArrowDown style={{ fontSize: "18px" }} /> : <IoIosArrowForward />} Details</button></div></div>
            {detailsBtn && <div className="row mt-1" style={{ marginLeft: "1rem" }}>
              <div className="row">
                <div className="col-12 col-lg-6">
                  <div className="row">
                  
                    <div className="col-4 col-lg-5">Change Lead Stage</div>
                    <div className="col-8 col-lg-7"><div class="form-check form-switch" style={{ display: "flex" }}>
                      <label class="form-check-label" for="flexSwitchCheckDefault" style={{ marginRight: "3rem" }}>No</label>
                      <input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault" checked={changeLeadStage} onChange={e => setChangeLeadStage(e.target.checked)} />
                      <label class="form-check-label" for="flexSwitchCheckDefault" style={{ marginLeft: "1rem" }}>Yes</label>
                    </div></div>
                  </div>
                </div>
                {changeLeadStage &&
                  <div className="col-12 col-lg-6">
                    <div className="row">
                      <div className="col-6 col-md-5"><span>Lead Stage</span></div>
                      <div className="col-6 col-md-7">
                      <select
                        value={leadStage}
                        onChange={e => handleLeadStageChange(e)}
                        style={{
                          backgroundColor: "transparent",
                          color: "black",
                          borderColor: "dimgray",
                          borderWidth: "1.5px",
                          fontWeight: "bold",
                          borderRadius: "5px",
                          fontSize: "0.75rem",
                          // padding: "4px 10px",
                          height: "5vh", outline: "none",
                          width:"100%"
                        }}
                      >
                        <option value={""} hidden></option>
                        {leadStagesList.map((leadstage, id) => (
                          <option value={leadstage.value}>{leadstage.value}</option>
                        ))}
                      </select>
                      </div>
                    </div>
                  </div>}
              </div>
              <div className="row mt-3">
                <div className="col-6 col-md-3">
                <span>Activity Type</span>
                </div>
                <div className='col-6 col-md-3'>
                    <select
                   
                      value={activityType}
                      onChange={(e) => setActivityType(e.target.value)}
                      required
                      style={{
                        backgroundColor: "transparent",
                        color: "black",
                        borderColor: "dimgray",
                        borderWidth: "1.5px",
                        fontWeight: "bold",
                        borderRadius: "5px",
                        fontSize: "0.75rem",
                        // padding: "4px 10px",
                        height: "5vh", outline: "none",
                        width:"100%"
                      }}
                      disabled={changeLeadStage && salesActivity}
                    >
                      <option value={""} hidden></option>
                      {activityTypes.map((activity, id) => (
                        <option value={activity.value}>{activity.value}</option>
                      ))}
                    </select>
                </div>
              </div>
              {/* <div className="row mt-3">
                  <div className="col" style={{ display: "flex", gap: "10px" }}>
                    <span>Activity Date</span>
                    <input
                      type="datetime-local"
                      class=""
                      value={activityDate}
                      onChange={e => setActivityDate(e.target.value)}
                      style={{ borderRadius: "5px", border: "1.5px solid dimgray", width: "10rem", height: "5vh", outline: "none" }}
                    ></input>
                  </div>
                </div> */}
                { changeLeadStage && salesActivity &&
                <>
              <div className="row mt-2">
                <div className="col-12 col-md-6">
                  <div className="row">
                    <div className="col-6 col-md-5" style={{ textAlign: "start" }}>
                      <span className='span'>Transaction #</span>

                    </div>
                    <div className="col-6 col-md-7"> <input
                      type="text"
                      style={{
                        borderRadius: "5px",
                        border: "1.5px solid dimgray",
                        height: "5vh",
                        width:"100%",
                        outline: "none",
                      }}
                      value={transactionId}
                      onChange={e => setTrasnactionId(e.target.value)}
                    ></input></div>
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="row">
                  <div className="col-6 col-md-5" style={{ textAlign: "start" }}>
                  <span className='span'>Payment Mode</span>

                </div>
                <div className="col-6 col-md-7">  <input
                  type="text"
                  style={{
                    borderRadius: "5px",
                    border: "1.5px solid dimgray",
                    height: "5vh",
                    width:"100%",
                    outline: "none",
                  }}
                  value={paymentMode}
                  onChange={e => setPaymentMode(e.target.value)}
                ></input></div>
                  </div>
                </div>
              </div>
              <div className="row mt-2">
              <div className="col-12 col-md-6">
                  <div className="row">
                    <div className="col-6 col-md-5" style={{ textAlign: "start" }}>
                    <span className='span'>Order Value (<MdOutlineCurrencyRupee />)</span>

                    </div>
                    <div className="col-6 col-md-7"> <input
                      type="text"
                      style={{
                        borderRadius: "5px",
                        border: "1.5px solid dimgray",
                        height: "5vh",
                        width:"100%",
                        outline: "none",
                      }}
                      value={orderValue}
                      onChange={e => setOrderValue(e.target.value)}
                      onKeyDown={(e) => {
                        // Allow: backspace, delete, tab, escape, enter
                        if (
                          [46, 8, 9, 27, 13].indexOf(e.keyCode) !== -1 ||
                          // Allow: Ctrl+A, Command+A
                          (e.keyCode === 65 &&
                            (e.ctrlKey === true || e.metaKey === true)) ||
                          // Allow: home, end, left, right, down, up
                          (e.keyCode >= 35 && e.keyCode <= 40)
                        ) {
                          // let it happen, don't do anything
                          return;
                        }
                        // Ensure that it is a number and stop the keypress
                        if (
                          (e.shiftKey || e.keyCode < 48 || e.keyCode > 57) &&
                          (e.keyCode < 96 || e.keyCode > 105)
                        ) {
                          e.preventDefault();
                        }
                      }}
                    ></input></div>
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="row">
                    <div className="col-6 col-md-5" style={{ textAlign: "start" }}>
                    <span className='span'>Program Code</span>

                    </div>
                    <div className="col-6 col-md-7"> <input
                  type="text"
                  style={{
                    borderRadius: "5px",
                    border: "1.5px solid dimgray",
                    height: "5vh",
                    width:"100%",
                    outline: "none",
                  }}
                  value={programCode}
                  onChange={e => setProgramCode(e.target.value)}
                ></input></div>
                  </div>
                </div>
              </div>
              <div className="row mt-2">
                <div className="col-12 col-md-6">
                  <div className="row">
                  <div className="col-6 col-md-5" style={{ textAlign: "start" }}>
                  <span className='span'>Date</span>

                </div>
                <div className="col-6 col-md-7"> <input
                  type="date"
                  class=""
                  
                  max={new Date().toISOString().split("T")[0]}
                  style={{
                    borderRadius: "5px",
                    border: "1.5px solid dimgray",
                    height: "5vh",
                    width:"100%",
                    outline: "none",
                  }}
                  value={dateAndTime}
                  onChange={e => setDateAndTime(e.target.value)}
                ></input></div>
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="row">
                    <div className="col-6 col-md-5" style={{ textAlign: "start" }}>
                    <span className='span'>Program</span>

                    </div>
                    <div className="col-6 col-md-7"> <input
                  type="text"
                  style={{
                    borderRadius: "5px",
                    border: "1.5px solid dimgray",
                    height: "5vh",
                    width:"100%",
                    outline: "none",
                  }}
                  value={program}
                  onChange={e => setprogram(e.target.value)}
                ></input></div>
                  </div>
                </div>
                </div>
              <div className="row mt-2">
                <div className="col col-md-6">
                  <div className="row">
                  <div className="col-6 col-md-5" style={{ textAlign: "start" }}>
                  <span className='span'>File Upload</span>

                </div>
                <div className="col-6 col-md-7">  
                <input type="file" onChange={e => {setFileUpload(e.target.files[0]);setFileName(e.target.files[0].name)}} ></input>
                </div>
                  </div>
                </div>
                
                 
                
              </div>
              </> }
              {(!salesActivity || !changeLeadStage) &&
              <div className="row mt-3">
                <div className='col-3'> </div>
                <div className="col-9">
                  <textarea style={{borderRadius: "5px", border: "1.5px solid dimgray",width:"100%", outline: "none" }} value={ActivityComment}
                    onChange={(e) => setActiviyComment(e.target.value)} placeholder="Notes..." rows={3}></textarea>
                </div>
              </div> }
              <div className='row'> 
              <div className="col-12 col-md-6 col-sm-3">
              <div className='row'>
                <div className="col-6"><span
                  
                >
                  Lead Quality
                </span></div>
                <div className="col-6">
                {[...Array(5)].map((_, index) => (
                  <span
                    key={index}
                    onClick={() => handleClick(index + 1)}
                    style={{
                      cursor: "pointer",
                      color: index < leadDetails?.leads[0].leadQuality ? "gold" : "gray",
                      fontSize: "25px",
                    }}
                  >
                    &#9733;
                  </span>
                ))}
                </div>
                
              </div>
            </div>
            {showFeedback &&
            <div className="col-12 col-md-6 col-sm-6 mt-1 ">
              
                <textarea
                 
                  rows={3}
                  cols={42}
                  placeholder="Enter Your comments *"
                  value={leadDetails?.leads[0].leadQltyCmnt}
                  onChange={e => handleLeadQualityCommentChange(e)}
                  required={leadDetails?.leads[0].leadQuality < 5}
                  style={{
                    borderColor: "dimgray",
                    backgroundColor: "transparent",
                    borderRadius: "6px",
                    color: "black",
                    borderWidth: "1.5px",
                    outline: "none",
                    fontWeight: "bold",
                    resize: "none",
                    width: "100%",
                  }}
                ></textarea>
            
            </div> }
              </div>
            </div>}
          </div>
          {/* <div className="row" >
            <div className="row mt-2">
              <div className="col">
                <button type="button" style={{ color: "#4765CB", border: "none", backgroundColor: "white", display: "flex", alignItems: "center" }} onClick={e => setAddTaskBtn(!addTaskBtn)}>{addTaskBtn ? <IoIosArrowDown style={{ fontSize: "18px" }} /> : <IoIosArrowForward />} Add Task</button>
              </div>
            </div>
            {addTaskBtn &&
              <div className="row" style={{ marginLeft: "1rem" }}>
                <div className="row mt-2">
                  <div className="col" style={{ display: "flex", gap: "22px" }}><span>Subject</span>
                    <input type="text" style={{ borderRadius: "5px", border: "1.5px solid dimgray", width: "17rem", height: "5vh", marginLeft: "3px", outline: "none" }}></input></div>
                </div>
                <div className="row mt-3">
                  <div className="col" style={{ display: "flex", gap: "10px" }}>
                    <span>Schedule</span>
                    <input
                      type="datetime-local"
                      class=""
                      min={new Date()}
                      // value={ActivityComment}
                      // onChange={(e) => setActiviyComment(e.target.value)}
                      style={{ borderRadius: "5px", border: "1.5px solid dimgray", width: "10rem", height: "5vh", marginLeft: "3px", outline: "none" }}
                    ></input>
                    
                  </div>
                </div>
                <div className="row mt-3">
                  <div className="col">
                    <textarea style={{ width: "85%", borderRadius: "5px", border: "1.5px solid dimgray", marginLeft: "4.8rem", outline: "none" }} placeholder="Description..." rows={3}></textarea>
                  </div>
                </div>
              </div>}

          </div> */}
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="row mt-2">
          <div className="col" style={{ textAlign: "center" }}>
            <button type="submit" onClick={e => handleUpdate(e)} className="btn btn-primary">
              Save
            </button>
          </div>
        </div>
      </Modal.Footer>


    </Modal>
  )
}

export default Activity