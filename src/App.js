import './App.css';
import React, { useState, useEffect } from "react";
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



function App() {

  const [isIdle, setIsIdle] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
 
 
useEffect(() => {

    let timer;
    const handleUserActivity = () => {
 
      clearTimeout(timer);
      // setIsIdle(false);
      timer = setTimeout(() => {
      setIsIdle(true);
        }, 12000000);          //set Idle duration in milliseconds       
    };
    window.addEventListener("mousemove", handleUserActivity);
    window.addEventListener("keydown", handleUserActivity);

// return () => {

//       clearTimeout(timer);
      
//      window.removeEventListener("keydown", handleUserActivity);
//       window.removeEventListener("mousemove", handleUserActivity);
//     
//      };
}, []);

 
  const [open, setOpen] = useState(false);

   useEffect(() => {
    if(location.pathname=="/"){
      setIsIdle(false);
    }else{
    if (isIdle) {
      setOpen(true);
   }}
  }, [isIdle]);

  
  const handleNavigate = () => {
    // setIsIdle(false);
   setOpen(false);
   navigate("/");
    localStorage.clear();
  };
  let timer;
  const handleMouseEnter = () => {
  clearTimeout(timer);
  };
  return (
    <div className="App">
      
       
    <ToastContainer/>
   <div className="main">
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
      <Button onClick={(e) =>handleNavigate(e)} style={{color:"white"}}>Okay</Button>
      </DialogActions>
      </Dialog>
      
        ) : (
      <p></p>
            )}
     

    </div>
  );
}

export default App;
