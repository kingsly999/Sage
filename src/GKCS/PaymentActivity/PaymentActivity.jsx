 import React,{useState,useEffect} from "react";
import { Modal } from "react-bootstrap";
import { MdOutlineCurrencyRupee } from "react-icons/md";
import payment from '../../images/payment.png';
import "./paymentactivity.css";
import axios from "axios";
import DownloadIcon from '@mui/icons-material/Download';
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
const Payment = () => {
  const navigate = useNavigate();
    const [showModal, setShowModal] = useState(true);
    const handleShowModal = () => setShowModal(true);
    const leadId = localStorage.getItem("leadId");
     const [isChecked, setIsChecked] = useState(false);
    const [showSecondaryModal, setShowSecondaryModal] = useState(false);
    const[leadata,setleaddata]=useState();
    const handlePrimaryClose = () =>{ setShowModal(false);  setIsChecked(false);}
    const handleSecondaryClose = () => setShowSecondaryModal(false);
    const handleSecondaryShow = () => setShowSecondaryModal(true);
    const[transnum,settransnum]=useState();
    const[paymode,setpaymode]=useState();
    const[orderval,setorderval]=useState();
    const[prgm,setprgm]=useState();
    const[date,setdate]=useState();
    const[file,setfile]=useState();
    const[leadname,setleadname]=useState();
    const[gmail,setgmail]=useState();
    const[prospectid,setprospectid]=useState();
    const[mob,setmob]=useState();
    const[paymentdoc,setpayentdoc]=useState();
    const dateTime = new Date(date);
    const formatteddate = dateTime.toLocaleDateString();
    const handleCheckboxChange = (e) => {
        setIsChecked(e.target.checked);
        if (e.target.checked) {
            console.log("Payment debited");
          }
      };
      const[paymentconfirm,setpaymentconfirm]=useState();
 
      const paymentsubmit = () => {
        // let paymentactivityData = JSON.stringify({
        //   paymentConfirmation: "y",
        // });
 
      let formData = new FormData();
      formData.append("paymentConfirmation","Y");
        axios
        .post(`${window.baseUrl}salesactivity/updatePaymentConfirmation/${leadId}`,formData, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
        .then((res) => {
          if (res.status === 200) {
            toast.success("payment verified Succesfully");
            // setTimeout(() => {
            //   window.location.reload();
            // }, 3000);
 
            navigate("/paymentPendingLeads")
          }
          console.log(res.data);
        });
      };
     
    const handleSubmit = () => {
      handlePrimaryClose();
      handleSecondaryShow();
    };
 
    const handleYes = () => {
      // Handle the confirmation logic here
      setIsChecked(true);
      handleSecondaryClose();
    //   alert('Payment verification confirmed');
    };
 
    const handleNo = () => {
        setIsChecked(false);
      handleSecondaryClose();
    };
    let fileDownload = async (fileName) => {
      try {
        window.open((`${window.baseUrl}salesactivity/download/oneDrive/certs/${fileName}/${leadId}`), {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        });
      }
      catch (e) {
        console.log(e);
      }
    }
    useEffect(() => {
     handleShowModal();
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
          setprgm(res.data.program);
          // const creationDate = res.data.createdDateTime;
          // setdate(new Date(creationDate).getFullYear()+"-"+new Date(creationDate).getMonth()+"-"+new Date(creationDate).getDate());
          // console.log(date);
          // debugger;
          setdate(res.data.date);
          setfile(res.data.fileName);
          setleadname(res.data.leadName);
          setgmail(res.data.email);
          setprospectid(res.data.prospectId);
          setmob(res.data.mobileNum);
        });
  }, []);
   
 
    return(
        <div>
         
             <Modal
        show={showModal}
     
      >
       
        <Modal.Body>
        <div className="row" >
        <div className="col col-md-4">
                <img src={payment} style={{height:"10vh",width:"5vw"}}></img>
            </div>
            <div className="col col-md-8">
            <span
              style={{
                color: "dimgray",
                fontSize: "20px",
                fontWeight: "bolder",
              }}
            >
              <u>Payment Activity</u>
            </span></div>
          </div>
          {/* <div className="row mt-1">
             <div className="col-6"><span style={{color:"black"}}>ProspectId :<span style={{fontWeight:"bolder"}}> {prospectid}</span></span></div>
             <div className="col-6"><span style={{color:"black"}}>Lead :<span style={{fontWeight:"bolder"}}> {leadname}</span></span></div>
             <div className="col-6"><span style={{color:"black"}}>Email :<span style={{fontWeight:"bolder"}}> {gmail}</span></span></div>          
             <div className="col-6"><span style={{color:"black"}}>Mobile # :<span style={{fontWeight:"bolder"}}> {mob}</span></span></div>
          </div> */}
           <div className="row mt-1">
            <div className="col-7"><label>ProspectID : </label><b> {prospectid}</b> </div>
            <div className="col"><label>Lead :</label><b> {leadname}</b></div>
          </div>
          <div className="row mt-1">
            <div className="col-7"><label>Email :</label><b> {gmail}</b></div>
            <div className="col"><label>Mobile # :</label><b> {mob}</b></div>
          </div>
          <div className="row mt-3">
            <div className="col" style={{ textAlign: "end" }}>
              <span>Transcation #</span>
            </div>
            <div className="col">
              {" "}
              <input
                type="text"
                style={{
                  borderRadius: "5px",
                  border: "1.5px solid dimgray",
                  width: "17rem",
                  height: "5vh",
                  outline: "none",
                  color:"black"
                }}
                value={transnum}
                disabled
              ></input>
            </div>
          </div>
          <div className="row mt-1">
            <div className="col" style={{ textAlign: "end" }}>
              <span>Payment Mode</span>
            </div>
            <div className="col">
              {" "}
              <input
                type="text"
                style={{
                  borderRadius: "5px",
                  border: "1.5px solid dimgray",
                  width: "17rem",
                  height: "5vh",
                  outline: "none", color:"black"
                }}
                value={paymode}
                disabled
              ></input>
            </div>
          </div>
          <div className="row mt-1">
            <div className="col" style={{ textAlign: "end" }}>
              <span>
                Order Value (<MdOutlineCurrencyRupee />)
              </span>
            </div>
            <div className="col">
              <input
                type="text"
                style={{
                  borderRadius: "5px",
                  border: "1.5px solid dimgray",
                  width: "17rem",
                  height: "5vh",
                  outline: "none", color:"black"
                }}
                disabled
                value={orderval}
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
          </div>
          <div className="row mt-1">
            <div className="col" style={{ textAlign: "end" }}>
              <span>Program</span>
            </div>
            <div className="col">
              {" "}
              <input
                type="text"
                style={{
                  borderRadius: "5px",
                  border: "1.5px solid dimgray",
                  width: "17rem",
                  height: "5vh",
                  outline: "none", color:"black"
                }}
                value={prgm}
                disabled
              ></input>
            </div>
          </div>
          <div className="row mt-1">
            <div className="col" style={{ textAlign: "end" }}>
              <span>Date</span>
            </div>
            <div className="col">
              {" "}
              <input
                type="date"
                class=""
                style={{
                  borderRadius: "5px",
                  border: "1.5px solid dimgray",
                  width: "17rem",
                  height: "5vh",
                  outline: "none",color:"black"
                }}
                value={date}
                id="dateField"
                disabled
              ></input>
            </div>
          </div>
          <div className="row mt-1">
            <div className="col col-md-5" style={{ textAlign: "end" }}>
              <span style={{marginRight:"10px"}}>File</span>
            </div>
            <div className="col">
              {" "}
              <span style={{color:"black"}}>{file} <DownloadIcon  style={{cursor:"pointer",color:"#4765CB"}}  onClick={()=> {fileDownload(file)}}/></span>
            </div>
          </div>
          <div className="row mt-3" >
            <div className="col">
            <div class="form-check" style={{marginLeft:"30%"}}>
  <input class="form-check-input custom-radio" type="radio" name="flexRadioDefault" id="flexRadioDefault1"  checked={isChecked} onChange={handleCheckboxChange} />
  <label class="form-check-label" for="flexRadioDefault1">
    <b>payment Recieved</b>
  </label>
</div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
        <button type="button" class="btn btn-primary"  onClick={e => {
    navigate('/paymentPendingLeads');
    handlePrimaryClose();
}}>
            Close
          </button>
          <button type="button" class="btn btn-primary" onClick={handleSubmit} disabled={!isChecked}>
            Submit
          </button>
        </Modal.Footer>
      </Modal>
      <Modal show={showSecondaryModal} onHide={handleSecondaryClose}>
        <Modal.Body>
        <div className="row mt-1"><div className="col" style={{textAlign:"end"}}>
                <span>Prospect Id :</span>
              </div>
              <div className="col" ><span style={{color:"black",fontWeight:"bold"}}>{prospectid}</span></div></div>
            <div className="row mt-1"><div className="col" style={{textAlign:"end"}}>
                <span>Transcation # :</span>
              </div>
              <div className="col"><span style={{color:"black",fontWeight:"bold"}}>{transnum}</span></div>
              </div>
              <div className="row mt-1"><div className="col" style={{textAlign:"end"}}>
                <span>Order Value(<MdOutlineCurrencyRupee />)  :</span>
              </div>
              <div className="col"><span style={{color:"black",fontWeight:"bold"}}>{orderval}</span></div>
              </div>
            <div className="row mt-1"><div className="col" ><b>Are you okay to proceed with payment verification?</b></div></div>
            <div className="row"><div className="col"></div></div>
        </Modal.Body>
        <Modal.Footer>
          <button type="button" className="btn btn-danger"  onClick={e => {
    navigate('/paymentPendingLeads');
    handlePrimaryClose();
}}>
            No
          </button>
          <button type="button" className="btn btn-success"  onClick={paymentsubmit}>
            Yes
          </button>
        </Modal.Footer>
      </Modal>
        </div>
    )
}
export default Payment;