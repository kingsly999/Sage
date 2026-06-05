import axios from "axios";
import React ,{useEffect,useState}from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import './LMS.css'
 
const LMS = ()=>{
   
    const navigate = useNavigate();
    const[leaddata,setleaddata]=useState();
    const[transnum,settransnum]=useState();
    const[paymode,setpaymode]=useState();
    const[orderval,setorderval]=useState();
    const[prgm,setprgm]=useState();
    const[date,setdate]=useState();
    const[file,setfile]=useState();
    const[link,setlink]=useState([]);
    const[leadname,setleadname]=useState();
    const[gmail,setgmail]=useState();
    const[mob,setmob]=useState();
    const[Password,setpassword]=useState();
    const[prospectid,setprospectid]=useState();
    const leadId = localStorage.getItem("leadId");
    const [selectedOption, setSelectedOption] = useState('');
  const [learningPath, setLearningPath] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);
  const[selectedLink,setSelectedLink] = useState();
 
  useEffect(() => {
    // Check if all required fields are filled
    if (
      gmail && Password && selectedLink &&
      ((selectedOption === 'singleCourse' && prgm) ||
      (selectedOption === 'learningPath' && learningPath))
    ) {
      setIsFormValid(true);
    } else {
      setIsFormValid(false);
    }
  }, [gmail, Password, selectedLink, selectedOption, prgm, learningPath]);
 
  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
  };
    useEffect(() => {
     
        axios
           .get(`${window.baseUrl}salesactivity/salesactivity/id/${leadId}`, {
             headers: {
               Authorization: `Bearer ${localStorage.getItem("token")}`,
             },
           })
           .then((res) => {
             setleaddata(res.data);
             settransnum(res.data.transactionId);
             setpaymode(res.data.paymentMode);
             setorderval(res.data.orderValue);
            //  setprgm(res.data.program);
             setdate(res.data.date);
             setfile(res.data.fileName);
             setleadname(res.data.leadName);
             setgmail(res.data.email);
             setprospectid(res.data.prospectId);
             setmob(res.data.mobileNum);
           })
           .then((res1)=>{
            axios.get(`${window.baseUrl}LMSDetails/getlmslinks`, {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
              })
              .then((res1) => {
                setlink(res1.data);
              })
           })
     }, []);
 
 
     const paymentsubmit = () => {
        // const id = toast.loading("Please wait...", {});
        let lms = JSON.stringify({
        //   paymentConfirmation: "y",
       
      userName:leadname,
        email:gmail,
        password : Password,
        programName : prgm,
        lmsLinks : selectedLink,
        learningPath: learningPath,
        leadNumber : leaddata.leadNumber        });
 
        axios
        .post(`${window.baseUrl}LMSDetails/setLMS`,lms, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            'Content-Type': 'application/json',
          },
        })
        .then((res) => {
          if (res.status === 200) {
            toast.success("LMS Details Added Succesfully");
            navigate("/paymentConfirmedLeads")
          }
          console.log(res.data);
        })
        .catch((err) =>{
            toast.error("Error while adding LMS details");
        })
      };
    return(
<div className="container">
    <div className="row mt-4">
        <div className="col">
            <span style={{color:"dimgrey",fontWeight:"bolder",fontSize:"20px"}}><u>User Details For LMS Access</u></span>
        </div>
    </div>
    <div className="row mt-4">
        <div className="col-12 col-md-4">
       <span style={{color:"dimgrey",fontWeight:"bolder"}}>Prospect ID :<span style={{fontWeight:"bolder",color:"#4765CB"}}> {prospectid}</span></span>
        </div>
        <div className="col-12 col-md-4">
        <span style={{color:"dimgrey",fontWeight:"bolder"}}>Lead Name :<span style={{fontWeight:"bolder",color:"#4765CB"}}> {leadname}</span></span>
        </div>
        <div className="col-12 col-md-4">
        <span style={{color:"dimgrey",fontWeight:"bolder"}}>Contact # :<span style={{fontWeight:"bolder",color:"#4765CB"}}> {mob}</span></span>
        </div>
    </div>
    <div className="row mt-4">
        <div className="col">
            <span style={{color:"red"}}>Enter the Below Fields to Provide Access to LMS Portal</span>
        </div>
    </div>
    <div className="row mt-4">
      <div className="col-5" style={{textAlign:"end"}}>   <label style={{color:"dimgrey",fontWeight:"bolder"}}>Email - ID<span style={{color:"red"}}> *</span> :</label></div>
      <div className="col-7" style={{display:"flex"}}>
      <input type="text"  style={{
                  borderRadius: "5px",
                  border: "1.5px solid dimgray",
                  width: "13rem",
                  height: "5vh",
                  outline: "none",
                  color:"black",
                  // marginLeft:"0.5rem"
                }}
                value={gmail}
                onChange={(e) => setgmail(e.target.value)}></input>
      </div>
    </div>
    <div className="row mt-2">
      <div className="col-5" style={{textAlign:"end"}}><label style={{color:"dimgrey",fontWeight:"bolder"}}>Password<span style={{color:"red"}}> *</span> :</label></div>
      <div className="col-7" style={{display:"flex"}}>
      <input type="text"
             style={{
                borderRadius: "5px",
                border: "1.5px solid dimgray",
                width: "13rem",
                height: "5vh",
                outline: "none",
                color:"black",
              }}
              value={Password}
              onChange={e => setpassword(e.target.value)}
               >
              </input>
      </div>
    </div>
    <div className="row mt-2">
      <div className="col-5" style={{textAlign:"end"}}> <label style={{color:"dimgrey",fontWeight:"bolder"}}>Program Type<span style={{color:"red"}}> *</span> :</label></div>
      <div className="col-7" style={{display:"flex"}}>
      <select  value={selectedOption} onChange={handleOptionChange}
              style={{
                borderRadius: "5px",
                border: "1.5px solid dimgray",
                width: "13rem",
                height: "5vh",
                outline: "none",
                color:"black"
              }}>
              <option value="" selected hidden>Select...</option>
              <option value="singleCourse">Single Course</option>
              <option value="learningPath">Learning Path</option>
</select>
      </div>
    </div>
    <div className="row mt-2">
    {selectedOption === 'singleCourse' && (
       <div className="row">
          <div className="col-5" style={{textAlign:"end"}}> <label style={{color:"dimgrey",fontWeight:"bolder"}}>Program Name<span style={{color:"red"}}> *</span> :</label></div>
          <div className="col-7" style={{display:"flex"}}>
          <input type="text"
             style={{
                borderRadius: "5px",
                border: "1.5px solid dimgray",
                width: "13rem",
                height: "5vh",
                outline: "none",
                color:"black",marginLeft:"0.8rem"
              }}
              value={prgm}
              onChange={(e) => setprgm(e.target.value)}></input>
          </div>
       </div>)}
       {selectedOption === 'learningPath' && (
       <div className="row">
         <div className="col-5" style={{textAlign:"end"}}>  <label style={{color:"dimgrey",fontWeight:"bolder"}}>Learning Path<span style={{color:"red"}}> *</span> :</label></div>
         <div className="col-7" style={{display:"flex"}}>
         <input type="text"
             style={{
                borderRadius: "5px",
                border: "1.5px solid dimgray",
                width: "13rem",
                height: "5vh",
                outline: "none",
                color:"black",marginLeft:"0.8rem"
              }}
              value={learningPath}
              onChange={(e) => setLearningPath(e.target.value)}></input>
         </div>
       </div>)}
    </div>
    <div className="row mt-2">
      <div className="col-5" style={{textAlign:"end"}}> <label style={{color:"dimgrey",fontWeight:"bolder"}}>LMS Link<span style={{color:"red"}}> *</span> :</label></div>
      <div className="col-7" style={{display:"flex"}}>
      <select  value={selectedLink}  onChange={(e) => setSelectedLink(e.target.value)}
              style={{
                borderRadius: "5px",
                border: "1.5px solid dimgray",
                width: "13rem",
                height: "5vh",
                outline: "none",
                color:"black",marginRight:"0.8rem"
              }}>
                <option value={""} selected hidden>Select...</option>
               {link.map((link) => (
              <option key={link} value={link}>{link}</option>
            ))}
</select>
      </div>
    </div>
    <div className="row mt-4">
        <div className="col">
        <div className="tooltip-wrapper">
            <button
              style={{
                backgroundColor: isFormValid ? '#4765CB' : 'gray',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                cursor: isFormValid ? 'pointer' : 'not-allowed',
              }}
              onClick={paymentsubmit}
              disabled={!isFormValid}
            >
              Submit
            </button>
            {!isFormValid && (
              <span className="tooltip-text">Fill all the fields to submit</span>
            )}
          </div>
        </div>
    </div>
 
</div>
    )
}
export default LMS;