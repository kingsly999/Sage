import './App.css';
import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import RequirementList from "./pages/RequirementList/RequirementList";
import Login from './pages/login/Login';
import Tabs from './Component/featuredinfo/Tabs';
import ForgotPassword from './pages/login/ForgotPassword';
import SageDashboard from './pages/SageDashboard/SageDashboard';
import 'bootstrap/dist/css/bootstrap.min.css';
import Table from "./pages/userList/Table";
import NewUser from './pages/newUser/NewUser';
import SalesManagerTable from './pages/RequirementList/SalesManagerTable';
import FormUtil from './pages/AdminUtil/FormUtil';
import AdminUtil from './pages/AdminUtil/AdminUtil';
import CustomerForm from './Component/Customer/Form/Forms';
import CustomerTable from './Component/Customer/Table/Table';
import VendorForm from './pages/Vendor/VendorForm';
//import Feedback from './pages/Vendor/Feedback';
import Feedback from './pages/Feedback/Feedback';
import Viewfeedback from './pages/Feedback/viewfeedback';
import Feedbackdata from './pages/Feedback/Feedbackdata';
import VendorTable from './pages/Vendor/VendorTable';
import TrainerTable from './pages/TrainerRegistery/TrainerTable';
import TrainerForm from './pages/TrainerRegistery/Trainer';
import SalesTarget from './pages/SalesTarget/SalesTarget';
import { ToastContainer, toast } from 'react-toastify';
import ResetPassword from './pages/PasUpdate/Pas';
import ForexList from './pages/Forex/ForexList';
import SalesReport from './pages/SalesReport/SalesReport';
import FollowUp from './pages/FollowUp/FollowUp';
import SpocTarget from './pages/SpocTarget/SpocTarget';
import GridExamples from './pages/SalesDownload/GridExamples';
import { useNavigate ,useLocation} from "react-router-dom";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import { FcExpired } from "react-icons/fc";
import { colors } from '@mui/material';
import { Color } from 'ag-grid-community';
import SageMenu from './Component/sageNMenu/sageMenu';
import NewLead from './GKCS/Lead/Lead';
import UpdateLead from './GKCS/Update_Lead/UpdateLead';
import LeadList from './GKCS/Lead_Table/table (1)';
import LeadDashboard from './GKCS/Dashboard/Dashboard';
import GKCS_leadList from './GKCS/Lead_Table/GKCS_Leads';
import InfiniteTable from './GKCS/Lead_Table/Lead_InfiniteTable';
import Payment from './GKCS/PaymentActivity/PaymentActivity';
import LMS from './GKCS/LMSDetails/LMS';
import Paymenttable from './GKCS/Lead_Table/paymentconfirmedtable';
import PaymentPendingTable from './GKCS/Lead_Table/PaymentNotConfirmedTable';
import axios from 'axios';


