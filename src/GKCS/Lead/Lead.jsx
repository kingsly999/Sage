import React, { useEffect, useState } from "react";
// import DarkBg from "../Iamges/darkbg.jpg";
import { HiOutlineLogout } from "react-icons/hi";
import "./Lead.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const Lead = () => {
  const userName = localStorage.getItem("user_name");
  const userId = localStorage.getItem("user_id");
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showExtraFields, setShowExtraFields] = useState(false);
  const [toggle, setToggle] = useState(false);
  const [ownerId, setOwnerId] = useState(localStorage.getItem("user_id"));
  const [firstName, setFirstName] = useState();
  const [lastName, setLastName] = useState();
  const [email, setEmail] = useState();
  const [mobile, setMobile] = useState();
  const [yearOfPassing, setYearOfPassing] = useState();
  const [altEmail, setAltEmail] = useState();
  const [altMobile, setAltMobile] = useState();
  const [languagesKnown, setLanguagesKnown] = useState();
  const [city, setCity] = useState();
  const [state, setState] = useState();
  const [country, setcountry] = useState();
  const [companyName, setCompanyName] = useState();
  const [domain, setDomain] = useState();
  const [department, setDepartment] = useState();
  const [yearOfExperience, setYearOfExperience] = useState();
  const [comments, setComments] = useState();
  const [leadSource, setLeadSource] = useState();
  const [leadScore, setLeadScore] = useState();
  const [technicalEngineer, setTechnicalEngineer] = useState(null);
  const [technicalSession, setTechnicalSession] = useState(false);
  const [paymentPitched, setPaymentPitched] = useState(false);
  const [onBoardingStage, setOnBoardingStage] = useState();
  const [leadStages, setLeadStages] = useState([]);
  const [leadStage, setLeadStage] = useState("New Lead");
  const [programsInterested, setProgramsInterested] = useState([]);
  const [otherProgramsInterested, setOtherProgramsInterested] = useState();
  const [others, setOthers] = useState(false);
  const [reportees, setReportees] = useState([]);
  const user_authority = localStorage.getItem("user_authority");
  const[transactionId,setTransactionId] = useState();
  const[paymentMode,setPaymentMode] = useState();
  const[orderValue,setOrderValue] = useState();
  const[programCode,setProgramCode] = useState();
  const[program,setProgram] = useState();
  const[date,setDate] = useState();
  const[fileUpload,setFileUpload] = useState(null);
  const[salesActivity,setSalesActivity] = useState(false);
  const[fileName,setFileName] = useState();

  const handleAddExtraFields = () => {
    setShowExtraFields(true);
  };
  const handleClick = (value) => {
    setRating(value);
    if (value < 5) {
      setShowFeedback(true);
    } else {
      setShowFeedback(false);
    }
  };

  useEffect(() => {
    axios.get(`${window.baseUrl}utility/get/GKCSLDSTG`).then((res) => {
      setLeadStages(res.data);
    });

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

  const handleProgramsInterested = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setProgramsInterested([...programsInterested, value]);
    } else {
      setProgramsInterested(programsInterested.filter((e) => e !== value));
    }
  };

  function handleSave(e) {
    e.preventDefault();

    if(email === altEmail){
      toast.warn("Email and Alt Email cannot be same");
      return;
    }
    debugger;
    if(mobile === altMobile){
      debugger;
      toast.warn("Mobile# and Alt Mobile# cannot be same");
      return;
    }
    const id = toast.loading("Please wait...", {});
    if (others && !programsInterested.includes(otherProgramsInterested)) {
      programsInterested.push(otherProgramsInterested);
      // setProgramsInterested([...programsInterested,otherProgramsInterested]);
    }
    let activityData = JSON.stringify({
      actvtyCmnt: salesActivity ? `${transactionId}-${orderValue}-${program}` : "",
      actvtyType: salesActivity ? "Sales Activity" : "New Lead",
    });
    let leadData = JSON.stringify({
      firstName: firstName,
      lastName: lastName,
      emailId: email,
      altEmailId: altEmail,
      altPhNumber: altMobile,
      phNumber: mobile,
      dept: department,
      domain: domain,
      city: city,
      state: state,
      country: country,
      companyName: companyName,
      yrOfPassing: yearOfPassing,
      languages: languagesKnown,
      yrsExp: yearOfExperience,
      prgsInrstd: programsInterested.toString(), //comma seperated e.g Java, C++
      leads: [
        {
          leadScore: leadScore,
          techSession : technicalSession,
          techEngg : technicalEngineer,
          leadSource: leadSource,
          leadStage: leadStage, //For Creation, by default is Discovery (value from Util-data)
          paymentPitched: paymentPitched ? "Y" : "N", //Y or N
          onboardingStage: onBoardingStage,
          leadQuality: rating, //int
          leadQltyCmnt: comments,
          ownerId: ownerId,
        },
      ],
    });
    console.log(leadData);

    const formData = new FormData();
    formData.append("actvty", activityData);
    formData.append("csLead", leadData);

    axios
      .post(`${window.baseUrl}customer/storeLead`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        if (res.status === 200) {
          toast.update(id, {
            render: "Lead Created Succesfully",
            type: "success",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
          });
          navigate("/leadList");
        }
        console.log(res.data);
      })
      .catch((err) => {
        toast.update(id, {
          render: "Error while creating Lead",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      })
  }

  const handelLeadStageChange = (e) => {
      const value = e.target.value;
      if(value === "Closed Won"){
        setLeadStage(value);
        // setSalesActivity(true);
      }
      else{
          setLeadStage(value);
          setSalesActivity(false)
      }
  }

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col col-md-12 mt-2">
          <span
            style={{
              color: "dimgray",
              fontSize: "30px",
              fontWeight: "bolder",
            }}
          >
            <u>New-Lead Generation</u>
          </span>
        </div>

      </div>
      <div className="row">
        <form
          onSubmit={(e) => {
            handleSave(e);
          }}
        >
          <div className="col">
            <div className="row">
              <div className="col">
                <div className="row" style={{ textAlign: "start" }}>
                  <span
                    style={{
                      color: "dimgray",
                      fontSize: "20px",
                      fontWeight: "bolder",
                    }}
                  >
                    Personal Details
                    <div className="line"></div>
                  </span>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text required">First Name</label>
                <input
                  type="text"
                  class="form-control"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First Name"
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                  required
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text required">Last Name</label>
                <input
                  type="text"
                  class="form-control"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last Name  "
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                  required
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text required">Email-Id</label>
                <input
                  type="email"
                  class="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email-Id "
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                  required
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form"><label className="text required">Mobile #</label><input type="text"className="form-control"value={mobile}onChange={(e) => {

                const value = e.target.value; if (/^\d*$/.test(value) && value.length <= 10) {

                  setMobile(value);

                }

              }}

                placeholder="Mobile #"

                style={{

                  backgroundColor: "transparent",

                  color: "black",

                  borderColor: "dimgray",

                  borderWidth: "1.5px",

                  fontWeight: "bold",

                }}

                onKeyDown={(e) => {

                  if (

                    [46, 8, 9, 27, 13].indexOf(e.keyCode) !== -1 ||

                    (e.keyCode === 65 && (e.ctrlKey === true || e.metaKey === true)) ||

                    (e.keyCode >= 35 && e.keyCode <= 40)

                  ) {

                    // Let it happen, don't do anything

                    return;

                  }

                  // Prevent input if already 10 digits

                  if (mobile.length >= 10 && (e.keyCode >= 48 && e.keyCode <= 57)) {

                    e.preventDefault();

                  }

                  // Ensure that it is a number and stop the keypress if it's not

                  if (

                    (e.shiftKey || e.keyCode < 48 || e.keyCode > 57) &&
                    (e.keyCode < 96 || e.keyCode > 105)

                  ) {

                    e.preventDefault();

                  }

                }}

                required

                  ></input></div>
            <div className="col-6 col-md-2 col-sm-3 form">
              <label className="text">year of passing</label>
              <input
                type="text"
                class="form-control"
                value={yearOfPassing}
                onChange={(e) => setYearOfPassing(e.target.value)}
                style={{
                  backgroundColor: "transparent",
                  color: "black",
                  borderColor: "dimgray",
                  borderWidth: "1.5px",
                  fontWeight: "bold",
                }}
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
              ></input>
            </div>
            <div className="col-6 col-md-2 col-sm-3"></div>
          </div>
          {toggle ? (
            <div className="row ">
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text">Alt Email-Id</label>
                <input
                  type="email"
                  class="form-control"
                  value={altEmail}
                  onChange={(e) => setAltEmail(e.target.value)}
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text">Alt Mobile #</label>
                <input
                  type="text"
                  class="form-control"
                  value={altMobile}
                  onChange={(e) => setAltMobile(e.target.value)}
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                  onKeyDown={(e) => {
                    if (e.target.value.length >= 10) {
                      e.preventDefault();
                    } else {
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
                    }
                  }}
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text">Languages Known</label>
                <input
                  type="text"
                  class="form-control"
                  value={languagesKnown}
                  onChange={(e) => setLanguagesKnown(e.target.value)}
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text">City</label>
                <input
                  type="text"
                  class="form-control"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text">State</label>
                <input
                  type="text"
                  class="form-control"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text">Country</label>
                <input
                  type="text"
                  class="form-control"
                  value={country}
                  onChange={(e) => setcountry(e.target.value)}
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                ></input>
              </div>
            </div>
          ) : (
            <div className="row">
              <div className="col-6 col-md-2 col-sm-3 mt-2 ">
                <button
                  className="btn Additional-btn"
                  style={{
                    color: "dimgray",
                    fontSize: "10px",
                    fontWeight: "bold",
                    width: "100%",
                  }}
                  onClick={() => setToggle(!toggle)}
                >
                  <u>Additional fields</u> +
                </button>
              </div>
            </div>
          )}
          <div className="row">
            <div className="col">
              <div className="row" style={{ textAlign: "start" }}>
                <span
                  style={{
                    color: "dimgray",
                    fontSize: "20px",
                    fontWeight: "bolder",
                  }}
                >
                  Employment Details
                  <div className="line"></div>
                </span>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-6 col-md-2 col-sm-3 form">
              <label className="text">Company Name</label>
              <input
                type="text"
                class="form-control"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                style={{
                  backgroundColor: "transparent",
                  color: "black",
                  borderColor: "dimgray",
                  borderWidth: "1.5px",
                  fontWeight: "bold",
                }}
              ></input>
            </div>
            <div className="col-6 col-md-2 col-sm-3 form">
              <label className="text">Domain</label>
              <input
                type="text"
                class="form-control"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                style={{
                  backgroundColor: "transparent",
                  color: "black",
                  borderColor: "dimgray",
                  borderWidth: "1.5px",
                  fontWeight: "bold",
                }}
              ></input>
            </div>
            <div className="col-6 col-md-2 col-sm-3 form">
              <label className="text">Department</label>
              <input
                type="text"
                class="form-control"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                style={{
                  backgroundColor: "transparent",
                  color: "black",
                  borderColor: "dimgray",
                  borderWidth: "1.5px",
                  fontWeight: "bold",
                }}
              ></input>
            </div>
            <div className="col-6 col-md-2 col-sm-3 form">
              <label className="text">Year Of Experience</label>
              {/* <div style={{display:"flex",backgroundColor:"transparent",color:"black",borderColor:"dimgray",borderWidth:"1.5px",fontWeight:"bold",padding:"8px 10px",gap:"5px",borderRadius:"5px"}}> */}
              <select
                value={yearOfExperience}
                onChange={(e) =>
                  setYearOfExperience(parseInt(e.target.value, 10))
                }
                style={{
                  width: "100%",
                  borderRadius: "5px",
                  backgroundColor: "transparent",
                  color: "black",
                  borderColor: "dimgray",
                  borderWidth: "1.5px",
                  fontWeight: "bold",
                  padding: "4px 10px",
                  fontSize: "0.75rem",
                }}
              >
                <option value={""} hidden></option>
                {Array.from({ length: 35 }, (_, i) => i + 1).map((val, id) => (
                  <option id={id} value={val}>
                    {val}
                  </option>
                ))}
              </select>
              {/* <select class="form-control"  style={{backgroundColor:"transparent",color:"black",borderColor:"dimgray",borderWidth:"1.5px",fontWeight:"bold",height:"20px"}}>
          <option value={""} hidden></option>
          {[0,1,2,3,4,5,6,7,8,9,10,11].map((val,id) => 
            <option value={val}>{val}</option>
        )}
        </select> */}
              {/* </div> */}
              {/* <input type="text" class="form-control"   style={{backgroundColor:"transparent",color:"black",borderColor:"dimgray",borderWidth:"1.5px",fontWeight:"bold"}}
        onKeyDown={(e) => {
            // Allow: backspace, delete, tab, escape, enter
            if ([46, 8, 9, 27, 13].indexOf(e.keyCode) !== -1 ||
                // Allow: Ctrl+A, Command+A
                (e.keyCode === 65 && (e.ctrlKey === true || e.metaKey === true)) ||
                // Allow: home, end, left, right, down, up
                (e.keyCode >= 35 && e.keyCode <= 40)) {
                // let it happen, don't do anything
                return;
            }
            // Ensure that it is a number and stop the keypress
            if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
                e.preventDefault();
            }
        }}
        required></input> */}
            </div>
          </div>
          <div className="row">
            <div className="col">
              <div className="row" style={{ textAlign: "start" }}>
                <span
                  style={{
                    color: "dimgray",
                    fontSize: "20px",
                    fontWeight: "bolder",
                  }}
                >
                  Lead Details
                  <div className="line"></div>
                </span>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-6 col-md-2 col-sm-3 form">
              <label className="text">Lead Stage</label>
              <select
                value={leadStage}
                onChange={(e) => handelLeadStageChange(e)}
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
                {leadStages.map((leadStage, id) => (
                  <option value={leadStage.value}>{leadStage.value}</option>
                ))}
              </select>
              {/* <input type="text" class="form-control"  style={{backgroundColor:"transparent",color:"black",borderColor:"dimgray",borderWidth:"1.5px",fontWeight:"bold"}}  required></input> */}
            </div>
            <div className="col-6 col-md-2 col-sm-3 form">
              <label className="text">Lead Source</label>
              <input
                type="text"
                class="form-control"
                value={leadSource}
                onChange={(e) => setLeadSource(e.target.value)}
                style={{
                  backgroundColor: "transparent",
                  color: "black",
                  borderColor: "dimgray",
                  borderWidth: "1.5px",
                  fontWeight: "bold",
                }}
              ></input>
            </div>
            <div className="col-6 col-md-2 col-sm-3 form">
              <label className="text">Lead Score</label>
              <input
                type="text"
                class="form-control"
                value={leadScore}
                onChange={(e) => setLeadScore(e.target.value)}
                style={{
                  backgroundColor: "transparent",
                  color: "black",
                  borderColor: "dimgray",
                  borderWidth: "1.5px",
                  fontWeight: "bold",
                }}
              ></input>
            </div>
            {user_authority.includes(11) && (
              <div className="col-6 col-md-2 col-sm-3 form">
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
            )}
            <div className="col-6 col-md-2 col-sm-3">
              <div className="row">
                <span
                  style={{
                    color: "dimgray",
                    fontSize: "20px",
                    fontWeight: "bolder",
                  }}
                >
                  Lead Quality
                </span>
              </div>
              <div>
                {[...Array(5)].map((_, index) => (
                  <span
                    key={index}
                    onClick={() => handleClick(index + 1)}
                    style={{
                      cursor: "pointer",
                      color: index < rating ? "gold" : "gray",
                      fontSize: "25px",
                    }}
                  >
                    &#9733;
                  </span>
                ))}
              </div>
            </div>
            <div className="col-6 col-md-3 col-sm-3 mt-1 ">
              {showFeedback && (
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  rows={3}
                  cols={42}
                  placeholder="Enter Your comments *"
                  required={rating < 5}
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
              )}
            </div>
          </div>
          <div className="row">
            <div className="col-12 col-md-6 col-sm-12">
              <div className="row">
                <div className="col">
                  <div className="row" style={{ textAlign: "start" }}>
                    <span
                      style={{
                        color: "dimgray",
                        fontSize: "20px",
                        fontWeight: "bolder",
                      }}
                    >
                      Technical Contact
                      <div className="line"></div>
                    </span>
                  </div>
                </div>
              </div>
              <div className="row ">
                <div className="col-6 col-md-4 col-sm-4 form">
                  <label className="text">Technical Session</label>
                  <div
                    class="form-check form-switch "
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      gap: "10px",
                      border: "1.5px solid dimgray",
                      padding: "4px 0px",
                      borderRadius: "5px",
                      justifyContent: "center",
                    }}
                  >
                    <label
                      class="form-check-label"
                      for="flexSwitchCheckDefault"
                    >
                      No
                    </label>
                    <input
                      class="form-check-input"
                      checked={technicalSession}
                      onChange={(e) => {
                        setTechnicalSession(e.target.checked);
                        setTechnicalEngineer("");
                      }}
                      type="checkbox"
                      role="switch"
                      id="flexSwitchCheckDefault"
                      style={{ marginLeft: "0", zIndex: "1" }}
                    />
                    <label
                      class="form-check-label"
                      for="flexSwitchCheckDefault"
                    >
                      Yes
                    </label>
                  </div>
                </div>
                <div className="col-6 col-md-4 col-sm-4 form">
                  <label className="text">Technical Engineer</label>
                  <input
                    type="text"
                    class="form-control"
                    disabled={!technicalSession}
                    value={technicalEngineer}
                    onChange={(e) => setTechnicalEngineer(e.target.value)}
                    style={{
                      backgroundColor: "transparent",
                      color: "black",
                      borderColor: "dimgray",
                      borderWidth: "1.5px",
                      fontWeight: "bold",
                    }}
                  ></input>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6 col-sm-12">
              <div className="col">
                <div className="row">
                  <div className="col">
                    <div className="row" style={{ textAlign: "start" }}>
                      <span
                        style={{
                          color: "dimgray",
                          fontSize: "20px",
                          fontWeight: "bolder",
                        }}
                      >
                        Programs Interested
                        <div className="line"></div>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="row mt-2">
                  <div
                    className="col-4 col-md-3 col-sm-3"
                    style={{ textAlign: "start" }}
                  >
                    <div class="form-check">
                      <input
                        class="form-check-input"
                        type="checkbox"
                        style={{ borderColor: "dimgray" }}
                        value={"Gen AI"}
                        onChange={(e) => handleProgramsInterested(e)}
                      ></input>
                      <label
                        class="form-check-label"
                        style={{ color: "dimgray", fontWeight: "bold" }}
                      >
                        AI
                      </label>
                    </div>
                  </div>
                  <div
                    className="col-4 col-md-3 col-sm-3"
                    style={{ textAlign: "start" }}
                  >
                    <div class="form-check">
                      <input
                        class="form-check-input"
                        type="checkbox"
                        style={{ borderColor: "dimgray" }}
                        value={"Google"}
                        onChange={(e) => handleProgramsInterested(e)}
                      ></input>
                      <label
                        class="form-check-label"
                        style={{ color: "dimgray", fontWeight: "bold" }}
                      >
                        Google
                      </label>
                    </div>
                  </div>
                  <div
                    className="col-4 col-md-3 col-sm-3"
                    style={{ textAlign: "start" }}
                  >
                    <div class="form-check">
                      <input
                        class="form-check-input"
                        type="checkbox"
                        style={{ borderColor: "dimgray" }}
                        value={"Microsoft"}
                        onChange={(e) => handleProgramsInterested(e)}
                      ></input>
                      <label
                        class="form-check-label"
                        style={{ color: "dimgray", fontWeight: "bold" }}
                      >
                        Microsoft
                      </label>
                    </div>
                  </div>
                  <div
                    className="col-4 col-md-3 col-sm-3"
                    style={{ textAlign: "start" }}
                  >
                    <div class="form-check">
                      <input
                        class="form-check-input"
                        type="checkbox"
                        style={{ borderColor: "dimgray" }}
                        value={"Red Hat"}
                        onChange={(e) => handleProgramsInterested(e)}
                      ></input>
                      <label
                        class="form-check-label"
                        style={{ color: "dimgray", fontWeight: "bold" }}
                      >
                        Red Hat
                      </label>
                    </div>
                  </div>
                  <div
                    className="col-4 col-md-3 col-sm-3"
                    style={{ textAlign: "start" }}
                  >
                    <div class="form-check">
                      <input
                        class="form-check-input"
                        type="checkbox"
                        style={{ borderColor: "dimgray" }}
                        value={"IBM"}
                        onChange={(e) => handleProgramsInterested(e)}
                      ></input>
                      <label
                        class="form-check-label"
                        style={{ color: "dimgray", fontWeight: "bold" }}
                      >
                        IBM
                      </label>
                    </div>
                  </div>
                  
                  <div
                    className="col-4 col-md-3 col-sm-3"
                    style={{ textAlign: "start" }}
                  >
                    <div class="form-check">
                      <input
                        class="form-check-input"
                        type="checkbox"
                        style={{ borderColor: "dimgray" }}
                        value={"Others"}
                        checked={others}
                        onChange={(e) => setOthers(e.target.checked)}
                      ></input>
                      <label
                        class="form-check-label"
                        style={{ color: "dimgray", fontWeight: "bold" }}
                      >
                        Others
                      </label>
                    </div>
                  </div>
                  {others && (
                    <div
                      className="col-8 col-md-8 form"
                      style={{ maxWidth: "800px" }}
                    >

                      <label className="text">Others</label>
                      <input
                        type="text"
                        class="form-control"
                        value={otherProgramsInterested}
                        onChange={(e) =>
                          setOtherProgramsInterested(e.target.value)
                        }
                        style={{
                          backgroundColor: "transparent",
                          color: "black",
                          borderColor: "dimgray",
                          borderWidth: "1.5px",
                          fontWeight: "bold",
                        }}
                      ></input>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          {salesActivity &&
          <div className="row mt-2">
            <div className="col">
          <div className="row">
              <div className="col">
                <div className="row" style={{ textAlign: "start" }}>
                  <span
                    style={{
                      color: "dimgray",
                      fontSize: "20px",
                      fontWeight: "bolder",
                    }}
                  >
                    Payment Details
                    <div className="line"></div>
                  </span>
                </div>
              </div>
            </div>
            <div className="row mt-2">
            <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text required">Transaction #</label>
                <input
                  type="text"
                  class="form-control"
                  value={transactionId}
                  onChange={e => setTransactionId(e.target.value)}
                  placeholder="Transaction #"
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                  required={salesActivity}
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text required">Payment Mode</label>
                <input
                  type="text"
                  class="form-control"
                  value={paymentMode}
                  onChange={e => setPaymentMode(e.target.value)}
                  placeholder="Payment mode"
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                  required={salesActivity}
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text required">Order Value</label>
                <input
                  type="text"
                  class="form-control"
                  value={orderValue}
                  onChange={e => setOrderValue(e.target.value)}
                  placeholder="Order value"
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                  required={salesActivity}
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text required">Program Code</label>
                <input
                  type="text"
                  class="form-control"
                  value={programCode}
                  onChange={e => setProgramCode(e.target.value)}
                  placeholder="Program Code"
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                  required={salesActivity}
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text required">Program </label>
                <input
                  type="text"
                  class="form-control"
                  value={program}
                  onChange={e => setProgram(e.target.value)}
                  placeholder="Program Code"
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                  }}
                  required={salesActivity}
                ></input>
              </div>
              <div className="col-6 col-md-2 col-sm-3 form">
                <label className="text required">Date</label>
                <input
                  type="date"
                  class="form-control"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  placeholder="Program Code"
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                    fontSize:"0.75rem"
                  }}
                  required={salesActivity}
                ></input>
              </div>
              <div className="col-12 col-md-4 col-sm-6 form">
                <label className="text required">File Upload</label>
                <input
                  type="file"
                  class="form-control"
                  onChange={e => {setFileUpload(e.target.files[0]);setFileName(e.target.files[0].name)}}
                  placeholder="Program Code"
                  style={{
                    backgroundColor: "transparent",
                    color: "black",
                    borderColor: "dimgray",
                    borderWidth: "1.5px",
                    fontWeight: "bold",
                    fontSize:"0.75rem"
                  }}
                  required={salesActivity}
                ></input>
              </div>
            </div>
            </div>
          </div> }

          {/* <div className="row mt-2">
        <div className="col"> 
        <div className="row">
        <div className="col">
          <div className="row" style={{ textAlign: "start" }}>
            <span
              style={{
                color: "dimgray",
                fontSize: "20px",
                fontWeight: "bolder",
              }}
            >
              Activity           
                <div className="line"></div>
            </span>          
          </div>
        </div>
      </div>
      <div className="row ">
        <div className="col col-md-4 form">
        <label className="text">Activity Type<span style={{ color: "red" }}> *</span></label>
        <input type="text" class="form-control" value={activityType} onChange={e => setActivityType(e.target.value)} style={{backgroundColor:"transparent",color:"black",borderColor:"dimgray",borderWidth:"1.5px",fontWeight:"bold"}}  required></input>
        </div>
        <div className="col col-md-4 form">
        <label className="text">Last Activity<span style={{ color: "red" }}> *</span></label>
        <input type="text" class="form-control" value={lastActivity} onChange={e => setLastActivity(e.target.value)}  style={{backgroundColor:"transparent",color:"black",borderColor:"dimgray",borderWidth:"1.5px",fontWeight:"bold"}}  required></input>
        </div>
        
      </div></div>
        <div className="col col-md-3">
        <div className="row">
        <div className="col">
          <div className="row" style={{ textAlign: "start" }}>
            <span
              style={{
                color: "dimgray",
                fontSize: "20px",
                fontWeight: "bolder",
              }}
            >
              Payment Activity    
                <div className="line"></div>
            </span>          
          </div>
        </div>
      </div>
      <div className="row ">
        <div className="col form">
        <label className="text">Payment Pitched</label>
        <div class="form-check form-switch " style={{display:"flex",flexDirection:"row",gap:"10px",border:"1.5px solid dimgray",padding:"4px 0px",borderRadius:"5px",justifyContent:"center"}}>
            <label class="form-check-label" for="flexSwitchCheckDefault">No</label>
            <input class="form-check-input" checked={paymentPitched} onChange={e => {setPaymentPitched(e.target.checked)}} type="checkbox"  role="switch" id="flexSwitchCheckDefault" style={{marginLeft:"0",zIndex:"1"}}/>
            <label class="form-check-label" for="flexSwitchCheckDefault">Yes</label>
        </div>
        </div>
      </div>
      </div>
      <div className="col col-md-3">
        <div className="row">
        <div className="col">
          <div className="row" style={{ textAlign: "start" }}>
            <span
              style={{
                color: "dimgray",
                fontSize: "20px",
                fontWeight: "bolder",
              }}
            >
              OnBoarding Stage    
                <div className="line"></div>
            </span>          
          </div>
        </div>
      </div>
      <div className="row ">
        <div className="col form">
        <label className="text">Boarding Stage</label>
        <input type="text" class="form-control" value={onBoardingStage} onChange={e => setOnBoardingStage(e.target.value)}  style={{backgroundColor:"transparent",color:"black",borderColor:"dimgray",borderWidth:"1.5px",fontWeight:"bold"}}></input>
        </div>
      </div>
      </div>
      </div> */}
          {/* <div className="line"></div> */}
          
          <div className="row mt-4" style={{ textAlign: "center" }}>
            <div className="col">
              <button
                type="submit"
                className="btn btn-md"
                style={{
                  borderColor: "dimgray",
                  color: "dimgray",
                  borderWidth: "2px",
                  fontWeight: "bolder",
                  borderRadius: "5px",
                }}
              >
                Save
              </button>
            </div>
          </div>
      </div>
    </form>
      </div >
    </div >
  );
};
export default Lead;