function App() {

  const [isIdle, setIsIdle] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const timerRef = useRef(null);
  const isPopupOpen = useRef(false);

  useEffect(() => {
    const handleUserActivity = () => {
      if (!isPopupOpen.current) {
        clearTimeout(timerRef.current);
        setIsIdle(false); // Reset idle state
        timerRef.current = setTimeout(() => {
          setIsIdle(true);
        }, 900000); // 30 minutes duration
      }
    };
 
    // Initial setup
    handleUserActivity();
 
    // Event listeners for user activity
    window.addEventListener("mousemove", handleUserActivity);
    window.addEventListener("keydown", handleUserActivity);
 
    // Cleanup
    return () => {
      clearTimeout(timerRef.current);
      window.removeEventListener("mousemove", handleUserActivity);
      window.removeEventListener("keydown", handleUserActivity);
    };
  }, []);
 
  useEffect(() => {
    if (isIdle && location.pathname !== "/") {
      setOpen(true);
      isPopupOpen.current = true;
    }
  }, [isIdle, location.pathname]);
 

 
 
// useEffect(() => {
//     console.log(location.pathname);
//     let timer;
//     const handleUserActivity = () => {
 
//       clearTimeout(timer);
//       // setIsIdle(false);
//       timer = setTimeout(() => {
//       setIsIdle(true);
//         }, 1200000);          //set Idle duration in milliseconds       
//     };
//     window.addEventListener("mousemove", handleUserActivity);
//     window.addEventListener("keydown", handleUserActivity);

// // return () => {

// //       clearTimeout(timer);
      
// //      window.removeEventListener("keydown", handleUserActivity);
// //       window.removeEventListener("mousemove", handleUserActivity);
// //     
// //      };
// }, []);

function handleLogOut(e){
  e.preventDefault();
  setOpen(false);
  isPopupOpen.current = false;
  let log = JSON.parse(sessionStorage.getItem("log"));
  log["logoutDateTime"] = Date.now();
  const timeDifference = Date.now() - log["actionDateTime"] ;
  const minutesSpent = Math.floor((timeDifference / 1000)/60);
  log["sessionTime"] = minutesSpent;

  axios.post(`${window.baseUrl}auth/logout`,log)
  .then((res)=>{
    if(res.status === 200){
      localStorage.clear(); 
      sessionStorage.clear();
      setOpen(false);
      navigate("/");
      toast.success("Logged Out Successfully");
    }
  })
  .catch((err)=>{
    setOpen(false);
    toast.error("Error while logging out");
  })
  
}


 
  const [open, setOpen] = useState(false);
  const handleMouseEnter = () => {
  clearTimeout(timerRef.current);
  };
  return (
    <div className="App">
      
       
    <ToastContainer/>
   <div className="main">
   {location.pathname === '/' ? null : <SageMenu/> }
   <Routes>
    <Route exact path="/" element={<Login />} />
    <Route exact path="/home" element={<SageDashboard />} />
    <Route exact path="/Requirement" element={<Tabs />} />
    <Route exact path="/logout" element={<Login />} />
    <Route exact path="/RequirementList" element={<RequirementList/>}/>
    <Route exact path="/Forgot" element={<ForgotPassword />} />
    <Route exact path="/userlist" element={<Table />} />
    <Route exact path="/newUser" element={<NewUser />} />
    <Route exact path="/ConsentTable" element={<SalesManagerTable/>} />
    <Route exact path="/utilForm" element={<FormUtil/>} />
    <Route exact path="/utilList" element={<AdminUtil/>} />
    <Route exact path="/Customerform" element={<CustomerForm/>} />
    <Route exact path="/CustomerTable" element={<CustomerTable/>} />
    <Route exact path="/VendorForm" element={<VendorForm/>} />
    <Route exact path="/newFeedback" element={<Feedback/>} />
    <Route exact path="/feedbackList" element={<Viewfeedback/>} />
    <Route exact path="/feedbackdata" element={<Feedbackdata/>} />
    <Route exact path="/VendorTable" element={<VendorTable/>} />
    <Route exact path="/TrainerForm" element={<TrainerForm/>} />
    <Route exact path="/TrainerTable" element={<TrainerTable/>} />
    <Route exact path="/SalesTarget" element={<SalesTarget/>} />
    <Route exact path="/changePwd" element={<ResetPassword/>} />
    <Route exact path="/forexRates" element={<ForexList/>} />
    <Route exact path="/followup" element={<FollowUp/>} />
    <Route exact path="/salesReport" element={<SalesReport/>} />
    <Route exact path="/spocTarget" element={<SpocTarget/>} />
    <Route exact path="/salesdownload" element={<GridExamples/>}/>
    <Route exact path="/leadList" element={<LeadList />} />
    <Route exact path='/getallLeads' element={<InfiniteTable/>} />
    <Route exact path="/createLead" element={<NewLead />} />
    <Route exact path="/updateLead" element={<UpdateLead />} />
    <Route exact path="/Dashboard" element={<LeadDashboard />} />
    <Route exact path="/websiteLeads" element={<GKCS_leadList />} />
    <Route exact path="/payment" element={<Payment />} />
    <Route exact path="/LMSDetails" element={<LMS />}/>
    <Route exact path="/paymentConfirmedLeads" element={< Paymenttable />} />
    <Route exact path="/paymentPendingLeads" element={< PaymentPendingTable />} />
   </Routes>
     </div>
     {isIdle && location.pathname!=="/"? ( 
          
      <Dialog open={open} onMouseEnter={handleMouseEnter}

      >
      <DialogTitle fontSize={100} align='center'><FcExpired/></DialogTitle>
      <DialogContent>
      <p><b>Session Expired!!.Please Login Again.</b></p>
      </DialogContent>
      <DialogActions style={{backgroundColor:"#ee7f7f"}}>
      <Button onClick={(e) =>handleLogOut(e)} style={{color:"white"}}>Okay</Button>
      </DialogActions>
      </Dialog>
      
        ) : (
      <p></p>
            )}
     

    </div>
  );
}

export default App;
