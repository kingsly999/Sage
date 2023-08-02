import { useState, useEffect, React, useMemo, useCallback} from "react";
import { useRef } from "react";
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useNavigate } from "react-router-dom";
import Switch from '@mui/material/Switch';
import Stack from '@mui/material/Stack';
import DownloadIcon from '@mui/icons-material/Download';
import EditIcon from '@mui/icons-material/Edit';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { FaRegPlusSquare     } from "react-icons/fa";
import { styled } from '@mui/material/styles';
import axios from 'axios';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import AddToPhotosIcon from '@mui/icons-material/AddToPhotos';
import './req.css';
import './preconfirmation.css';
import "./featuredInfo.css";
import Modal from 'react-bootstrap/Modal';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import addDays from "date-fns/addDays";
import SageMenu from "../../Component/sageNMenu/sageMenu";
import '../../Component/sageNMenu/sageMenu.css';
import "/node_modules/flag-icons/css/flag-icons.min.css";
import { Button } from "react-bootstrap";
import './po.css';
import nofile from "./nofile.png"
import {ReactComponent as SalesSpocIcon} from "./icons/salesspoc.svg";
import {ReactComponent as DeliverySpocIcon} from "./icons/delivery_spoc.svg";
import {ReactComponent as TrainingIcon} from "./icons/training.svg";
import {ReactComponent as ReqnoIcon} from "./icons/req_no_icon.svg";
import {ReactComponent as LocationIcon} from "./icons/location.svg";
import {ReactComponent as ModeOfDeliveryIcon} from "./icons/mode_of_delivery.svg";
import {ReactComponent as MonthIcon} from "./icons/month_icon.svg";
import {ReactComponent as ParticipantIcon} from "./icons/participant_icon.svg";
import {ReactComponent as TechnologyIcon} from "./icons/Technology.svg";
import {ReactComponent as ContactPersonIcon} from "./icons/contact_person.svg";
import {ReactComponent as DeliveryExpensesIcon} from "./icons/delivery_expense_icon.svg";
import {ReactComponent as TrainerIcon} from "./icons/trainer.svg";
import {ReactComponent as InfoIcon} from "./icons/info_icon.svg";
import {ReactComponent as PoIcon} from "./icons/po_invoice.svg";
import {ReactComponent as FileIcon} from "./icons/file_icon.svg";
import {ReactComponent as SpocIcon1} from "./icons/spoc.svg";
import {ReactComponent as DownloadIcon1} from "./icons/download_icon.svg";
import './invoice.css';
import './proposal.css';
import GaugeChart from 'react-gauge-chart';
import { toast } from 'react-toastify';
import {FaDollarSign,FaEuroSign} from "react-icons/fa";
import './preconfirm.css';
import './proposal copy.css';
import {BsFileEarmarkBinaryFill,BsCalendarEvent,BsPersonCircle,BsPersonPlusFill,BsFileEarmarkDiffFill} from "react-icons/bs";
import {BiRupee} from "react-icons/bi";
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import './Requirement.css';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import moment from 'moment';
import { confirmAlert } from 'react-confirm-alert'; // Import
import 'react-confirm-alert/src/react-confirm-alert.css' 
import { BsThreeDotsVertical,BsSave2 } from "react-icons/bs";
import { BiSolidPurchaseTagAlt } from "react-icons/bi";
import {TbFileInvoice } from "react-icons/tb";
import { PiUserList } from "react-icons/pi";

const AntSwitch = styled(Switch)(({ theme }) => ({
    width: 40,
    height: 16,
    padding: 0,
    display: 'flex',
    '&:active': {
      '& .MuiSwitch-thumb': {
        width: 15,
      },      '& .MuiSwitch-switchBase.Mui-checked': {
        transform: 'translateX(9px)',
      },
    },    '& .MuiSwitch-switchBase': {
      padding: 2,
      '&.Mui-checked': {
        transform: 'translateX(23px)',
        color: '#fff',
        '& + .MuiSwitch-track': {
          opacity: 1,
          backgroundColor: theme.palette.mode === 'dark' ? '#177ddc' : '#1890ff',
        },
      },
    },    '& .MuiSwitch-thumb': {
      boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
      width: 12,
      height: 12,
      borderRadius: 6,
      transition: theme.transitions.create(['width'], {
        duration: 200,
      }),
    },    '& .MuiSwitch-track': {
      borderRadius: 16 / 2,
      opacity: 1,
      backgroundColor:
        theme.palette.mode === 'dark' ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.25)',
      boxSizing: 'border-box',
    },
  }));
function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other} >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>);}
TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};
function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };}
export default function BasicTabs() {
  const sleep = ms => new Promise(
    resolve => setTimeout(resolve, ms)
  );    
  window.Id = localStorage.getItem("Id");
  const [value, setValue] = useState(0);
  const[lead_generation,setLead_generation] = useState('Opportunity');
    const[mode_of_delivery,setMode_of_delivery] = useState('');
    const[course_name,setCourse_name] = useState('');
    const[training_duration,setTraining_duration] = useState('');
    const[company,setCompany] = useState('');
    const[course_code,setCourse_code] = useState('');
    const[total_participant,setTotal_participant] = useState('');
    const[delivery_spoc,setDelivery_spoc] = useState('');
    const[technology,setTechnology] = useState('');
    const[customer_name,setCustomer_name] = useState('');
    const[lead_gen,setLead_gen] = useState([]);
    const[sales_spoc,setSales_spoc] = useState('');
    const[modl,setModl] = useState([]);
    const[comp,setcompany] = useState([]);
    const[tech,setTechnologys] = useState([]);
    const [open, setOpen] = useState(false);
    const[customer,setcustomer] = useState([]);
    const[del_spc,setDel_spc] = useState([]);
    const[sale_spc,setSale_spc] = useState([]);
    const [rowsData, setRowsData] = useState([{deliveryExpenseHead:"SME Cost",cost :0,days:'',pax:'',currencyType : '',costDesc : '',inrCost: '',reqId : window.Id}]);
    const[checkTraining,setCheckTraining] = useState("New");
    const[checkFlags,setCheckFlags] = useState("New");
    const[checkDeliveryExpense,setCheckDeliveryExpense] = useState("New");
    const[altTech,setAltTech] = useState("");
    let salesspcId = null;
    let salesspcName = null;
    let deliverySpocId = null;
    let deliverySpocName = null;
    const[flag_check,setFlagCheck] = useState(true);
    const [reqMonth, setReqMonth] = useState();
    const [stringmonth,setstringmonth]=useState();
    const[reqLocation,setReqLocation] = useState('');
    const[seqNumber,setSeqNumber] = useState('');
    const[adhocNum,setadhocNum]=useState('')
    const[reqRemarks,setReqRemarks] = useState('');
    const[customerName,setCustomerName] = useState([]);
    const[conPerName,setContactperson] = useState([]);
    const[contact_person_name,setContact_person_name]=useState('');
    const [conPerMob,setconPerMob]=useState('');
    const[reqTotalExpense,setReqTotalExpense] = useState(0);
    const[deliveryTotalExpense,setDeliveryTotalExpense] = useState(0);
    const[forexLastUpdatedDate,setForexLastUpdatedDate] = useState(''); 
    const[salesSpocId,setSalesSpocId] = useState('');
    const[checkManagerConsent,setCheckManagerConsent] = useState();
    const[requirementPoValue,setRequirementPoValue] = useState();
    const[requirementPoDate,setRequirementPoDate] = useState();
    const[loggedInDeliverySpocId,setLoggedInDeliverySpocId] = useState('');
    const[updateid,setupdateid]=useState(false);
    const[expForm,setexpForm]=useState();
    const[expFormName,setexpFormName]=useState();
    var delspc = delivery_spoc.split(',');
    const user_authority = localStorage.getItem('user_authority');
    const[user,setUser] = useState("");
    const[read,setRead] = useState(false);
    const[hide,sethide]=useState(false);
    const Summary_reqdet=[{name:'Requirement Number',value:seqNumber},
    {name:'Sales Spoc',value:user},
    {name:'Delivery Spoc',value:delivery_spoc},
    {name:'Estimate Cost',value:'₹'+reqTotalExpense},
    {name:'PO Date',value:requirementPoDate!==''?requirementPoDate:'none'}];
    const Summary_trainingdet=[{name:'Customer Name',value:customerName},
    {name:'Company',value:company},
    {name:'Course Code',value:course_code},
    {name:'Course name',value:course_name},
    {name:'Technology',value:technology},
    {name:'Month',value:stringmonth},
    {name:'Mode OF Delivery',value:mode_of_delivery},
    {name:'Total Participant',value:total_participant},
    {name:'Location',value:reqLocation},
    {name:'Training Duration',value:training_duration}
 ];
    const[contingency,setContingency] = useState(0);
    const[checkPo,setCheckPo] = useState('');
    const[checkInvoice,setCheckInvoice] = useState('');
    const[checkPayment,setCheckPayment] = useState(false);
    const[checkPaymentStatus,setCheckPaymentStatus] = useState(true);
    const[tentativePaymentDate,setTentativePaymentDate] = useState();
    const[financestatus,setFinnceStatus]=useState(null);
    const[tentativePayment,setTentativePayment] = useState();
    const[salesExpenses,setSalesExpenses] = useState(0);
    const[checkInvoiceSubmit,setCheckInvoiceSubmit] = useState(true);
    const[checkProspectSubmit,setCheckProspectSubmit] = useState(false);
    const[checkQualifiedSubmit,setCheckQualifiedSubmit] = useState(false);
    const[checkProposalSubmit,setCheckProposalSubmit] = useState(false);
    const[checkPoSubmit,setCheckPoSubmit] = useState(false);
    const[checkPreClosureSubmit,setCheckPreClosureSubmit] = useState(false);
    const[checkclosereqsubmit,setclosereqsubmit]=useState(true);
    
    
    // //pre-closure    
    const[fromdate,setFromdate]=useState();
    const[todate,setTodate]=useState();
    const[zone,setZone]=useState();
    // const[days,setDays]=useState();
    const[hours,setHours]=useState();
    const[timings,setTimings]=useState();
    const[name,setName]=useState();
    const[number,setNumber]=useState();
    const[venue,setVenue]=useState();
    // const[notes,setNotes]=useState();
    const[preclosremarks,setRemarks]=useState();
    const[tov,setTov]=useState();
    const[doc,setDoc]=useState();
    const[checkCostPerDay,setCheckCostPerDay] = useState(false);
    const[podelay,setPodelay]=useState();
    const[updatebtn,setUpdatebtn]=useState(0);
   
    useEffect(() => {
      axios
        .get(`${window.baseUrl}rates/getRates`)
        .then((res) => {
          setUsd(Math.round(res.data.usd * 1e2)/1e2);
          setSgd(Math.round(res.data.sgd * 1e2)/1e2);
          setEur(Math.round(res.data.eur * 1e2)/1e2);
          setBufferUsd(Math.round(res.data.usd * 1e2)/1e2);
          setBufferSgd(Math.round(res.data.sgd * 1e2)/1e2);
          setBufferEur(Math.round(res.data.eur * 1e2)/1e2);
          setForexLastUpdatedDate(new Date(res.data.datetime).toLocaleString());        
        })
        .catch((error) => {
          console.log(error);
        }); }, []); 
    let  fileDownload = async(fileName) =>{
      try{
        window.open((`${window.baseUrl}download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`),{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }});}
      catch(e){
        console.log(e);
      }}
      let  ProspectFileDownload = async(fileName) =>{
        try{
          window.open((`${window.baseUrl}requirement/download/oneDrive/docs?id=${window.Id}&fileName=${fileName}`),{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }});}
        catch(e){
          console.log(e);}}
      let  invoicefileDownload = async(fileName) =>{
        try{
          window.open((`${window.baseUrl}Invoice/download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`),{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }});}
        catch(e){
          console.log(e);
        }}
        let  POfileDownload = async(fileName) =>{
          try{
            window.open((`${window.baseUrl}purchaseOrder/download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`),{
              headers: {
                'Authorization': `Bearer ${localStorage.getItem("token")}`
              }});}
          catch(e){
            console.log(e);
          }}
         let  PreclosurefileDownload = async(fileName) =>{
          try{
            window.open((`${window.baseUrl}preClosure/download/oneDrive/docs?reqId=${window.Id}&fileName=${fileName}`),{
              headers: {
                'Authorization': `Bearer ${localStorage.getItem("token")}`
              }});}
          catch(e){
            console.log(e);
          }}
         let  PaymentfileDownload = async(fileName) =>{
          try{
            window.open((`${window.baseUrl}payment/download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`),{
              headers: {
                'Authorization': `Bearer ${localStorage.getItem("token")}`
              }});}
          catch(e){
            console.log(e);
          }}  
  
     let  samplefiledownload = async(fileName) =>{
      try{
        window.open((`${window.baseUrl}postTraining/download/oneDrive/Template?fileName=${fileName}`),{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }});}
      catch(e){
        console.log(e);
      }}
     
      let fileDelete = async (fileName) => {
        const Id = toast.loading("Please wait...",{
        })
        const config ={
          headers : {'Content-Type' :  'multipart/form-data',
          'Authorization': `Bearer ${localStorage.getItem("token")}`}
        }     
        console.log(fileName); 
      try{
      let res = await axios.post(`${window.baseUrl}deleteData/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`,config);
      if(res.status === 200){
        toast.update(Id, { render: "File Deleted Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
        setexpFormName('');
      }}
      catch(e){
        toast.update(Id, { render: "Error while Deleting the File !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
      }}
      let prospectFileDelete = async (fileName) => {
        const Id = toast.loading("Please wait...",{
        })
        const config ={
          headers : {'Content-Type' :  'multipart/form-data',
          'Authorization': `Bearer ${localStorage.getItem("token")}`}
        }     
        console.log(fileName);
      try{
      let res = await axios.post(`${window.baseUrl}requirement/deleteData/oneDrive/docs?id=${window.Id}&fileName=${fileName}`,config);
      if(res.status === 200){
        toast.update(Id, { render: "File Deleted Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
        setProspectFileUploadName('');
      }}
      catch(e){
        toast.update(Id, { render: "Error while Deleting the File !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
      }}
      let invoicefileDelete = async (fileName) => {
        const Id = toast.loading("Please wait...",{
        })
        const config ={
          headers : {'Content-Type' :  'multipart/form-data',
          'Authorization': `Bearer ${localStorage.getItem("token")}`}
        }     
        console.log(fileName);  
      try{
      let res = await axios.post(`${window.baseUrl}Invoice/deleteData/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`,config);
      if(res.status === 200){
        toast.update(Id, { render: "File Deleted Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
        setInvoiceFileUploadsName('');
      }}
      catch(e){
        toast.update(Id, { render: "Error while Deleting the File !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
      }}
      let POfileDelete = async (fileName) => {
        const Id = toast.loading("Please wait...",{
        })
        const config ={
          headers : {'Content-Type' :  'multipart/form-data',
          'Authorization': `Bearer ${localStorage.getItem("token")}`}
        }    
        console.log(fileName); 
      try{
      let res = await axios.post(`${window.baseUrl}purchaseOrder/deleteData/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`,config);
      if(res.status === 200){
        toast.update(Id, { render: "File Deleted Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
        setFileName('');
      }}
      catch(e){
        toast.update(Id, { render: "Error while Deleting the File !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
      }}
      let PaymentfileDelete = async (fileName) => {
        const Id = toast.loading("Please wait...",{
        })
        const config ={
          headers : {'Content-Type' :  'multipart/form-data',
          'Authorization': `Bearer ${localStorage.getItem("token")}`}
        }      
        console.log(fileName);   
      try{
      let res = await axios.post(`${window.baseUrl}payment/deleteData/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`,config);
      if(res.status === 200){
        toast.update(Id, { render: "File Deleted Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
        setFileName('');
      }}
      catch(e){
        toast.update(Id, { render: "Error while Deleting the File !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
      }}
      useEffect(() => {
        if(window.Id != null){
          axios
         .get(`${window.baseUrl}postTraining/trainingDetails?reqSqnNumber=${seqNumber}`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then((res) => {
          console.log(res);
        })}},[]);
      useEffect(() => {
          console.log(user_authority.length);
          if(user_authority.length === 1 && user_authority.includes(5) ){ 
            setUser(localStorage.getItem('user_id')+"-"+localStorage.getItem('user_name'));          
          if(window.Id != null){
          axios
         .get(`${window.baseUrl}requirement/getReq/`+window.Id,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }})
         .then((res) => {
          if(res.data != ''){
          if(res.data.deliverySpocId === ''){
            setDelivery_spoc('');
          }else{
            var dels = res.data.deliverySpocId+','+res.data.deliverySpocName;
            setDelivery_spoc(dels);
          }
          setCheckProspectSubmit(true)
          setLead_generation(res.data.leadstage);
          setFinnceStatus(res.data.financeStatus);
           setMode_of_delivery(res.data.modeOfDelivery);
           setTotal_participant(res.data.noOfParticipants);
           setCustomer_name(res.data.customerName);
           setCustomerName(res.data.customerName);
           fetch(`${window.baseUrl}customer/getContphoneConNameByCusName?customer_name=${res.data.customerName}&user_id=${localStorage.getItem("user_id")}`,{
             headers: {
                 'Authorization': `Bearer ${localStorage.getItem("token")}`
              }})
 .then(res => res.json() )
 .then(record => {
  let resetRecs = [];
  for(let i=0;i<record.length;i++){
      let contactPersonDetails = [];    
      let obj = {};
      obj.conPerName=record[i].contactPersonName;
      obj.mobileNum=record[i].contactMobileNumber;
      contactPersonDetails.push(obj);
      let newRec = record[i];
      newRec.contactPersonDetails=contactPersonDetails;
      resetRecs.push(newRec);
  }
setContactperson(resetRecs);
 });
           setContact_person_name(res.data.contactPersonName);
           setconPerMob(res.data.mobileNo);
           setReqMonth(new Date(res.data.month));
           setstringmonth(res.data.month);
           setTraining_duration(res.data.trainingDuration);
           setCompany(res.data.company);
           setCourse_code(res.data.coursecode);          
           setReqTotalExpense(Number(res.data.totalExpense).toLocaleString("en-IN"));          
           setDeliveryTotalExpense(res.data.totalExpense);         
           setexpFormName(res.data.expForm);
           setProspectFileUploadName(res.data.reqForm);
           setTechnology(res.data.technology);
           setupdateid(true);
           console.log('updateid',updateid);
           if(res.data.technology === "Others"){
            setFlagCheck(false);           
           }
           setCourse_name(res.data.coursename);
           setAltTech(res.data.altTech);
          setUser(res.data.salesSpocId+"-"+res.data.salesSpocName);
          setReqLocation(res.data.location);
            setSeqNumber(res.data.reqSqnNumber);
            setadhocNum(res.data.adhocSqnNumber);
            setSalesSpocId(res.data.salesSpocId);
            setCheckManagerConsent(res.data.managerConsent);
            setLoggedInDeliverySpocId(res.data.deliverySpocId);
          }})  
         axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${1}`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }})
        .then((res) => {
          if(res.data != ''){
            setReqRemarks(res.data.remarks);
          }})
        axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${2}`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }})
        .then((res) => {
          if(res.data != ''){
            setPreConRemarks(res.data.remarks);
          }})
        axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${4}`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }})
        .then((res) => {
          if(res.data != ''){
            setPoRemarks(res.data.remarks);
          }})        
         axios
                  .get(`${window.baseUrl}getDeliveryData/${window.Id}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }})
                  .then((res) => {
                    if(res.data != ''){
                      setCheckDeliveryExpense("Update");
                    setRowsData(res.data);
                    setPropRowsData(res.data);
                    }})
                  .catch((error) => {
                  console.log(error);
                  });                   
                  axios.get(`${window.baseUrl}getTrainingByReq/${window.Id}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }})
                  .then((res)=>{                    
                    if(res.data != ''){                      
                    setCheckQualifiedSubmit(true);
                    setPre_month(new Date(res.data.month));
                    setPrecourseCode(res.data.courseCode);
                    setPrecourseName(res.data.courseName);
                    setPrelocation(res.data.trainingLocation);
                    setChecktechcall(res.data.techCall);
                    settrainer_id(res.data.trainerId+","+res.data.trainerName);
                    setTrainerName(res.data.trainerName);
                    setDays(res.data.numberOfTrainingDays);
                    setPropTotalDays(res.data.numberOfTrainingDays);
                    setPropTotalParticipants(res.data.totalParticipants);
                    setCheckTraining("Update");
                    setTechCallDate(res.data.techCallDate);
                    setTrainerAvalilableDates(res.data.availableDates);
                    setPreTotalParticipants(res.data.totalParticipants);
                    axios.get(`${window.baseUrl}trainerdetails/get/${res.data.trainerId}`,{
                      headers: {
                        'Authorization': `Bearer ${localStorage.getItem("token")}`
                      }})
                    .then((res) => {
                      console.log(res.data);
                      setTrainerAbroad(Number(res.data.costingAbroad).toLocaleString("en-IN"));
                      setTrainerIndia(Number(res.data.costingIndia).toLocaleString("en-IN"));
                      if(res.data.type === "Vendor"){
                        setTrainerCompany(res.data.vendor[0].vendorCompName); 
                      }
                      else if(res.data.type === "GKT"){
                        setTrainerCompany(res.data.type);
                      }
                      else{
                        setTrainerCompany(res.data.brand);
                      }})}});
                  axios.get(`${window.baseUrl}Flags/getFlag/req/${window.Id}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }})
                  .then((res)=>{
                    if(res.data.flagId != null){  
                      setCheckFlags("Update");
                    console.log(res.data);
                    setCheckAccom(res.data.accomodation);
                    setCheckPerDiem(res.data.perDiem);
                    setCheckTravel(res.data.travel);
                    setCheckVenue(res.data.venue);
                    setCheckVisa(res.data.visa);
                    setChecklocalCharges(res.data.localCharges);
                    setBufferEur(res.data.buffEUR);
                    setBufferSgd(res.data.buffSGD);
                    setBufferUsd(res.data.buffUSD);
                    setPropUsd(res.data.usd);
                    setPropSgd(res.data.sgd);
                    setPropEur(res.data.eur);
                    setPropBuffUsd(res.data.buffUSD);
                    setPropBuffSgd(res.data.buffSGD);
                    setPropBuffEur(res.data.buffEUR);
                    setPropTravel(res.data.travel);
                    setPropAccom(res.data.accomodation);
                    setPropPerdiem(res.data.perDiem);
                    setPropLocalCharges(res.data.localCharges);
                    setPropVenue(res.data.venue);
                    setPropVisa(res.data.visa);                   
                    }})}       
        axios.get(`${window.baseUrl}proposal/findProposal/reqId/${window.Id}`,{
                          headers: {        
                            'Authorization': `Bearer ${localStorage.getItem("token")}`        
                          }})       
                                    .then(res => {         
                                      if(res.data){         
                                        console.log(res.data);
                                         if(user_authority.includes(4) || user_authority.includes(6)){
                                          sethide(true);
                                         }
                                         if(res.data.costPerDay > 0){
                                          setCheckCostPerDay(true);
                                         }        
                                        console.log(deliveryTotalExpense); 
                                             
                                        setCheckProposalSubmit(true);         
                                      setCostPerDay(res.data.costPerDay);         
                                      settotalOrderValue(res.data.totalOrderValue);           
                                      setRemarketPercent(res.data.reMarketerPercent);         
                                      setRemarketer(res.data.reMarketerValue);         
                                      setContingencyPercent(res.data.contingencyPercent);         
                                      setContingency(res.data.contingencyValue);  
                                           
                                      axios.get(`${window.baseUrl}requirement/getReq/`+window.Id,{         
                                        headers: {          
                                          'Authorization': `Bearer ${localStorage.getItem("token")}`          
                                          }          
                                      }).then((response) => {          
                                        setSalesExpenses(res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense );          
                                        setRevenue(res.data.totalOrderValue - (res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense));          
                                        setGrossProfitPercent((res.data.totalOrderValue - (res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense))/res.data.totalOrderValue * 100);        
                                      })                                                    
                                      setSalesExpenses(res.data.reMarketerValue + res.data.contingencyValue + reqTotalExpense);         
                                      setGrossProfitPercent(res.data.grossProfitPercent);         
                                      totalExpense = res.data.totalExpense;
                                      setPropRemarks(res.data.salesSpocRemarks)
                                      setPropManagerRemarks(res.data.salesManagerRemarks);
                                      }
                                    })          
                  axios.get(`${window.baseUrl}preClosure/get/reqId/${window.Id}`,{
                    headers:{
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) =>{
                    if(res.data !=''){                     
                      console.log(res.data);
                      setCheckPreClosureSubmit(true);
                      setFromdate(res.data.fromDate);
                      setTodate(res.data.toDate);
                      setZone(res.data.timeZone );
                      setDays(res.data.noOfDays);
                      setHours(res.data.noOfHours);
                      setTimings(res.data.timings);
                      setName(res.data.contactPerName);
                      setNumber(res.data.mobileNo);
                      setVenue(res.data.venue);
                      setTov(res.data.totalOrderValue);
                      // setNotes(res.data.notes);
                      setPodelay(res.data.podelay);
                      setRemarks(res.data.salesSpocRemarks);
                      
                      setpremanagerremarks(res.data.salesManagerRemarks);
                      setManagerConsent2(res.data.managerConsent2);
                      setPreClosureDocName(res.data.preClosureDocName);
                      setDoc(res.data.preClosureDocName);
                      setaprvrjct2(res.data.managerConsent2AprvRjct);
                       setUpdatebtn(1);
                    }
                  }
                  )           
        axios.get(`${window.baseUrl}purchaseOrder/getPO/reqId/${window.Id}`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then((res) =>{
          if(res.data  != ''){
         console.log(res.data);
         setCheckPoSubmit(true);
         setCheckPo("Update");
         setPoDate(res.data.poDate);
         setFileName(res.data.poDocName);
         setpo_values(Number(res.data.poValue));  
         setpo_numbers(res.data.poNumber);
         setRequirementPoValue(Number(res.data.poValue).toLocaleString("en-IN"));
         setRequirementPoDate(res.data.poDate);
          }
        }
        )
        axios.get(`${window.baseUrl}Invoice/getInvoice/reqId/${window.Id}`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then((res) =>{
          if(res.data  != ''){
         console.log(res.data);
         setCheckInvoiceSubmit(false);
         setCheckInvoice("Update");
        setInvoiceValue(res.data.invoiceValue);
        setInvoiceFileUploadsName(res.data.invoiceDocName);
        setInvoiceNumber(res.data.invoiceNumber);
        setInvoiceDate(res.data.invoiceDate);
        setCheckPayment(true);
        setTentativePayment(res.data.tentativeOption);
        handleTentativePayment(res.data.invoiceDate,res.data.tentativeOption);
        // setTentativePaymentDate(new Date(new Date(res.data.invoiceDate).getFullYear(),new Date(res.data.invoiceDate).getMonth(),new Date(res.data.invoiceDate).getDate()+Number(res.data.tentativeOption)).toLocaleDateString());       
          }
        }
        )
        axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${5}`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then((res) => {
          if(res.data != ''){
            setInvoiceRemarks(res.data.remarks);
          }
        })  
          }
              else if(user_authority.length===1 && user_authority.includes(6)){
                if(window.Id != null){
                  axios
                 .get(`${window.baseUrl}requirement/getReq/`+window.Id,{
                  headers: {
                    'Authorization': `Bearer ${localStorage.getItem("token")}`
                  }
                })
                 .then((res) => {
                  console.log(res);               
                  axios
            .get(`${window.baseUrl}requirement/getDeliverySpocs/${res.data.deliverySpocId}`,{
              headers: {
                'Authorization': `Bearer ${localStorage.getItem("token")}`
              }
            })
            .then((response) => {
              setDeliverySpocList(response.data);
            })
            .catch((error) => {
              console.log(error);
            });
            if(res.data.deliverySpocId === ''){
              setDelivery_spoc('');
            }
            else{
              var dels = res.data.deliverySpocId+','+res.data.deliverySpocName;
              setDelivery_spoc(dels);
            }
            setReqTotalExpense(Number(res.data.totalExpense).toLocaleString("en-IN"));           
            setDeliveryTotalExpense(Number(res.data.totalExpense));
            setCheckProspectSubmit(true)
             setupdateid(true);
             setFinnceStatus(res.data.financeStatus);
             setexpFormName(res.data.expForm);
                   setLead_generation (res.data.leadstage);
                   setMode_of_delivery(res.data.modeOfDelivery);
                   setTotal_participant(res.data.noOfParticipants);
                   setCustomer_name(res.data.customerName);
                   setCustomerName(res.data.customerName);
                   fetch(`${window.baseUrl}customer/getContphoneConNameByCusName?customer_name=${res.data.customerName}&user_id=${localStorage.getItem("user_id")}`,{
                    headers: {
                   'Authorization': `Bearer ${localStorage.getItem("token")}`
                   }
                    })
                    .then(res => res.json() )
                    .then(record => {
                      let resetRecs = [];
                      for(let i=0;i<record.length;i++){
                          let contactPersonDetails = [];    
                          let obj = {};
                          obj.conPerName=record[i].contactPersonName;
                          obj.mobileNum=record[i].contactMobileNumber;
                          contactPersonDetails.push(obj);
                          let newRec = record[i];
                          newRec.contactPersonDetails=contactPersonDetails;
                          resetRecs.push(newRec);
                      }                   
                    setContactperson(resetRecs);
                  //  setContactperson(record);
                    });
                   setContact_person_name(res.data.contactPersonName);
           setconPerMob(res.data.mobileNo);
                   setReqMonth(new Date(res.data.month));
                   setstringmonth(res.data.month);
                   setTraining_duration(res.data.trainingDuration);
                   setCompany(res.data.company);
                   setCourse_code(res.data.coursecode);
                   setTechnology(res.data.technology);
                   setCourse_name(res.data.coursename);
                   setPre_month(new Date(res.data.month));
                   setPrecourseCode(res.data.coursecode);
                   setDays(res.data.trainingDuration);
                   setPrecourseName(res.data.coursename);
                   setAltTech(res.data.altTech);  
                   setProspectFileUploadName(res.data.reqForm);
                  setUser(res.data.salesSpocId+"-"+res.data.salesSpocName);
                  setPreTotalParticipants(res.data.noOfParticipants);
                  setReqLocation(res.data.location);
                  setSeqNumber(res.data.reqSqnNumber);
                  setadhocNum(res.data.adhocSqnNumber);
                  setPrelocation(res.data.location);
                  setSalesSpocId(res.data.salesSpocId);
                  setCheckManagerConsent(res.data.managerConsent);
                  setLoggedInDeliverySpocId(res.data.deliverySpocId);
axios({
      method:'Post',
      url:`${window.baseUrl}postTraining/trainingDetails?reqSqnNumber=${res.data.reqSqnNumber}`,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`,
        'Content-Type':'multipart/form-data'
      }
    })
    .then((res) => {
      setClient(res.data.client);
      setCheckAttendance(false);
      setAttendanceFileName(res.data.attendancefile);
      setTrainingCourseName(res.data.coursename);
      setTrainingTotalParticipants(res.data.participantscount);
      setTrainingStartDate(res.data.fromdate);
      setTrainingEndDate(res.data.enddate);
      if(res.data.attendancefile !== null){
        setCheckStatus(true);}
      setReportsFileName(res.data.postTrainingReport);
      setCertificatesFileName(res.data.certificate);
    })                  
      })
                 axios
                  .get(`${window.baseUrl}getDeliveryData/${window.Id}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) => {
                    if(res.data != ''){
                      setCheckDeliveryExpense("Update");
                    setRowsData(res.data);
                    setPropRowsData(res.data);
                    }
                  })
                  .catch((error) => {
                  console.log(error);
                  });                   
                  axios.get(`${window.baseUrl}getTrainingByReq/${window.Id}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res)=>{
                    if(res.data != ''){
                      setCheckQualifiedSubmit(true);
                    setPre_month(new Date(res.data.month));
                    setPrecourseCode(res.data.courseCode);
                    setPrecourseName(res.data.courseName);
                    setPrelocation(res.data.trainingLocation);
                    setChecktechcall(res.data.techCall);
                    settrainer_id(res.data.trainerId+","+res.data.trainerName);
                    setTrainerName(res.data.trainerName);
                    setDays(res.data.numberOfTrainingDays);
                    setPropTotalDays(res.data.numberOfTrainingDays);
                    setPropTotalParticipants(res.data.totalParticipants);
                    setCheckTraining("Update");
                    setTechCallDate(res.data.techCallDate);
                    setTrainerAvalilableDates(res.data.availableDates);
                    setPreTotalParticipants(res.data.totalParticipants);
                    axios.get(`${window.baseUrl}trainerdetails/get/${res.data.trainerId}`,{
                      headers: {
                        'Authorization': `Bearer ${localStorage.getItem("token")}`
                      }
                    })
                    .then((res) => {
                      console.log(res.data);
                      setTrainerAbroad(Number(res.data.costingAbroad).toLocaleString("en-IN"));
                      setTrainerIndia(Number(res.data.costingIndia).toLocaleString("en-IN"));
                      if(res.data.type === "Vendor"){
                        setTrainerCompany(res.data.vendor[0].vendorCompName); 
                      }
                      else if(res.data.type === "GKT"){
                        setTrainerCompany(res.data.type);
                      }
                      else{
                        setTrainerCompany(res.data.brand);
                      }
                    })
                    }                    
                  });
                  axios.get(`${window.baseUrl}Flags/getFlag/req/${window.Id}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res)=>{
                    if(res.data.flagId != null){  
                      setCheckFlags("Update");
                    console.log(res.data);
                    setCheckAccom(res.data.accomodation);
                    setCheckPerDiem(res.data.perDiem);
                    setCheckTravel(res.data.travel);
                    setCheckVenue(res.data.venue);
                    setCheckVisa(res.data.visa);
                    setChecklocalCharges(res.data.localCharges);
                    setBufferEur(res.data.buffEUR);
                    setBufferSgd(res.data.buffSGD);
                    setBufferUsd(res.data.buffUSD);                    
                    }
                  })
                  axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${1}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) => {
                    if(res.data != ''){
                      setReqRemarks(res.data.remarks);
                    }
                  })
                  axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${2}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) => {
                    if(res.data != ''){
                      setPreConRemarks(res.data.remarks);
                    }
                  })
axios.get(`${window.baseUrl}proposal/findProposal/reqId/${window.Id}`,{
                headers: {
                  'Authorization': `Bearer ${localStorage.getItem("token")}`
                }
              })
                          .then(res => {
                            if(res.data){
                              console.log(res.data);
if(user_authority.includes(4) || user_authority.includes(6)){
  sethide(true);
 }
 if(res.data.costPerDay > 0){
  setCheckCostPerDay(true);
 }
                              console.log(deliveryTotalExpense);
                              setCheckProposalSubmit(true);
                            setCostPerDay(res.data.costPerDay);
                            settotalOrderValue(res.data.totalOrderValue);  
                            setRemarketPercent(res.data.reMarketerPercent);
                            setRemarketer(res.data.reMarketerValue);
                            setContingencyPercent(res.data.contingencyPercent);
                            setContingency(res.data.contingencyValue);
                            axios.get(`${window.baseUrl}requirement/getReq/`+window.Id,{
                              headers: {
                                'Authorization': `Bearer ${localStorage.getItem("token")}`
                                }
                            }).then((response) => {
                              setSalesExpenses(res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense );
                              setRevenue(res.data.totalOrderValue - (res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense));
                              setGrossProfitPercent((res.data.totalOrderValue - (res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense))/res.data.totalOrderValue * 100);
                            })
                            setSalesExpenses(res.data.reMarketerValue + res.data.contingencyValue + reqTotalExpense);
                            setGrossProfitPercent(res.data.grossProfitPercent);
                            totalExpense = res.data.totalExpense;
                            setPropRemarks(res.data.salesSpocRemarks)
                            setPropManagerRemarks(res.data.salesManagerRemarks);
                            }
                          })
axios.get(`${window.baseUrl}preClosure/get/reqId/${window.Id}`,{
  headers:{
    'Authorization': `Bearer ${localStorage.getItem("token")}`
  }
})
.then((res) =>{
  if(res.data !=''){  
    console.log(res.data);
    setCheckPreClosureSubmit(true);
    setFromdate(res.data.fromDate);
    setTodate(res.data.toDate);
    setZone(res.data.timeZone );
    setDays(res.data.noOfDays);
    setHours(res.data.noOfHours);
    setTimings(res.data.timings);
    setName(res.data.contactPerName);
    setNumber(res.data.mobileNo);
    setVenue(res.data.venue);
    setTov(res.data.totalOrderValue);
    // setNotes(res.data.notes);
    setRemarks(res.data.salesSpocRemarks);
    setpremanagerremarks(res.data.salesManagerRemarks);
    setManagerConsent2(res.data.managerConsent2);
    setaprvrjct2(res.data.managerConsent2AprvRjct);
    setPodelay(res.data.podelay);
    setDoc(res.data.preClosureDocName);
    setPreClosureDocName(res.data.preClosureDocName);
     setUpdatebtn(1);
  }
}
)  
                  axios.get(`${window.baseUrl}purchaseOrder/getPO/reqId/${window.Id}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) =>{
                    if(res.data  != ''){
                      setCheckPo("Update");
                      setCheckPoSubmit(true);
                   console.log(res.data);
                   setPoDate(res.data.poDate);
                   setFileName(res.data.poDocName);
                   setpo_values(Number(res.data.poValue));
                   setpo_numbers(res.data.poNumber);
                   setRequirementPoValue(Number(res.data.poValue).toLocaleString("en-IN"));
                   setRequirementPoDate(res.data.poDate);
                    }
                  }
                  )         
                  axios.get(`${window.baseUrl}Invoice/getInvoice/reqId/${window.Id}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) =>{
                    if(res.data  != ''){
                   console.log(res.data);
                   setCheckInvoiceSubmit(false);
                   setCheckInvoice("Update");
                  setInvoiceValue(res.data.invoiceValue);
                  setInvoiceFileUploadsName(res.data.invoiceDocName);
                  setInvoiceNumber(res.data.invoiceNumber);
                  setInvoiceDate(res.data.invoiceDate);
                  setCheckPayment(true);
                  setTentativePayment(res.data.tentativeOption);
                  handleTentativePayment(res.data.invoiceDate,res.data.tentativeOption);
                  // setTentativePaymentDate(new Date(new Date(res.data.invoiceDate).getFullYear(),new Date(res.data.invoiceDate).getMonth(),new Date(res.data.invoiceDate).getDate()+Number(res.data.tentativeOption)).toLocaleDateString());
                    }
                  }
                  )
                  axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${4}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) => {
                    if(res.data != ''){
                      setPoRemarks(res.data.remarks);
                    }
                  })
              }           
  } 
  else if(user_authority.includes(10) || user_authority.includes(8)){ 
    setUser(localStorage.getItem('user_id')+"-"+localStorage.getItem('user_name'));  
  if(window.Id != null){
  axios
 .get(`${window.baseUrl}requirement/getReq/`+window.Id,{
  headers: {
    'Authorization': `Bearer ${localStorage.getItem("token")}`
  }
})
 .then((res) => {
  if(res.data != ''){
  if(res.data.deliverySpocId === ''){
    setDelivery_spoc('');
  }
  else{
    var dels = res.data.deliverySpocId+','+res.data.deliverySpocName;
    setDelivery_spoc(dels);
  }
  setCheckProspectSubmit(true)
  setLead_generation(res.data.leadstage);
   setMode_of_delivery(res.data.modeOfDelivery);
   setTotal_participant(res.data.noOfParticipants);
   setFinnceStatus(res.data.financeStatus);
   setCustomer_name(res.data.customerName);
   setCustomerName(res.data.customerName);
   setManagerConsent2(res.data.managerConsent2);
   setaprvrjct2(res.data.managerConsent2AprvRjct);
   fetch(`${window.baseUrl}customer/getContphoneConNameByCusName?customer_name=${res.data.customerName}&user_id=${localStorage.getItem("user_id")}`,{
headers: {
'Authorization': `Bearer ${localStorage.getItem("token")}`
}
})
.then(res => res.json() )
.then(record => {
let resetRecs = [];
for(let i=0;i<record.length;i++){
let contactPersonDetails = [];    
let obj = {};
obj.conPerName=record[i].contactPersonName;
obj.mobileNum=record[i].contactMobileNumber;
contactPersonDetails.push(obj);
let newRec = record[i];
newRec.contactPersonDetails=contactPersonDetails;
resetRecs.push(newRec);
}
setContactperson(resetRecs);
});
   setContact_person_name(res.data.contactPersonName);
   setconPerMob(res.data.mobileNo);
   setReqMonth(new Date(res.data.month));
   setstringmonth(res.data.month);
   setTraining_duration(res.data.trainingDuration);
   setCompany(res.data.company);
   setCourse_code(res.data.coursecode);  
   setReqTotalExpense(Number(res.data.totalExpense).toLocaleString("en-IN"));
   setDeliveryTotalExpense(res.data.totalExpense);
   setexpFormName(res.data.expForm);
   setProspectFileUploadName(res.data.reqForm);
   setTechnology(res.data.technology);
   setupdateid(true);
   console.log('updateid',updateid);
   if(res.data.technology === "Others"){
    setFlagCheck(false);    
   }
   setCourse_name(res.data.coursename);
   setAltTech(res.data.altTech);
  setUser(res.data.salesSpocId+"-"+res.data.salesSpocName);
  setReqLocation(res.data.location);
    setSeqNumber(res.data.reqSqnNumber);
    setadhocNum(res.data.adhocSqnNumber);
    setSalesSpocId(res.data.salesSpocId);
    setCheckManagerConsent(res.data.managerConsent);
    setLoggedInDeliverySpocId(res.data.deliverySpocId);
  }
 })  
 axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${1}`,{
  headers: {
    'Authorization': `Bearer ${localStorage.getItem("token")}`
  }
})
.then((res) => {
  if(res.data != ''){
    setReqRemarks(res.data.remarks);
  }
})
axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${2}`,{
  headers: {
    'Authorization': `Bearer ${localStorage.getItem("token")}`
  }
})
.then((res) => {
  if(res.data != ''){
    setPreConRemarks(res.data.remarks);
  }
})
axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${4}`,{
  headers: {
    'Authorization': `Bearer ${localStorage.getItem("token")}`
  }
})
.then((res) => {
  if(res.data != ''){
    setPoRemarks(res.data.remarks);
  }
})
 axios
          .get(`${window.baseUrl}getDeliveryData/${window.Id}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res) => {          
            if(res.data != ''){
              setCheckDeliveryExpense("Update");
            setRowsData(res.data);
            setPropRowsData(res.data);
            }          
          })
          .catch((error) => {
          console.log(error);
          });         
          axios.get(`${window.baseUrl}getTrainingByReq/${window.Id}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res)=>{           
            if(res.data != ''){             
            setCheckQualifiedSubmit(true);
            setPre_month(new Date(res.data.month));
            setPrecourseCode(res.data.courseCode);
            setPrecourseName(res.data.courseName);
            setPrelocation(res.data.trainingLocation);
            setChecktechcall(res.data.techCall);
            settrainer_id(res.data.trainerId+","+res.data.trainerName);
            setTrainerName(res.data.trainerName);
            setDays(res.data.numberOfTrainingDays);
            setPropTotalDays(res.data.numberOfTrainingDays);
            setPropTotalParticipants(res.data.totalParticipants);
            setCheckTraining("Update");
            setTechCallDate(res.data.techCallDate);
            setTrainerAvalilableDates(res.data.availableDates);
            setPreTotalParticipants(res.data.totalParticipants);
            axios.get(`${window.baseUrl}trainerdetails/get/${res.data.trainerId}`,{
              headers: {
                'Authorization': `Bearer ${localStorage.getItem("token")}`
              }
            })
            .then((res) => {
              console.log(res.data);
              setTrainerAbroad(Number(res.data.costingAbroad).toLocaleString("en-IN"));
              setTrainerIndia(Number(res.data.costingIndia).toLocaleString("en-IN"));
              if(res.data.type === "Vendor"){
                setTrainerCompany(res.data.vendor[0].vendorCompName); 
              }
              else if(res.data.type === "GKT"){
                setTrainerCompany(res.data.type);
              }
              else{
                setTrainerCompany(res.data.brand);
              }
            })   
            }           
          });
          axios.get(`${window.baseUrl}Flags/getFlag/req/${window.Id}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res)=>{
            if(res.data.flagId != null){  
              setCheckFlags("Update");
            console.log(res.data);
            setCheckAccom(res.data.accomodation);
            setCheckPerDiem(res.data.perDiem);
            setCheckTravel(res.data.travel);
            setCheckVenue(res.data.venue);
            setCheckVisa(res.data.visa);
            setChecklocalCharges(res.data.localCharges);
            setBufferEur(res.data.buffEUR);
            setBufferSgd(res.data.buffSGD);
            setBufferUsd(res.data.buffUSD);
            setPropUsd(res.data.usd);
            setPropSgd(res.data.sgd);
            setPropEur(res.data.eur);
            setPropBuffUsd(res.data.buffUSD);
            setPropBuffSgd(res.data.buffSGD);
            setPropBuffEur(res.data.buffEUR);
            setPropTravel(res.data.travel);
            setPropAccom(res.data.accomodation);
            setPropPerdiem(res.data.perDiem);
            setPropLocalCharges(res.data.localCharges);
            setPropVenue(res.data.venue);
            setPropVisa(res.data.visa);            
            }
          })
}
axios.get(`${window.baseUrl}proposal/findProposal/reqId/${window.Id}`,{
                  headers: {
                    'Authorization': `Bearer ${localStorage.getItem("token")}`
                  }
                })
                            .then(res => {
                              if(res.data){
                                console.log(res.data);
                                 if(user_authority.includes(4) || user_authority.includes(6)){
                                  sethide(true);
                                 }
                                 if(res.data.costPerDay > 0){
                                  setCheckCostPerDay(true);
                                 }
                                console.log(deliveryTotalExpense);
                                setCheckProposalSubmit(true);
                              setCostPerDay(res.data.costPerDay);
                              settotalOrderValue(res.data.totalOrderValue);  
                              setRemarketPercent(res.data.reMarketerPercent);
                              setRemarketer(res.data.reMarketerValue);
                              setContingencyPercent(res.data.contingencyPercent);
                              setContingency(res.data.contingencyValue);
                              axios.get(`${window.baseUrl}requirement/getReq/`+window.Id,{
                                headers: {
                                  'Authorization': `Bearer ${localStorage.getItem("token")}`
                                  }
                              }).then((response) => {
                                setSalesExpenses(res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense );
                                setRevenue(res.data.totalOrderValue - (res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense));
                                setGrossProfitPercent((res.data.totalOrderValue - (res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense))/res.data.totalOrderValue * 100);
                              })
                              setSalesExpenses(res.data.reMarketerValue + res.data.contingencyValue + reqTotalExpense);
                              setGrossProfitPercent(res.data.grossProfitPercent);
                              totalExpense = res.data.totalExpense;
                              setPropRemarks(res.data.salesSpocRemarks)
                              setPropManagerRemarks(res.data.salesManagerRemarks);
                              }
                            })  
          axios.get(`${window.baseUrl}preClosure/get/reqId/${window.Id}`,{
            headers:{
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res) =>{
            if(res.data !=''){           
              console.log(res.data);
              setCheckPreClosureSubmit(true);
              setFromdate(res.data.fromDate);
              setTodate(res.data.toDate);
              setZone(res.data.timeZone );
              setDays(res.data.noOfDays);
              setHours(res.data.noOfHours);
              setTimings(res.data.timings);
              setName(res.data.contactPerName);
              setNumber(res.data.mobileNo);
              setVenue(res.data.venue);
              setTov(res.data.totalOrderValue);
              // setNotes(res.data.notes);
              setRemarks(res.data.salesSpocRemarks);
              setpremanagerremarks(res.data.salesManagerRemarks);
              setPodelay(res.data.podelay);
              setDoc(res.data.preClosureDocName);
              setPreClosureDocName(res.data.preClosureDocName);
               setUpdatebtn(1);
            }
          }
          )           
axios.get(`${window.baseUrl}purchaseOrder/getPO/reqId/${window.Id}`,{
  headers: {
    'Authorization': `Bearer ${localStorage.getItem("token")}`
  }
})
.then((res) =>{
  if(res.data  != ''){
 console.log(res.data);
 setCheckPoSubmit(true);
 setCheckPo("Update");
 setPoDate(res.data.poDate);
 setFileName(res.data.poDocName);
 setpo_values(Number(res.data.poValue));
 setpo_numbers(res.data.poNumber);
 setRequirementPoValue(Number(res.data.poValue).toLocaleString("en-IN"));
 setRequirementPoDate(res.data.poDate);
  }
}
)
axios.get(`${window.baseUrl}Invoice/getInvoice/reqId/${window.Id}`,{
  headers: {
    'Authorization': `Bearer ${localStorage.getItem("token")}`
  }
})
.then((res) =>{ 
  if(res.data  != ''){
 console.log(res.data);
 setCheckInvoiceSubmit(false);
 setCheckInvoice("Update");
setInvoiceValue(res.data.invoiceValue);
setInvoiceFileUploadsName(res.data.invoiceDocName);
setInvoiceNumber(res.data.invoiceNumber);
setInvoiceDate(res.data.invoiceDate);
setCheckPayment(true);
setTentativePayment(res.data.tentativeOption);
handleTentativePayment(res.data.invoiceDate,res.data.tentativeOption);
sethide(true);
// setTentativePaymentDate(new Date(new Date(res.data.invoiceDate).getFullYear(),new Date(res.data.invoiceDate).getMonth(),new Date(res.data.invoiceDate).getDate()+Number(res.data.tentativeOption)).toLocaleDateString());

  }
}
)
axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${5}`,{
  headers: {
    'Authorization': `Bearer ${localStorage.getItem("token")}`
  }
})
.then((res) => {
  if(res.data != ''){
    setInvoiceRemarks(res.data.remarks);
  }
})
  }
  else if( user_authority.includes(3)){
    setUser(localStorage.getItem('user_id')+'-'+localStorage.getItem('user_name'));
    if(window.Manager === true){
    setValue(window.tabIndx);
    }
    // setUser(localStorage.getItem('user_name'));
  if(window.Id != null){
  axios
 .get(`${window.baseUrl}requirement/getReq/`+window.Id,{
  headers: {
    'Authorization': `Bearer ${localStorage.getItem("token")}`
  }
})
 .then((res) => {
  axios
            .get(`${window.baseUrl}requirement/getDeliverySpocs/${res.data.deliverySpocId}`,{
              headers: {
                'Authorization': `Bearer ${localStorage.getItem("token")}`
              }
            })
            .then((response) => {
              setDeliverySpocList(response.data);
            })
            .catch((error) => {
              console.log(error);
            }); 

            if(res.data.deliverySpocId === ''){
              setDelivery_spoc('');
            }
            else{
              var dels = res.data.deliverySpocId+','+res.data.deliverySpocName;
              setDelivery_spoc(dels);
            }
            setReqTotalExpense(Number(res.data.totalExpense).toLocaleString("en-IN"));
            
            setDeliveryTotalExpense(Number(res.data.totalExpense));
            setCheckProspectSubmit(true)
  setLead_generation(res.data.leadstage);
  setexpFormName(res.data.expForm);
  setFinnceStatus(res.data.financeStatus);
   setupdateid(true);
   setMode_of_delivery(res.data.modeOfDelivery);
   setTotal_participant(res.data.noOfParticipants);
   setCustomer_name(res.data.customerName);
   setCustomerName(res.data.customerName);
   fetch(`${window.baseUrl}customer/getContphoneConNameByCusNameOld?customer_name=${res.data.customerName}&user_id=${localStorage.getItem("user_id")}`,{
    headers: {
   'Authorization': `Bearer ${localStorage.getItem("token")}`
   }
    })
    .then(res => res.json() )
    .then(record => {
      let resetRecs = [];

  for(let i=0;i<record.length;i++){
      let contactPersonDetails = [];    
      let obj = {};
      obj.conPerName=record[i].contactPersonName;
      obj.mobileNum=record[i].contactMobileNumber;
      contactPersonDetails.push(obj);
      let newRec = record[i];
      newRec.contactPersonDetails=contactPersonDetails;
      resetRecs.push(newRec);
  }
setContactperson(resetRecs);
  //  setContactperson(record);
    });
   setContact_person_name(res.data.contactPersonName);
           setconPerMob(res.data.mobileNo);
   setReqMonth(new Date(res.data.month));
   setstringmonth(res.data.month);
   setTraining_duration(res.data.trainingDuration);
   setCompany(res.data.company);
   setCourse_code(res.data.coursecode);
   setTechnology(res.data.technology);
   setCourse_name(res.data.coursename);
   setAltTech(res.data.altTech);
   setProspectFileUploadName(res.data.reqForm);
   setUser(res.data.salesSpocId+"-"+res.data.salesSpocName);
   setReqLocation(res.data.location);
   setSeqNumber(res.data.reqSqnNumber);
   setadhocNum(res.data.adhocSqnNumber);
   setSalesSpocId(res.data.salesSpocId);
   setCheckManagerConsent(res.data.managerConsent); 
 })  
 axios
          .get(`${window.baseUrl}getDeliveryData/${window.Id}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res) => {
            
            if(res.data != ''){
              setCheckDeliveryExpense("Update");
            setRowsData(res.data);
            setPropRowsData(res.data);
            }            
          })
          .catch((error) => {
          console.log(error);
          });          
          axios.get(`${window.baseUrl}getTrainingByReq/${window.Id}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res)=>{           
            if(res.data != ''){
              setCheckQualifiedSubmit(true);
              setPre_month(new Date(res.data.month));
              setPrecourseCode(res.data.courseCode);
              setPrecourseName(res.data.courseName);
              setPrelocation(res.data.trainingLocation);
              setChecktechcall(res.data.techCall);
              settrainer_id(res.data.trainerId+","+res.data.trainerName);
              setTrainerName(res.data.trainerName);
              setDays(res.data.numberOfTrainingDays);
              setPropTotalDays(res.data.numberOfTrainingDays);
              setPropTotalParticipants(res.data.totalParticipants);
              setCheckTraining("Update");
              setTechCallDate(res.data.techCallDate);
              setTrainerAvalilableDates(res.data.availableDates);
              setPreTotalParticipants(res.data.totalParticipants);
              axios.get(`${window.baseUrl}trainerdetails/get/${res.data.trainerId}`,{
                headers: {
                  'Authorization': `Bearer ${localStorage.getItem("token")}`
                }
              })
              .then((res) => {
                console.log(res.data);
                setTrainerAbroad(Number(res.data.costingAbroad).toLocaleString("en-IN"));
                setTrainerIndia(Number(res.data.costingIndia).toLocaleString("en-IN"));
                if(res.data.type === "Vendor"){
                  setTrainerCompany(res.data.vendor[0].vendorCompName); 
                }
                else if(res.data.type === "GKT"){
                  setTrainerCompany(res.data.type);
                }
                else{
                  setTrainerCompany(res.data.brand);
                }
              }) 
            }            
          });
          axios.get(`${window.baseUrl}Flags/getFlag/req/${window.Id}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res)=>{
            if(res.data.flagId != null){  
              setCheckFlags("Update");
            console.log(res.data);
            setCheckAccom(res.data.accomodation);
            setCheckPerDiem(res.data.perDiem);
            setCheckTravel(res.data.travel);
            setCheckVenue(res.data.venue);
            setCheckVisa(res.data.visa);
            setChecklocalCharges(res.data.localCharges);
            setBufferEur(res.data.buffEUR);
            setBufferSgd(res.data.buffSGD);
            setBufferUsd(res.data.buffUSD);
            setPropUsd(res.data.usd);
            setPropSgd(res.data.sgd);
            setPropEur(res.data.eur);
            setPropBuffUsd(res.data.buffUSD);
            setPropBuffSgd(res.data.buffSGD);
            setPropBuffEur(res.data.buffEUR);
            setPropTravel(res.data.travel);
            setPropAccom(res.data.accomodation);
            setPropPerdiem(res.data.perDiem);
            setPropLocalCharges(res.data.localCharges);
            setPropVenue(res.data.venue);
            setPropVisa(res.data.visa);           
            }
          })
          axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${1}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res) => {
            if(res.data != ''){
              setReqRemarks(res.data.remarks);
            }
          })
          axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${2}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res) => {
            if(res.data != ''){
              setPreConRemarks(res.data.remarks);
            }
          })
          axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${4}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res) => {
            if(res.data != ''){
              setPoRemarks(res.data.remarks);
            }
          })
axios.get(`${window.baseUrl}proposal/findProposal/reqId/${window.Id}`,{
                headers: {
                  'Authorization': `Bearer ${localStorage.getItem("token")}`
                }
              })
                          .then(res => {
                            if(res.data){
                              console.log(res.data);
if(user_authority.includes(4) || user_authority.includes(6)){
  sethide(true);
 }
 if(res.data.costPerDay > 0){
  setCheckCostPerDay(true);
 }
                              console.log(deliveryTotalExpense);
                              setCheckProposalSubmit(true);
                            setCostPerDay(res.data.costPerDay);
                            settotalOrderValue(res.data.totalOrderValue);  
                            setRemarketPercent(res.data.reMarketerPercent);
                            setRemarketer(res.data.reMarketerValue);
                            setContingencyPercent(res.data.contingencyPercent);
                            setContingency(res.data.contingencyValue);
                            axios.get(`${window.baseUrl}requirement/getReq/`+window.Id,{
                              headers: {
                                'Authorization': `Bearer ${localStorage.getItem("token")}`
                                }
                            }).then((response) => {
                              setSalesExpenses(res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense );
                              setRevenue(res.data.totalOrderValue - (res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense));
                              setGrossProfitPercent((res.data.totalOrderValue - (res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense))/res.data.totalOrderValue * 100);
                            })
                            setSalesExpenses(res.data.reMarketerValue + res.data.contingencyValue + reqTotalExpense);
                            setGrossProfitPercent(res.data.grossProfitPercent);
                            totalExpense = res.data.totalExpense;
                            setPropRemarks(res.data.salesSpocRemarks)
                            setPropManagerRemarks(res.data.salesManagerRemarks);
                            }
                          })
axios.get(`${window.baseUrl}preClosure/get/reqId/${window.Id}`,{
  headers:{
    'Authorization': `Bearer ${localStorage.getItem("token")}`
  }
})
.then((res) =>{
  if(res.data !=''){  
    console.log(res.data);
    setCheckPreClosureSubmit(true);
    setFromdate(res.data.fromDate);
    setTodate(res.data.toDate);
    setZone(res.data.timeZone );
    setDays(res.data.noOfDays);
    setHours(res.data.noOfHours);
    setTimings(res.data.timings);
    setName(res.data.contactPerName);
    setNumber(res.data.mobileNo);
    setVenue(res.data.venue);
    setTov(res.data.totalOrderValue);
    // setNotes(res.data.notes);
    setRemarks(res.data.salesSpocRemarks);
    setpremanagerremarks(res.data.salesManagerRemarks);
    setManagerConsent2(res.data.managerConsent2);
    setaprvrjct2(res.data.managerConsent2AprvRjct);
    setPodelay(res.data.podelay);
    setDoc(res.data.preClosureDocName);
    setPreClosureDocName(res.data.preClosureDocName);
     setUpdatebtn(1);
  }
}
)  
                  axios.get(`${window.baseUrl}purchaseOrder/getPO/reqId/${window.Id}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) =>{
                    if(res.data != ''){
                   console.log(res.data);
                   setCheckPoSubmit(true);
                   setCheckPo("Update");
                   setPoDate(res.data.poDate);
                   setFileName(res.data.poDocName);
                   setpo_values(Number(res.data.poValue));
                   setpo_numbers(res.data.poNumber);
                   setRequirementPoValue(Number(res.data.poValue).toLocaleString("en-IN"));
                   setRequirementPoDate(res.data.poDate);
                    }
                  }
                  )
                  axios.get(`${window.baseUrl}Invoice/getInvoice/reqId/${window.Id}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) =>{
                    if(res.data  != ''){
                   console.log(res.data);
                   setCheckInvoiceSubmit(false);
                   setCheckInvoice("Update");
                  setInvoiceValue(res.data.invoiceValue);
                  setInvoiceFileUploadsName(res.data.invoiceDocName);
                  setInvoiceNumber(res.data.invoiceNumber);
                  setInvoiceDate(res.data.invoiceDate);
                  setCheckPayment(true);
                  setTentativePayment(res.data.tentativeOption);
                  handleTentativePayment(res.data.invoiceDate,res.data.tentativeOption);
                  // setTentativePaymentDate(new Date(new Date(res.data.invoiceDate).getFullYear(),new Date(res.data.invoiceDate).getMonth(),new Date(res.data.invoiceDate).getDate()+Number(res.data.tentativeOption)).toLocaleDateString());
                    }
                  }
                  )
                  axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${5}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) => {
                    if(res.data != ''){
                      setInvoiceRemarks(res.data.remarks);
                    }
                  })
}
  }
  else if( user_authority.includes(4)){
    // setUser(localStorage.getItem('user_name'));
    if(window.Manager === true){
    setValue(2);
    }  
  if(window.Id != null){
    axios
    .get(`${window.baseUrl}requirement/getReq/`+window.Id,{
     headers: {
       'Authorization': `Bearer ${localStorage.getItem("token")}`
     }
   })
    .then((res) => {
     console.log(res);   
     axios
.get(`${window.baseUrl}requirement/getDeliverySpocs/${res.data.deliverySpocId}`,{
 headers: {
   'Authorization': `Bearer ${localStorage.getItem("token")}`
 }
})
.then((response) => {
 setDeliverySpocList(response.data);
})
.catch((error) => {
 console.log(error);
});
if(res.data.deliverySpocId === ''){
 setDelivery_spoc('');
}
else{
 var dels = res.data.deliverySpocId+','+res.data.deliverySpocName;
 setDelivery_spoc(dels);
}
setReqTotalExpense(Number(res.data.totalExpense).toLocaleString("en-IN"));
setDeliveryTotalExpense(Number(res.data.totalExpense));
setFinnceStatus(res.data.financeStatus);
setupdateid(true);
setCheckProspectSubmit(true)
setexpFormName(res.data.expForm);
      setLead_generation (res.data.leadstage);
      setMode_of_delivery(res.data.modeOfDelivery);
      setTotal_participant(res.data.noOfParticipants);
      setCustomer_name(res.data.customerName);
      setCustomerName(res.data.customerName);
      fetch(`${window.baseUrl}customer/getContphoneConNameByCusName?customer_name=${res.data.customerName}&user_id=${localStorage.getItem("user_id")}`,{
       headers: {
      'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
       })
       .then(res => res.json() )
       .then(record => {
        let resetRecs = [];
        for(let i=0;i<record.length;i++){
            let contactPersonDetails = [];    
            let obj = {};
            obj.conPerName=record[i].contactPersonName;
            obj.mobileNum=record[i].contactMobileNumber;
            contactPersonDetails.push(obj);
            let newRec = record[i];
            newRec.contactPersonDetails=contactPersonDetails;
            resetRecs.push(newRec);
        }      
      setContactperson(resetRecs);
      // setContactperson(record);
       });
      setContact_person_name(res.data.contactPersonName);
setconPerMob(res.data.mobileNo);
      setReqMonth(new Date(res.data.month));
      setstringmonth(res.data.month);
      setTraining_duration(res.data.trainingDuration);
      setCompany(res.data.company);
      setCourse_code(res.data.coursecode);
      setTechnology(res.data.technology);
      setCourse_name(res.data.coursename);
      setPre_month(new Date(res.data.month));
      setPrecourseCode(res.data.coursecode);
      setDays(res.data.trainingDuration);
      setPrecourseName(res.data.coursename);
      setAltTech(res.data.altTech);  
      setProspectFileUploadName(res.data.reqForm);
     setUser(res.data.salesSpocId+"-"+res.data.salesSpocName);
     setPreTotalParticipants(res.data.noOfParticipants);
     setReqLocation(res.data.location);
     setSeqNumber(res.data.reqSqnNumber);
     setadhocNum(res.data.adhocSqnNumber);
     setPrelocation(res.data.location);
     setSalesSpocId(res.data.salesSpocId);
     setCheckManagerConsent(res.data.managerConsent);
     setLoggedInDeliverySpocId(res.data.deliverySpocId);
axios({
      method:'Post',
      url:`${window.baseUrl}postTraining/trainingDetails?reqSqnNumber=${res.data.reqSqnNumber}`,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`,
        'Content-Type':'multipart/form-data'
      }
    })
    .then((res) => {
      setClient(res.data.client);
      setCheckAttendance(false);
      setAttendanceFileName(res.data.attendancefile);
      setTrainingCourseName(res.data.coursename);
      setTrainingTotalParticipants(res.data.participantscount);
      setTrainingStartDate(res.data.fromdate);
      setTrainingEndDate(res.data.enddate);
      if(res.data.attendancefile !== null){
        setCheckStatus(true);}
      setReportsFileName(res.data.postTrainingReport);
      setCertificatesFileName(res.data.certificate);
    })
    })  
 axios
          .get(`${window.baseUrl}getDeliveryData/${window.Id}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res) => {      
            if(res.data != ''){
              setCheckDeliveryExpense("Update");
            setRowsData(res.data);
            setPropRowsData(res.data);
            }            
          })
          .catch((error) => {
          console.log(error);
          });           
          axios.get(`${window.baseUrl}getTrainingByReq/${window.Id}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res)=>{          
            if(res.data != ''){
              setCheckQualifiedSubmit(true);
            setPre_month(new Date(res.data.month));
            setPrecourseCode(res.data.courseCode);
            setPrecourseName(res.data.courseName);
            setPrelocation(res.data.trainingLocation);
            setChecktechcall(res.data.techCall);
            settrainer_id(res.data.trainerId+","+res.data.trainerName);
            setTrainerName(res.data.trainerName);
            setDays(res.data.numberOfTrainingDays);
            setPropTotalDays(res.data.numberOfTrainingDays);
            setPropTotalParticipants(res.data.totalParticipants);
            setCheckTraining("Update");
            setPreTotalParticipants(res.data.totalParticipants);
            setTechCallDate(res.data.techCallDate);
            setTrainerAvalilableDates(res.data.availableDates);
            axios.get(`${window.baseUrl}trainerdetails/get/${res.data.trainerId}`,{
              headers: {
                'Authorization': `Bearer ${localStorage.getItem("token")}`
              }
            })
            .then((res) => {
              console.log(res.data);
              setTrainerAbroad(Number(res.data.costingAbroad).toLocaleString("en-IN"));
              setTrainerIndia(Number(res.data.costingIndia).toLocaleString("en-IN"));
              if(res.data.type === "Vendor"){
                setTrainerCompany(res.data.vendor[0].vendorCompName); 
              }
              else if(res.data.type === "GKT"){
                setTrainerCompany(res.data.type);
              }
              else{
                setTrainerCompany(res.data.brand);
              }
            })  
            }            
          });
          axios.get(`${window.baseUrl}Flags/getFlag/req/${window.Id}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res)=>{
            if(res.data.flagId != null){  
              setCheckFlags("Update");
            console.log(res.data);
            setCheckAccom(res.data.accomodation);
            setCheckPerDiem(res.data.perDiem);
            setCheckTravel(res.data.travel);
            setCheckVenue(res.data.venue);
            setCheckVisa(res.data.visa);
            setChecklocalCharges(res.data.localCharges);
            setBufferEur(res.data.buffEUR);
            setBufferSgd(res.data.buffSGD);
            setBufferUsd(res.data.buffUSD);
            setPropUsd(res.data.usd);
            setPropSgd(res.data.sgd);
            setPropEur(res.data.eur);
            setPropBuffUsd(res.data.buffUSD);
            setPropBuffSgd(res.data.buffSGD);
            setPropBuffEur(res.data.buffEUR);
            setPropTravel(res.data.travel);
            setPropAccom(res.data.accomodation);
            setPropPerdiem(res.data.perDiem);
            setPropLocalCharges(res.data.localCharges);
            setPropVenue(res.data.venue);
            setPropVisa(res.data.visa);          
            }
          })
          axios.get(`${window.baseUrl}proposal/findProposal/reqId/${window.Id}`,{          
                          headers: {
                            'Authorization': `Bearer ${localStorage.getItem("token")}`
                          }
                        })
                                    .then(res => {
                                      if(res.data){
                                        console.log(res.data);
          if(user_authority.includes(4) || user_authority.includes(6)){
            sethide(true);
           }
           if(res.data.costPerDay > 0){
            setCheckCostPerDay(true);
           }      
                                        console.log(deliveryTotalExpense);
                                        setCheckProposalSubmit(true);
                                      setCostPerDay(res.data.costPerDay);
                                      settotalOrderValue(res.data.totalOrderValue);  
                                      setRemarketPercent(res.data.reMarketerPercent);
                                      setRemarketer(res.data.reMarketerValue);
                                      setContingencyPercent(res.data.contingencyPercent);         
                                      setContingency(res.data.contingencyValue);
                                      axios.get(`${window.baseUrl}requirement/getReq/`+window.Id,{
                                        headers: {
                                          'Authorization': `Bearer ${localStorage.getItem("token")}`
                                          }
                                      }).then((response) => {
                                        setSalesExpenses(res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense );
                                        setRevenue(res.data.totalOrderValue - (res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense));
                                        setGrossProfitPercent((res.data.totalOrderValue - (res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense))/res.data.totalOrderValue * 100);
                                      })          
                                      setSalesExpenses(res.data.reMarketerValue + res.data.contingencyValue + reqTotalExpense);          
                                      setGrossProfitPercent(res.data.grossProfitPercent);
                                      totalExpense = res.data.totalExpense;
                                      setPropRemarks(res.data.salesSpocRemarks)
                                      setPropManagerRemarks(res.data.salesManagerRemarks);
                                      }
                                    })
          axios.get(`${window.baseUrl}preClosure/get/reqId/${window.Id}`,{
            headers:{
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res) =>{
            if(res.data !=''){            
              console.log(res.data);
              setCheckPreClosureSubmit(true);
              setFromdate(res.data.fromDate);
              setTodate(res.data.toDate);
              setZone(res.data.timeZone );
              setDays(res.data.noOfDays);
              setHours(res.data.noOfHours);
              setTimings(res.data.timings);
              setName(res.data.contactPerName);
              setNumber(res.data.mobileNo);
              setVenue(res.data.venue);
              setTov(res.data.totalOrderValue);
              // setNotes(res.data.notes);
              setRemarks(res.data.salesSpocRemarks);
              setpremanagerremarks(res.data.salesManagerRemarks);
              setManagerConsent2(res.data.managerConsent2);
              setaprvrjct2(res.data.managerConsent2AprvRjct);
              setPodelay(res.data.podelay);
              setDoc(res.data.preClosureDocName);
              setPreClosureDocName(res.data.preClosureDocName);
               setUpdatebtn(1);
            }
          }
          )  
                  axios.get(`${window.baseUrl}purchaseOrder/getPO/reqId/${window.Id}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) =>{
                    if(res.data != ''){
                   console.log(res.data);
                   setCheckPo("Update");
                   setCheckPoSubmit(true);
                   setPoDate(res.data.poDate);
                   setFileName(res.data.poDocName);
                   setpo_values(Number(res.data.poValue));
                   setpo_numbers(res.data.poNumber);
                   setRequirementPoValue(Number(res.data.poValue).toLocaleString("en-IN"));
                   setRequirementPoDate(res.data.poDate);
                    }
                  }
                  )
                  axios.get(`${window.baseUrl}Invoice/getInvoice/reqId/${window.Id}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) =>{
                    if(res.data  != ''){
                   console.log(res.data);
                   setCheckInvoice("Update");
                   setCheckInvoiceSubmit(false);
                  setInvoiceValue(res.data.invoiceValue);
                  setInvoiceNumber(res.data.invoiceNumber);
                  setInvoiceFileUploadsName(res.data.invoiceDocName);
                  setInvoiceDate(res.data.invoiceDate);
                  setCheckPayment(true);
                  setTentativePayment(res.data.tentativeOption);
                  handleTentativePayment(res.data.invoiceDate,res.data.tentativeOption);
                  setTentativePaymentDate(new Date(new Date(res.data.invoiceDate).getFullYear(),new Date(res.data.invoiceDate).getMonth(),new Date(res.data.invoiceDate).getDate()+Number(res.data.tentativeOption)).toLocaleDateString());
                    }
                  }
                  )
                  axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${1}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) => {
                    if(res.data != ''){
                      setReqRemarks(res.data.remarks);
                    }
                  })       
                  axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${2}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) => {
                    if(res.data != ''){
                      setPreConRemarks(res.data.remarks);
                    }
                  })
                  axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${4}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) => {
                    if(res.data != ''){
                      setPoRemarks(res.data.remarks);
                    }
                  })
                  axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${5}`,{
                    headers: {
                      'Authorization': `Bearer ${localStorage.getItem("token")}`
                    }
                  })
                  .then((res) => {
                    if(res.data != ''){
                      setInvoiceRemarks(res.data.remarks);
                    }
                  })
}
  }
},[]);    
    const [state] = useState({
        open1: false,
        vertical: 'top',
        horizontal: 'center',
      }); 
      const navigate = useNavigate();
      const { vertical, horizontal} = state;  
      useEffect(() => {
        fetch(`${window.baseUrl}requirement/getSalesSpocs`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then(res => res.json() )
        .then(records => {
            setSale_spc(records);          
        });
    },[]);
    useEffect(() => {
        fetch(`${window.baseUrl}user/get/userByRole/6`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then(res => res.json() )
        .then(records => {
            setDel_spc(records);
        });
    },[]);
    useEffect(() => {
        fetch(`${window.baseUrl}utility/get/leadstg`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then(res => res.json() )
        .then(records => {
            setLead_gen(records);
        });
    },[]);
    useEffect(() => {
        fetch(`${window.baseUrl}utility/get/modlvry`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then(res => res.json() )
        .then(records => {
            setModl(records);
        });
    },[]);
    useEffect(() => {
        fetch(`${window.baseUrl}utility/get/company`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then(res => res.json() )
        .then(records => {
            setcompany(records);
        });
    },[]);
    useEffect(() => {
      fetch(`${window.baseUrl}customer/getCustomersByCustomerName?created_by_id=${localStorage.getItem("user_id")}`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then(res => res.json() )
      .then(records => {         
          setcustomer(records);
      });
  },[]);
    useEffect(() => {
        fetch(`${window.baseUrl}utility/get/TECH`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then(res => res.json() )
        .then(records => {
            setTechnologys(records);
        });
    },[]); 
    let updateHandleSubmit = () => async(e) => {
      let prospectFile = prospectFileUpload;
      e.preventDefault();
      const id = toast.loading("Please wait...",{
      })
      console.log("sales_spoc"+sales_spoc);
        if(sales_spoc.length>0){        
            var salespc = sales_spoc.split(',');
            console.log("Salespc"+salespc);
            salesspcId =  salespc[0];
            salesspcName =  salespc[1];
            console.log(salesspcId +" "+salesspcName);          
        }
        let reqremarks = JSON.stringify({
          userRoles : localStorage.getItem("user_authority"),
          remarks : reqRemarks,
          pageNo : 1
        });
        let prospectData = JSON.stringify({
          id  : window.Id,
            leadstage : lead_generation,
            customerName : customerName,
            contactPersonName:contact_person_name,
            mobileNo:conPerMob,
            company : company,
            modeOfDelivery : mode_of_delivery,
            technology : technology,
            month : ((reqMonth.getFullYear()) + "/"+(reqMonth.getMonth()+1)),
            coursecode : course_code,
            coursename : course_name,
            noOfParticipants : total_participant,
            trainingDuration : training_duration,
            financeStatus:financestatus,
            deliverySpocId : delspc[0],
            deliverySpocName : delspc[1],
            salesSpocId : salesspcId,
            salesSpocName : salesspcName,
            altTech : altTech,
            location : reqLocation,
            reqForm : prospectFileUploadName,
        }) 
        let reqFormData =  new FormData();
        reqFormData.append("reqDoc",prospectFile);
        reqFormData.append("reqModel",prospectData);       
        console.log(reqFormData); 
        const config = {
          headers:{
            'Content-Type':'multipart/form-data',
            'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
        }       
        try{
          if(company != ''){
            let res = await axios.post(`${window.baseUrl}requirement/updateRequirement`,reqFormData,config);
            axios({
              method:'post',
              url:`${window.baseUrl}requirementremarks/storeRemarks?reqId=${window.Id}`,
              data:reqremarks,
              headers: {
                'Content-Type':'application/json',
                'Authorization': `Bearer ${localStorage.getItem("token")}`
              }
            })
            if(res.status === 200){        
                toast.update(id, { render: "Requirement Updated Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
                await sleep(5000);
                navigate("/RequirementList")          
            }
            else{
              toast.update(id, { render: "Error while updating Requirement !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
            }
          }
          else{
            toast.update(id, { render: "Company not found !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
          }
        }
        catch(err){
          toast.update(id, { render: "Error while updating Requirement !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
        }
    } 

    let handleSubmit =(newstate) => async(e) => {
      const id = toast.loading("Please wait...",{
      })
        setOpen(!open);
        e.preventDefault();
        if(sales_spoc.length>0){
            
            var salespc = sales_spoc.split(',');
            salesspcId = salespc[0] ;
            salesspcName = salespc[1]; 
        }
        let remarkData = JSON.stringify({
          userRoles : localStorage.getItem("user_authority"),
          remarks : reqRemarks,
          pageNo : 1
        });   
        try{
          if(company !==''){
          if(customerName.length>0){
            if(reqMonth != null){
            const config = {
              headers:{
                'Content-Type':'multipart/form-data',
                'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
            }
            let body =  JSON.stringify({
              leadstage : lead_generation,
              customerName : customerName,
              contactPersonName:contact_person_name,
               mobileNo:conPerMob,
              company : company,
              modeOfDelivery : mode_of_delivery,
              technology : technology,
              month : ((reqMonth.getFullYear()) + "/"+(reqMonth.getMonth()+1)),
              coursecode : course_code,
              coursename : course_name,
              noOfParticipants : total_participant,
              trainingDuration : training_duration,
              deliverySpocId : delspc[0],
              deliverySpocName : delspc[1],
              salesSpocId : salesspcId,
              salesSpocName : salesspcName,
              altTech : altTech,
              location : reqLocation,
              reqForm : prospectFileUploadName,
          });
          let form =  new FormData();
          form.append("reqModel",body);
          form.append("Remarks", remarkData);
          form.append("reqDoc",prospectFileUpload);
            let res = await axios.post(`${window.baseUrl}requirement/addRequirement`,form,config);
            if(res.status === 200){             
                toast.update(id, { render: "Requirement Created Successfully!! \nreference #:"+res.data.ReqSqn, type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
                await sleep(5000);
                navigate("/RequirementList")            
            }
            else{
              toast.update(id, { render: "Error while creating Requirement !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});               
            }
          }
          else{
            toast.update(id, { render: "Enter the mandatory field  Customer name,Contact person,mobile number,Month to save the requirement. ", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
          }
          }
          else{
            toast.update(id, { render: "Please enter the mandatory field  Customer name,Contact person,mobile number,Month and Company to save the requirement. ", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
          }
        }
        else{
          toast.update(id, { render: "Please enter the mandatory field  Customer name,Contact person,Mobile number,Month and Company to save the requirement.", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
        }
        }
        catch(err){
          toast.update(id, { render: "Error while creating Requirement !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
        }    
    };
    const technologyChange = (event) => {
      setFlagCheck(true);
      setAltTech("");
      setTechnology(event.target.value);
      if(event.target.value == "Others"){
      setFlagCheck(false);  
      console.log(flag_check);
    }
    }
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  let total_exp = 0;
  const [delexp, setDelexp] = useState([]);
  const[cur,setCur] = useState([]);
  const[costdes,setCostdes] = useState([]);
  // const[DeliverySpocId,setDeliverySpocId] = useState('');
  const[trainer_id,settrainer_id] = useState('');
  const[trainerName,setTrainerName] = useState("");
    const[pre_month,setPre_month] = useState();
    const[precourseCode,setPrecourseCode] = useState("");
    const[precourseName,setPrecourseName] = useState("");
    const[checktechcall,setChecktechcall] = useState(false);
    const[prelocation,setPrelocation] = useState("");
    const[days,setDays] = useState("");
    const[checkAccom,setCheckAccom] = useState(false);
    const[checkTravel,setCheckTravel] = useState(false);
    const[checkPerDiem,setCheckPerDiem] = useState(false);
    const[checkLocalCharges,setChecklocalCharges] = useState(false);
    const[checkVisa,setCheckVisa] = useState(false);
    const[checkVenue,setCheckVenue] = useState(false);
    const[usd,setUsd] = useState(0);
    const[sgd,setSgd] = useState(0);
    const[eur,setEur] = useState(0);
    const[bufferUsd,setBufferUsd] = useState(0);
    const[bufferSgd,setBufferSgd] = useState(0);
    const[bufferEur,setBufferEur] = useState(0);
    const[trainerdata,setTrainerdata] = useState([]); 
    const[preTotalParticipants,setPreTotalParticipants] = useState("");
    const[deliverySpoc,setDeliverySpoc] = useState('');
    const[deliverySpocList,setDeliverySpocList] = useState([]);
    const[preConRemarks,setPreConRemarks] = useState('');
    const[trainerAvalibalDates,setTrainerAvalilableDates] = useState('');  
    let res;
    let res1;
    let res2;
    let value1;
    window.dict = {};
    const[deliveryExpenseHeadList,setDeliveryExpenseHeadList] = useState([]);  
    function calculateExpense(){
    window.sum=0; 
     let delexphead = [];
     let totCalcExpense = 0;
     gridRef.current.api.forEachNode(function(rowNode, index) {
      delexphead.push(rowNode.data.deliveryExpenseHead);
      totCalcExpense += Number(rowNode.data.inrCost);              
     });
     console.log("Tot Exp: "+totCalcExpense);
     setDeliveryExpenseHeadList(delexphead);
     window.sum = totCalcExpense.toLocaleString("en-IN");
     totalSum=totCalcExpense.toLocaleString("en-IN"); 
     document.getElementById("totalExpense").value = totCalcExpense.toLocaleString("en-IN");
   }
  function finalCheck(){ 
    console.log(deliveryExpenseHeadList);
    let flag=0; 
    if(checkTravel === true){
      if(!(deliveryExpenseHeadList.includes("Travel",0))){
        flag += 1;
      }
    }  
    if(checkAccom === true){
      if(!(deliveryExpenseHeadList.includes("Accommodation",0))){
        flag += 1;
      }
    }  
    if(checkPerDiem === true){
      if(!( deliveryExpenseHeadList.includes("Perdiem",0))){
        flag += 1;
      }
    }  
    if(checkLocalCharges === true){
      if(!(deliveryExpenseHeadList.includes("Local Conve",0))){
        flag += 1;
      }
    }  
    if(checkVisa === true){
      if(!(deliveryExpenseHeadList.includes("visa",0))){
        flag += 1;
      }
    }  
    if(checkVenue === true){
      if(!(deliveryExpenseHeadList.includes("Venue",0))){
        flag += 1;
      }
    }    
    return flag;
  }
  useEffect(() => {
    axios
      .get(`${window.baseUrl}trainerdetails/getTrainers`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((response) => {
        console.log(response.data);
        setTrainerdata(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);    
  useEffect(() => {
    axios
      .get(`${window.baseUrl}utility/get/DLVEXPHD`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        setDelexp(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  useEffect(() => {
    axios
      .get(`${window.baseUrl}utility/get/FOREX`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        setCur(res.data);       
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  useEffect(() => {
    axios
      .get(`${window.baseUrl}utility/get/COSTDESC`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        setCostdes(res.data);       
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
    const handChange = event => {
      settrainer_id(event.target.value);
      console.log('id',trainer_id);
      var tr_name = event.target.value.split(",");
      setTrainerName(tr_name[1]);
      axios.get(`${window.baseUrl}trainerdetails/get/${tr_name[0]}`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        console.log(res.data);
        setTrainerAbroad(Number(res.data.costingAbroad).toLocaleString("en-IN"));
        setTrainerIndia(Number(res.data.costingIndia).toLocaleString("en-IN"));
        if(res.data.type === "Vendor"){
          setTrainerCompany(res.data.vendor[0].vendorCompName); 
        }
        else if(res.data.type === "GKT"){
          setTrainerCompany(res.data.type);
        }
        else{
          setTrainerCompany(res.data.brand);
        }
      })
    }
    function acTableRows(e){
      if(e.target.checked){       
          const rowsInput={
            deliveryExpenseHead : e.target.name,
            cost:'',
            currencyType:'',
            costDesc : '',
            pax : '',
            days : '',
            inrCost : '',
            reqId : window.Id
          }
        setRowsData([...rowsData, rowsInput])       
      }
      else{
        for(let i=0;i<rowsData.length;i++){
          if(rowsData[i].deliveryExpenseHead == e.target.name){
        deleteTableRows(i);
      }
  }
}
    } 
  let saveFlag = true;
  let count = 0;
    function addTableRows(){
        addDictToList();
        if(saveFlag){
          const rowsInput={
            deliveryExpenseHead:'',
            cost:'',
            currencyType:'',
            costDesc : '',
            pax : '',
            days : '',
            inrCost : '',
            reqId : window.Id
        } 
        setRowsData([...rowsData, rowsInput])
        console.log(rowsData);         
        }
    }
   const deleteTableRows = (params)=>{
        let rows = [];
        gridRef.current.api.forEachNode(function(rowNode, index) {
          if(index !== Number(params)){
            rows.push(rowNode.data)
          }
          });
          setRowsData(rows);        
   }
   const preHandleChange = (index, evnt)=>{  
    const { name, value } = evnt.target;
    const rowsInput = [...rowsData];
    if(value === "per pax"){
      rowsInput[index]["pax"] = preTotalParticipants;
    }
    if(value === "per day"){
      rowsInput[index]["days"] = days;
    } if(value === "per hour"){
      rowsInput[index]["days"] = days;
    }
    if(value === "per pax per day"){
      rowsInput[index]["pax"] = preTotalParticipants;
      rowsInput[index]["days"] = days;
    }    
   rowsInput[index][name] = value;
    setRowsData(rowsInput); 
}
 let    submitPreConfirmation = async(e) => {
  const id = toast.loading("Please wait...",{
  })
    saveFlag = false;
    let flag = finalCheck();
    if(flag > 0){
      toast.update(id, { render: "Please make sure all the predefined Expense heads are filled as per the selection!!", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
    }
    else{
      let data1 = JSON.stringify({
        "reqId" : window.Id,
        "travel" : checkTravel,
        "accomodation" : checkAccom,
        "perDiem" : checkPerDiem,
        "localCharges" : checkLocalCharges,
        "visa" : checkVisa,
        "venue" : checkVenue,
        "usd" : usd,
        "sgd" : sgd,
        "eur" : eur,
        "buffUSD" : bufferUsd,
        "buffSGD" : bufferSgd,
        "buffEUR" : bufferEur
      })
      if(deliverySpoc.length > 0){
      let del = deliverySpoc.split(',');
      deliverySpocId = del[0];
      deliverySpocName = del[1]
    }
    let req = JSON.stringify({
      "id" : window.Id,
      "deliverySpocId" :deliverySpocId,
      "deliverySpocName" : deliverySpocName,
      "totalExpense" :totalSum!== undefined? Number(totalSum.replace(/,/g, '')):0,
      'expForm':expFormName,     
    });
      let trainer = trainer_id.split(",");
    let data = JSON.stringify({
      "month" : ((pre_month.getFullYear()) + "/"+(pre_month.getMonth()+1)),
        "courseCode" : precourseCode,
        "courseName" : precourseName,
        "trainerName" : trainerName,
        "techCall" : checktechcall,
        "trainingLocation" : prelocation,
        "numberOfTrainingDays" : days,
        "reqId" : window.Id,
        "trainerId" : trainer[0],
        "totalParticipants" : preTotalParticipants,
        "techCallDate" : techCallDate,
        "availableDates" : trainerAvalibalDates
    });   
    let reqdata = JSON.stringify({
      "reqList" : rowsData,
    })
    let formData = new FormData();
    formData.append("reqList" ,reqdata);
    formData.append("reqId",Number(window.Id));
    formData.append("req",req);
    formData.append('expForm',expForm)  
    let form = new FormData();
    form.append("reqId" , window.Id);
    form.append("totalExpense",totalSum!== undefined? Number(totalSum.replace(/,/g, '')):0);
    // const con = {'Content-Type' :  'multipart/form-data'}
    try {
      const config = {
        headers : {'Content-Type' :  'application/json','Authorization': `Bearer ${localStorage.getItem("token")}`}
    }
    const config1 = {
      headers : {'Content-Type' :  'multipart/form-data','Authorization': `Bearer ${localStorage.getItem("token")}`}
  }
    try{  
      if(checkTraining === "Update"){
        console.log("CheckTraingInfo"+checkTraining);
        res = await axios.post(`${window.baseUrl}updateTrainingData/`,data,config);
      }
      else{
        res = await axios.post(`${window.baseUrl}postTraining/`,data,config);
      }
      if(checkFlags === "Update"){
        console.log("Sending Check flags"+checkFlags);
        res2 = await axios.post(`${window.baseUrl}Flags/updateFlags`,data1,config);
      }
      else{
        res2 = await axios.post(`${window.baseUrl}Flags/storeFlags`,data1,config);
      }
      if(checkDeliveryExpense === "Update"){
        console.log("checkDeliveryExpense"+checkDeliveryExpense);
        res1 = await axios.post(`${window.baseUrl}updateDeliveryData`,formData,config1);
      }
      else{ 
        res1 = await axios.post(`${window.baseUrl}postDeliveryData/`,formData,config1);
      }     
      let reqremarks ={
        userRoles : localStorage.getItem("user_authority"),
        remarks : preConRemarks,
        pageNo : 2
      }
      let res4 = await axios.post(`${window.baseUrl}preConformation/emailNotify`,form,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
      // let r = await axios(`${window.baseUrl}requirementremarks/storeRemarks?reqId=10`,reqremarks);     
      axios({
        method:'post',
        url:`${window.baseUrl}requirementremarks/storeRemarks?reqId=${window.Id}`,
        data:reqremarks,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
    }
    catch(err){
      toast.update(id, { render: "Error while uploading Delivery Expense !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
    }
    if((res.status && res1.status && res2.status)== 200){
      toast.update(id, { render: "Delivery Expense Added Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
      await sleep(3000);
      navigate("/RequirementList");
    }
    else{
      toast.update(id, { render: "Error while uploading Delivery Expense !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
    }
  }
  catch(err){
    toast.update(id, { render: "Error while uploading Delivery Expense !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
    console.log(err);
  }
}
};  
for(let key in window.dict){
  if(window.dict[key]!=null){
    total_exp = total_exp    + window.dict[key];
  }
}
const[requirementList,setRequirementList] = useState([]);
let valueDict = {};
function addReq(key,value){  
  valueDict["reqId"] = window.Id
  valueDict[key] = value; 
}
function addDictToList(){
  if(valueDict!=''){
requirementList.push(valueDict);
}
}
const[costPerDay,setCostPerDay] = useState(0);
const[totalOrderValue,settotalOrderValue] = useState(0);
const[remarketer,setRemarketer] = useState(0);
const[remarketPercent,setRemarketPercent] = useState(0);
const[contingencyPercent,setContingencyPercent] = useState(15);
// const[totalExpense,setTotalExpense] = useState(0); 
let totalExpense = window.sum;
const[revenue,setRevenue] = useState(0);
const[propTotalDays,setPropTotalDays] = useState("");
const[propTotalParticipants,setPropTotalParticipants] = useState("");
const[propUsd,setPropUsd] = useState("");
const[propSgd,setPropSgd] = useState("");
const[propEur,setPropEur] = useState("");
const[propBuffUsd,setPropBuffUsd] = useState("");
const[propBuffSgd,setPropBuffSgd] = useState("");
const[propBuffEur,setPropBuffEur] = useState("");
const[propTravel,setPropTravel] = useState("");
const[propAccom,setPropAccom] = useState("");
const[propPerdiem,setPropPerdiem] = useState("");
const[propLocalCharges,setPropLocalCharges] = useState("");
const[propVisa,setPropVisa] = useState("");
const[propVenue,setPropVenue] = useState("");
const[propRowsData,setPropRowsData] = useState([]);
const[grossProfitPercent,setGrossProfitPercent] = useState(0);
const[error,setError] = useState(false);
const[propRemarks,setPropRemarks] = useState("");
const[propManagerRemarks,setPropManagerRemarks] = useState("");
const Summary_negoation=[{name:'Gross Profit',value:revenue},
{name:'Profit',value:grossProfitPercent+'%'},
{name:'Remarks',value:propRemarks!==''?propRemarks:'none'},];
const setCost = event => {
  setCostPerDay(event.target.value);
  settotalOrderValue(event.target.value * days);
  setContingency((event.target.value * days *contingencyPercent)/100);
  setSalesExpenses(deliveryTotalExpense + ((event.target.value * days *contingencyPercent)/100) + ((event.target.value * days * remarketPercent)/100));
  setRevenue((event.target.value * days) - (deliveryTotalExpense + remarketer + ((event.target.value * days *contingencyPercent)/100)));
  if(event.target.value > 0){
  setGrossProfitPercent(((event.target.value * days) - (deliveryTotalExpense + remarketer + ((event.target.value * days *contingencyPercent)/100)))/(event.target.value * days)*100);
  }
  else{
    setGrossProfitPercent(0);
  }
}
const setremarket = event => {
  setRemarketPercent(event.target.value);
  setRemarketer(totalOrderValue * event.target.value / 100);
  setRevenue(totalOrderValue - (deliveryTotalExpense + (totalOrderValue * event.target.value / 100) + contingency));
  setGrossProfitPercent((totalOrderValue - (deliveryTotalExpense + (totalOrderValue * event.target.value / 100) + contingency))/totalOrderValue*100);
  setSalesExpenses(deliveryTotalExpense + contingency + totalOrderValue * event.target.value / 100)
}
const setContin = event => {
  setContingencyPercent(event.target.value);
  setContingency(totalOrderValue * event.target.value / 100);
  setRevenue(totalOrderValue - (deliveryTotalExpense + remarketer + (totalOrderValue * event.target.value / 100)));
  setGrossProfitPercent((totalOrderValue - (deliveryTotalExpense + remarketer + (totalOrderValue * event.target.value / 100)))/totalOrderValue*100);
  setSalesExpenses(deliveryTotalExpense + remarketer + totalOrderValue * event.target.value / 100);
}


//04-07-2023 - vendor settlements
let vendorsubmit =useCallback(async(e)=>{
  
  //const id =toast.loading("please wait..",{})
  let data = e.data;
  let vendsettle=JSON.stringify({
      reqId:data.Id,
      deliveryExpenseHead:data.deliveryExpenseHead,
	    // vndStlDescription:data.vndStlDescription,
	    // vndStlExpenseValue:data.vndStlExpenseValue,
	    // vndStlDays:data.vndStlDays,
      // vndStlGstPercentage:data.vndStlGstPercentage,
	    // vndStlGstValue:data.vndStlGstValue,
	    // vndStlTdsValue:data.vndStlTdsValue,
	    // vndStlInrCost:data.vndStlInrCost,
	    // vndStlWht:data.vndStlWht,
	    // vndStlWhtValue:data.vndStlWhtValue,
      // vndStlNetPayableAmount:data.vndStlNetPayableAmount,
      // vndStlTdsPercentage:data.vndStlTdsPercentage,
    	// vndStlCurrencyType:data.vndStlCurrencyType,
	
  });
  const config={
    headers : {'Content-Type' :  'application/json',
    'Authorization': `Bearer ${localStorage.getItem("token")}`}
  }
  try{
  let res =await axios.post(`${window.baseUrl}vendorexpensehead/setVendorSettlement`,vendsettle,config);
  if(res.status=== 200){
    toast.update(id, { render: "vendor settlement", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});       
    sleep(3000);
    navigate("/RequirementList");
  }else{
    toast.update(id, { render: "vendor error", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});       
    sleep(3000);
    navigate("/RequirementList");
  }
}  
catch(err){
  toast.update(id, { render: "Error while adding vendor", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
 } 
  })

  const onCellValueChanged = useCallback((event) =>{
    console.log('onCellValueChanged :'+event.colDef.field+'='+event.newvalue)
  })


// 07-06-2023 - Proposal submission logic rework Start


let propHandleSubmit = async(e,action) => {
  const id = toast.loading("Please wait...",{
  })
  let prop_data =JSON.stringify ({
    reqId : window.Id,
    costPerDay : costPerDay,
    totalExpense : Number(reqTotalExpense.replace(/,/g, '')),
    totalOrderValue : totalOrderValue,
    reMarketerPercent : remarketPercent,
    reMarketerValue : remarketer,
    contingencyPercent : contingencyPercent,
    contingencyValue : contingency,
    gkRevenue : revenue,  
    grossProfitPercent : grossProfitPercent.toFixed(2),
    salesSpocRemarks : propRemarks
  }); 
  const config = {
    headers : {'Content-Type' :  'application/json',
    'Authorization': `Bearer ${localStorage.getItem("token")}`}
  }
  let boolSaveProposal = false;
  let sndMngrEml="No";

  if(grossProfitPercent < 15){
    if(user_authority.includes(3)){
      toast.update(id, { render: "Gross profit to be greater than 15%", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
    }else if(propRemarks.length == 0){
      toast.update(id, { render: "Remarks Mandatory", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
    }else{
      boolSaveProposal=true;  
      if(action==='save') sndMngrEml='Yes';
    }
  }
    if(grossProfitPercent >= 15 || boolSaveProposal) {
      try {       
      let prop = await axios.post(`${window.baseUrl}proposal/addproposal?mgrEmltrgr=`+sndMngrEml,prop_data,config);
      console.log(prop);
      if(prop.status === 200){
          if(boolSaveProposal && action==="save"){

            toast.update(id, { render: "Proposal sent for Manager Consent", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});  
          }else if(boolSaveProposal && action==="rework"){

            let preClosureFormData1 = new FormData();
            preClosureFormData1.append("isReWork",true);
            preClosureFormData1.append("reqId",window.Id);
            preClosureFormData1.append("totalOrderValue", totalOrderValue);
            const config = {
              headers : {'Content-Type' :  'multipart/form-data',
              'Authorization': `Bearer ${localStorage.getItem("token")}`}
            }
            try {
              
              let res = await axios.post(`${window.baseUrl}preClosure/reWork/emailNotify`,preClosureFormData1,config);
              if (res.status === 200) {
                toast.update(id, { render: "Mail Sent To Delivery Spoc", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});       
              }
                sleep(3000);
                navigate("/RequirementList");            
            }catch(err){
              toast.update(id, { render: "Error while uploading Proposal !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
            }
            toast.update(id, { render: "Proposal sent for Delivery Spoc", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});  
          }else{
            toast.update(id, { render: "Proposal added successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
          }          
          sleep(3000);  
          navigate("/RequirementList");
      }    
    }catch(err){
      toast.update(id, { render: "Error while uploading Proposal !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
    }
  }

}

// 07-06-2023 - Proposal submission logic rework end...



// 07-08-2023 re-writing  manager approval/rejection of proposal start
let handleApproveReject = async(e,action) => {
  const id = toast.loading("Please wait...",{
   })
   console.log(propManagerRemarks)
   if(propManagerRemarks === null ){
     toast.update(id, { render: "Please enter remarks", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
   }
   else{
     console.log(propManagerRemarks);

    let mgrConsentStstus = false;
    if(action ==='Approved') mgrConsentStstus = true;


   let form = new FormData();
   form.append('consentStatus' , mgrConsentStstus);
   form.append('reqId' , window.Id);
   form.append('remarks',propManagerRemarks);
   try{
   let app = await axios.post(`${window.baseUrl}requirement/action/consentStatus`,form,{
     headers: {
       'Authorization': `Bearer ${localStorage.getItem("token")}`
     }
   });
   if(app.status === 200){
     toast.update(id, { render: "Proposal "+action+" successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
     sleep(3000);
     navigate("/ConsentTable");
   }
   }
   catch(err){
    toast.update(id, { render: "Error while updating the Proposal to "+action+". \n Please try after sometime!!", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
   }
 }
 }
// 07-08-2023 re-writing  manager approval/rejection of proposal end

//vendor po start

const[vendorstname,setvendorstname]=useState('');
const[vendorstpo,setvendorstpo]=useState('');
const[vendorstdate,setvendorstdate]=useState('');
const[vendorstvalue,setvendorstvalue]=useState('');
const[vendorstexphds,setvendorstexphds]=useState('');
const[vendorstpay,setvendorstpay]=useState('');
const[vendorstfile,setvendorstfile]=useState('');
const[vendoc,setvendoc]=useState('');

let handlevendorPoSubmit=async(e)=>{
  const id = toast.loading("Please wait...",{});
 e.preventDefault();
 let data = JSON.stringify({
  reqId:Number(window.Id),
 poVndName:vendorstname,
 VndPoNumber:vendorstpo,
 VndPoValue:vendorstvalue,
 VndPoExpenseHead:vendorstexphds,
 VndPoPaymentTerms:vendorstpay,
 VndPoDate:vendorstdate,
 VndPoDocName:vendorstfile
    });
    let vendorpostlFormData=new FormData();
    vendorpostlFormData.append("vendorPo",data);
    vendorpostlFormData.append("vndPoDoc",vendorstfile);
    const config={
      headers : {
        'Content-Type' : 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
    }
  }
  try{
    if(vendorstfile===null){
      toast.update(id,{ render: "file mand", type: "error", isLoading: false, autoClose: 3000, closeButton: true, theme: 'colored', progress: undefined });
    }else{
    let res=await axios.post(`${window.baseUrl}vendorpo/storePO`,vendorpostlFormData,config);
    if(res.status===200)
    {
      toast.update(id,{ render: "vendor po submitted", type: "success", isLoading: false, autoClose: 3000, closeButton: true, theme: 'colored', progress: undefined });
      sleep(3000);
      navigate("/RequirementList");
    }}
  }
  catch(err){
    toast.update(id,{ render: " Error while  creating vendor po.", type: "error", isLoading: false, autoClose: 3000, closeButton: true, theme: 'colored', progress: undefined });
  }
  }



//req closure start
const[po_numbers,setpo_numbers]=useState('');
   const[po_values,setpo_values]=useState('');
   const[file_uploads,setfile_uploads]=useState(null);
   const[fileName,setFileName] = useState('');
   const[poRemarks,setPoRemarks] = useState('');
   const[poDate,setPoDate] = useState('');
   const[payment_numbers,setpayment_numbers]=useState('');
   const[payment_amt,setpayment_amt]=useState('');
   const[totalpayamt,settotpayamt]=useState(0);
   const[paymentRemarks,setPaymentRemarks] = useState('');
   const[paymentfileName,setpaymentFileName] = useState('');
   const[paymentfile_uploads,setpaymentfile_uploads]=useState('');
   const[tentativepayment,settentativepayment]=useState('');
const[payment_type,setpayment_type]=useState('');
const[payment_ID,setpayment_ID]=useState('');
const [updatepay,setupdatepay]=useState(false);

  //  const[fileupload,setfileupload]=useState([]);
  let  windowrepo = "GKTSAGE_Repo/PO UPDATE"
   const[id,setId] = useState("");
   const uploadFile = event => {
   setfile_uploads(event.target.files[0]);
   setFileName(event.target.files[0].name);  
}
const[prospectFileUpload,setProspectFileUpload] = useState(null);
const[prospectFileUploadName,setProspectFileUploadName] = useState('');
const uploadProspectFile = event => {
  console.log(event.target.files[0]);
  setProspectFileUpload(event.target.files[0]);
  setProspectFileUploadName(event.target.files[0].name);
}
const uploadInvoiceFile = event => { 
  console.log(event.target.files[0]);
  setInvoiceFileUploads(event.target.files[0]);
  setInvoiceFileUploadsName(event.target.files[0].name);
  console.log('set',invoiceFileUploadsName)
} 
const uploadpaymentFile = event => {
  setpaymentfile_uploads(event.target.files[0]);
  setpaymentFileName(event.target.files[0].name);  
}
   const[poDoc,setpoDoc] = useState([]);
   let handlePoSubmit=async(e)=>{
    const id = toast.loading("Please wait...",{
    })
   e.preventDefault();
   let data = JSON.stringify({
   reqId: window.Id,
   poValue:Number(po_values.replace(/,/g, '')),
   poDocName : fileName,
   poNumber : po_numbers,
   poDate : poDate
      });
    if(file_uploads === null){
      toast.update(id, { render: "Please upload new PO File", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
    }
else{
    try{
      const config={
        headers :{'Content-Type':'multipart/form-data','Authorization': `Bearer ${localStorage.getItem("token")}`}
       }
       const  formData = new FormData();
       formData.append("PO",data);
       formData.append("poDoc",file_uploads);

       let reqremarks ={
        userRoles : localStorage.getItem("user_authority"),
        remarks : poRemarks,
        pageNo : 4  
      }
       let res = await axios.post(`${window.baseUrl}purchaseOrder/storePO`,formData,config);
      axios({
        method:'post',
        url:`${window.baseUrl}requirementremarks/storeRemarks?reqId=${window.Id}`,
        data:reqremarks,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
        if(res.status==200){
          toast.update(id, { render: "Po Uploaded Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
          sleep(3000);
         window.location.reload(false);
      }
      else{
        toast.update(id, { render: "Some Error Occured", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
      }
     }
     catch(err){
      toast.update(id, { render: err.message, type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
     }
    }
   };
   let handleInvoiceSubmit=async(e)=>{
    const id = toast.loading("Please wait...",{
    })
   e.preventDefault();
   let data = JSON.stringify({
   reqId: window.Id,
   invoiceValue : invoiceValue,
   invoiceDocName : invoiceFileUploadsName,
   invoiceNumber : invoiceNumber,
   invoiceDate : invoiceDate,
   tentativeOption : tentativePayment,
      });
      if(invoiceFileUploads === null){
        toast.update(id, { render: "Please upload new Invoice file", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
      }
    else{
    try{
      const config={
        headers :{'Content-Type':'multipart/form-data','Authorization': `Bearer ${localStorage.getItem("token")}`}
       }
       const  formData = new FormData();
       formData.append("invoice",data);
       formData.append("invoiceDoc",invoiceFileUploads);     
       let reqremarks ={
        userRoles : localStorage.getItem("user_authority"),
        remarks : invoiceRemarks,
        pageNo : 5  
      }
      axios({
        method:'post',
        url:`${window.baseUrl}requirementremarks/storeRemarks?reqId=${window.Id}`,
        data:reqremarks,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })      
      await axios.post(`${window.baseUrl}Invoice/storeInvoice`,formData,config)
      .then((res) => {
        if(res.status==200){
          setCheckInvoiceSubmit(false);
          toast.update(id, { render: "Invoice Uploaded Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
          sleep(3000);
          window.location.reload(false);
      }
      else{
        toast.update(id, { render: "Some Error Occured", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
      }
      })      
     }
     catch(err){
      toast.update(id, { render: err.message, type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
     }
    }
   };
     
  let handlepreclosureupdate=async(e)=>{
    const id=toast.loading("Please wait...",{});
    e.preventDefault();
   
    let data =JSON.stringify({
                  reqId:Number(window.Id),
                  fromDate: fromdate,
                  toDate: todate,
                  noOfDays : days,  
                  noOfHours :hours,
                  timings: timings,
                  timeZone: zone,
                  contactPerName :name,
                  totalOrderValue : tov,
                  preClosureDocName:preClosureDocName,
                  podelay:podelay,
                  venue:venue,
                  mobileNo :number,
                  salesSpocRemarks:preclosremarks,
                  salesManagerRemarks:premanagerremarks,
                  

    });
    let preClosureFormData = new FormData();
    preClosureFormData.append("preClosure",data);
    preClosureFormData.append("preClosureDoc",doc);
   
    // preClosureFormData2.append("totalOrderValue", totalOrderValue);
    
    const config={
      headers : {
        'Content-Type' : 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
    }
  }
    try{
      if(preclosremarks.length == 0){
        toast.update(id, { render: "Remarks Mandatory", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
      }
      else{
    let res = await axios.post(`${window.baseUrl}preClosure/update/${window.Id}`,preClosureFormData,config);
    if (res.status === 200) {
      toast.update(id, { render: "PreClosure Updated Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
      console.log("PoDelay --> "+podelay);
      
        
        let preClosureFormData2 = new FormData();
        preClosureFormData2.append("consentStatus",podelay);
        preClosureFormData2.append("reqId",window.Id);
        preClosureFormData2.append("remarks",preclosremarks); //   set the remarks provided by salesspoc during training confirmation.
        let res = await axios.post(`${window.baseUrl}requirement/action/setTrngConfMngrCnsnt`,preClosureFormData2,config);
        if (res.status === 200) {
          // if(user_authority.includes(3)){
            if(podelay.toString().toLowerCase() ==="false"){
              let preClosureFormData3 = new FormData();
              preClosureFormData3.append("isReWork",false);
              preClosureFormData3.append("reqId",window.Id);
              preClosureFormData3.append("totalOrderValue", totalOrderValue);
              let res = await axios.post(`${window.baseUrl}preClosure/reWork/emailNotify`,preClosureFormData3,config);
              if (res.status === 200) {
                
                toast.update(id, { render: "PreClosure Submitted Successfully And Mail Sent To Operations", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
              }else{
                toast.update(id, { render: "PreClosure Updated Successfully!... ", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
              }
            navigate("/RequirementList");
         }else{
          toast.update(id, { render: "PreClosure Updated Successfully ", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
          navigate("/RequirementList");
         }
          
      }else {
            navigate("/RequirementList");
        }
       } 
      }
    } catch(e) {
      toast.update(id, { render: "Error while Updating Preclosure !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
    }    
  };
   const[preClosureDocName,setPreClosureDocName] = useState("");
  let handlepreclosuresubmit=async(e)=>{
    const id=toast.loading("Please wait...",{})
    e.preventDefault();
    
    let data =JSON.stringify({
                  reqId:Number(window.Id),
                  fromDate: fromdate,
                  toDate: todate,
                  noOfDays : days,  
                  noOfHours :hours,
                  timings: timings,
                  timeZone: zone,
                  contactPerName :name,
                  totalOrderValue : tov,
                  preClosureDocName:preClosureDocName,
                  podelay:podelay,
                  venue:venue,
                  mobileNo :number,
                  salesSpocRemarks:preclosremarks,
                  salesManagerRemarks:premanagerremarks,
                 
    });
    let preClosureFormData = new FormData();
    preClosureFormData.append("preClosure",data);
    preClosureFormData.append("preClosureDoc",doc);
    
    const config={
      headers : {
        'Content-Type' : 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
    }
  }
    try{
       
      if(preclosremarks === null || preclosremarks === 'undefined'){
        toast.update(id, { render: "Remarks Mandatory", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
      }
      else{
    let res = await axios.post(`${window.baseUrl}preClosure/storePreClosure`,preClosureFormData,config);
    if (res.status === 200) {
      console.log("PoDelay --> "+podelay);
         
        let preClosureFormData2 = new FormData();
        preClosureFormData2.append("consentStatus",podelay);
        preClosureFormData2.append("reqId",window.Id);
        preClosureFormData2.append("remarks",preclosremarks); //   set the remarks provided by salesspoc during training confirmation.
        let res = await axios.post(`${window.baseUrl}requirement/action/setTrngConfMngrCnsnt`,preClosureFormData2,config);
        if (res.status === 200) {
          if(podelay.toString().toLowerCase() ==="false"){
          let preClosureFormData3 = new FormData();
          preClosureFormData3.append("isReWork",false);
          preClosureFormData3.append("reqId",window.Id);
          preClosureFormData3.append("totalOrderValue", totalOrderValue);
           let res = await axios.post(`${window.baseUrl}preClosure/reWork/emailNotify`,preClosureFormData3,config);
           if (res.status === 200) {
           toast.update(id, { render: "PreClosure Submitted Successfully And Mail Sent To Operations", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
            }
            else{ toast.update(id, { render: "PreClosure Updated Successfully.", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
          }
          navigate("/RequirementList");  
         }
         else{
           toast.update(id, { render: "PreClosure Sent For Manager Consent", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
          navigate("/RequirementList");
         }

      }else{
          navigate("/RequirementList");
        
      }
    }
    }
    } catch(e) {
      toast.update(id, { render: "Error while creating Preclosure !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
    }
  };

  //preclosure file delete
  let preclosurefileDelete = async (fileName) => {
    const Id = toast.loading("Please wait...",{
    })
    const config ={
      headers : {'Content-Type' :  'multipart/form-data',
      'Authorization': `Bearer ${localStorage.getItem("token")}`}
    }    
    console.log(fileName); 
  try{
  let res = await axios.post(`${window.baseUrl}preClosure//deleteData/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`,config);
  if(res.status === 200){
    toast.update(Id, { render: "File Deleted Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
    setFileName('');
  }
  }
  catch(e){
    toast.update(Id, { render: "Error while Deleting the File !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
  }    
  }


  //preclosureapprove reject --start
  const[managerconsent2,setManagerConsent2]=useState();
  const[aprvrjct2,setaprvrjct2]=useState();
  const[premanagerremarks,setpremanagerremarks]=useState();

  let handleprecloseApproveReject = async(e,action) => {
    const id = toast.loading("Please wait...",{
     })
   
     if(premanagerremarks=== null || premanagerremarks===""){
       toast.update(id, { render: "Please enter remarks", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
     }
     else{
       console.log(premanagerremarks);
  
      let mgrConsentStstus2 = 'Rejected';
      if(action ==='Approved') mgrConsentStstus2 = 'Approved';
  
  
     let form = new FormData();
     form.append('mgrAction',mgrConsentStstus2);
     form.append('reqId' , window.Id);
     form.append('mgrRemarks',premanagerremarks);
     try{
     let app = await axios.post(`${window.baseUrl}requirement/action/aprvRjctTrngConfMngrCnsnt`,form,{
       headers: {
         'Authorization': `Bearer ${localStorage.getItem("token")}`
       }
     });
     if(app.status === 200){
       toast.update(id, { render: "Preclosure "+action+" successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
       sleep(3000);
       navigate("/ConsentTable");
     }
     }
     catch(err){
      toast.update(id, { render: "Error while updating the Pre-Closure to "+action+". \n Please try after sometime!!", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
     }
   }
   }
  
  //preclosureapprove reject --End



  let handleCheckConfirm = async(e) => {
    confirmAlert({
      message: 'Are you sure to close the requirement -'+seqNumber,
      buttons: [
        {
          label: 'Yes',
          onClick: () => handlecloserequirementsubmit()
        },
        {
          label: 'No',
          onClick: () => alert('Click No')
        }
      ]
    });
  }
  let handlecloserequirementsubmit=async()=>{ 
    // const id = toast.loading("please wait...",{})
    let data = JSON.stringify({
      reqId:Number(window.Id),
    });
    let closerequirementFormData = new FormData();
    // closerequirementFormData.append("reqClose",true);
    closerequirementFormData.append("reqId",window.Id);
    const config={
      headers : {
        'Content-Type' : 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
    }
  }
    try{
    let res = await axios.post(`${window.baseUrl}requirement/submit/isReqClose`,closerequirementFormData,config);
    if (res.status === 200) {
      setclosereqsubmit(false);
      toast.update(id, { render:"Requirement Closed Successfully.", type:" success" ,isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
      // window.location.reload(false);
      navigate("/RequirementList");
       } 
    } catch(e) {
      toast.update(id, { render: "Error While Closing The Requirement !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
    }
  }
   let handlePaymentSubmit=async(e)=>{
    const id = toast.loading("Please wait...",{
    })
   e.preventDefault();
   let data = JSON.stringify({
   reqId:Number(window.Id),
   amount:Number(payment_amt.replace(/,/g, '')),
   paymentDoc : paymentfileName,
   refNumber : payment_numbers,
   date : tentativepayment,
   partialorFullPay:payment_type,
      });
    try{
      const config={
        headers :{'Content-Type':'multipart/form-data','Authorization': `Bearer ${localStorage.getItem("token")}`}
       }
       const  formData = new FormData();
       formData.append("payment",data);
       formData.append("paymentDoc",paymentfile_uploads);

       let reqremarks ={
        userRoles : localStorage.getItem("user_authority"),
        remarks : paymentRemarks,
        pageNo : 4  
      }
       let res = await axios.post(`${window.baseUrl}payment/storePayment`,formData,config);  
      // let r = await axios(`${window.baseUrl}requirementremarks/storeRemarks?reqId=10`,reqremarks);
      axios({
        method:'post',
        url:`${window.baseUrl}requirementremarks/storeRemarks?reqId=${window.Id}`,
        data:reqremarks,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
        if(res.status==200){
          toast.update(id, { render: "Payment Uploaded Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
          sleep(3000);
          navigate("/RequirementList");
          setpayshow(false);
          axios.get(`${window.baseUrl}payment/getPayment/reqId/${window.Id}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res) =>{
            if(res.data != ''){
              setbuttonvisible(res.data[0].partialorFullPay);
              setCheckPaymentStatus(false);
              let dataamt=0;
              const totpay= res.data.map((e)=>{
                dataamt =e.amount+dataamt;
              });
              console.log(dataamt
                );
              settotpayamt(dataamt);
              const rows= res.data.map((e)=>{e.partialorFullPay == true ? e.partialorFullPay = "fullPay" : e.partialorFullPay = "partial";return e});
              setpayRowData(rows);
            }
          }
          )    
      }
      else{
        toast.update(id, { render: "Some Error Occured", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
      }
     }
     catch(err){
      toast.update(id, { render: err.message, type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
     }
   };
   let handlePaymentupdate=async(e)=>{
    const id = toast.loading("Please wait...",{
    })
   e.preventDefault();
   let data = JSON.stringify({
    payment_id:payment_ID,
   reqId:Number(window.Id),
   amount:Number(payment_amt),
   paymentDoc : paymentfileName,
   refNumber : payment_numbers,
   date : tentativepayment,
   partialorFullPay:payment_type,
      });
    try{
      const config={
        headers :{'Content-Type':'multipart/form-data','Authorization': `Bearer ${localStorage.getItem("token")}`}
       }
       const  formData = new FormData();
       formData.append("payment",data);
       formData.append("paymentDoc",null);
       let reqremarks ={
        userRoles : localStorage.getItem("user_authority"),
        remarks : poRemarks,
        pageNo : 4  
      }
       let res = await axios.post(`${window.baseUrl}payment/updatePayment`,formData,config);
       // let r = await axios(`${window.baseUrl}requirementremarks/storeRemarks?reqId=10`,reqremarks);
      axios({
        method:'post',
        url:`${window.baseUrl}requirementremarks/storeRemarks?reqId=${window.Id}`,
        data:reqremarks,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
        if(res.status==200){
          toast.update(id, { render: "Payment Uploaded Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
          sleep(3000);
          navigate("/RequirementList");
          setpayshow(false);
          axios.get(`${window.baseUrl}payment/getPayment/reqId/${window.Id}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res) =>{
            if(res.data != ''){
              setbuttonvisible(res.data[0].partialorFullPay);
              setCheckPaymentStatus(false);
              let dataamt=0;
              const totpay= res.data.map((e)=>{
                dataamt =e.amount+dataamt;
              });
              console.log(dataamt
                );
settotpayamt(dataamt);
const rows= res.data.map((e)=>{e.partialorFullPay == true ? e.partialorFullPay = "fullPay" : e.partialorFullPay = "partial";return e});
setpayRowData(rows);
            }
          }
          )   
      }
      else{
        toast.update(id, { render: "Some Error Occured", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
      }
     }
     catch(err){
      toast.update(id, { render: err.message, type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'}); 
     }
   };
   
   // PRECONFIRMATION PAGE    
   const[curr,setCurr] = useState([]);
    const[costDes,setCostDes] = useState([]);
    const[delExp,setDelExp] = useState([]);
    const[trainerCompany,setTrainerCompany] = useState('');
    const[trainerIndia,setTrainerIndia] = useState(0);
    const[trainerAbroad,setTrainerAbroad] = useState(0);
    const[techCallDate,setTechCallDate] = useState();
    const summary_trainerdet=[{name:'Trainer Name',value:trainerName!==''?trainerName:'select the trainer'},
    {name:'India',value:trainerIndia},
    {name:'Abroad',value:trainerAbroad}]; 
    useEffect(()=>{
        axios
      .get(`${window.baseUrl}utility/get/FOREX`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        if(curr.length == 0){
        res.data.map((a)=>{
            curr.push(a.value);
        })
    }      
      })
      .catch((error) => {
        console.log(error);
      });  
      axios
      .get(`${window.baseUrl}utility/get/COSTDESC`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        if(costDes.length == 0){
        res.data.map((b) =>{
            costDes.push(b.value);
        })
    }       
      })
      .catch((error) => {
        console.log(error);
      });  
      axios
      .get(`${window.baseUrl}utility/get/DLVEXPHD`,{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        if(delExp.length === 0){
        res.data.map((c) =>{
          delExp.push(c.value);
        })
    }
      })
      .catch((error) => {
        console.log(error);
      });
    },[]);   
function currencyFormatter(params) {
  return params.value.toLocaleString("en-IN");
}
const rowHeight = 40;
   const [columnDefs, setColumnDefs] = useState([
    {field:'deliveryExpenseHead',filter:true,headerName:'Delivery Expense', pinned:true,cellEditor : 'agSelectCellEditor', cellEditorParams : {values : delExp}},
    {field:'cost',filter:true,headerName:'Cost' , valueFormatter : currencyFormatter},
    {field: 'currencyType', filter: true,headerName:'Currency Type',cellEditor : 'agSelectCellEditor', cellEditorParams : {values : curr}},
    {field: 'costDesc', filter: true,headerName:'Cost Desc',cellEditor : 'agSelectCellEditor', cellEditorParams : {values : costDes}},
    {field: 'pax', filter: true,headerName:'Pax'},
    {field: 'days', filter: true,headerName:'Hours/ Days'},
    { field: 'inrCost',filter: true,headerName:'Total Cost -INR',valueGetter : (params) =>{
    let deliveryExpenseHead = params.data.deliveryExpenseHead;
    let currency_type  = params.data.currencyType;
    let cost = params.data.cost;
    let cost_des = params.data.costDesc;
    let pax = params.data.pax;
    let days = params.data.days;
  
    if(currency_type === "USD"){
       value1 = (cost*Number(document.getElementById("bufferUSD").value)).toFixed(2);
    }
    else if(currency_type === "SGD"){
      value1 = (cost*Number(document.getElementById("bufferSGD").value)).toFixed(2);
    }
    else if(currency_type === "EUR"){
       value1 = (cost*Number(document.getElementById("bufferEUR").value)).toFixed(2);
    }
    else if(currency_type === "INR"){
      value1 = cost;
    }
    if(cost_des === "per pax"){
      value1 = value1 * pax;
      window.dict[deliveryExpenseHead] = value1;  
      
      params.data.inrCost = value1.toFixed(2); 
      calculateExpense(); 
    }
    else if(cost_des === "per day"){
      value1 = value1 * days;
      window.dict[deliveryExpenseHead] = value1;
       
      params.data.inrCost = value1.toFixed(2); 
      calculateExpense(); 
    }
    else if(cost_des === "per hour"){
      value1 = value1 * days;
      window.dict[deliveryExpenseHead] = value1;
       
      params.data.inrCost = value1.toFixed(2); 
      calculateExpense(); 
    }
    else if(cost_des === "per pax per day" ){
      value1 = value1 * pax * days;
      window.dict[deliveryExpenseHead] = value1;
      
      params.data.inrCost = value1.toFixed(2) 
      calculateExpense(); 
    }
    else if(cost_des === "per training" ){
      window.dict[deliveryExpenseHead] = value1;
      
      params.data.inrCost = value1; 
      calculateExpense();  
    }
        return Number(params.data.inrCost).toLocaleString("en-IN");
      },
       editable:false},
    {field : 'totalValue',hide : "true",headerName : "TotalVal"},
   {field:'Action',editable : false, hide : (user_authority.includes(3) || user_authority.includes(5)) ? true : false ,cellRendererFramework : (params) => <div><DeleteForeverIcon onClick={ e => deleteTableRows(params.node.id)}/></div> },
     ]);
     const defaultColDef = useMemo(() => {return { flex: 1, minWidth: 100, editable: true, resizable:true,wrapHeaderText : true, autoHeaderHeight : true,};}, []);
    const gridRef = useRef();    
    let totalSum = window.sum;
    const onRemoveSelected = useCallback(() => { const selectedData = gridRef.current.api.getSelectedRows();}, []);
    const [propColumnDefs, setPropColumnDefs] = useState([
     {field:'deliveryExpenseHead',filter:true,headerName:'Delivery Expense',pinned:true,editable:false, width : 70},
     {field:'cost',filter:true,headerName:'Cost',editable:false, valueFormatter : currencyFormatter, width : 60},
     {field: 'currencyType', filter: true,headerName:'Currency Type',editable:false},
     {field: 'costDesc', filter: true,headerName:'Cost Desc',editable:false},
     {field: 'pax', filter: true,headerName:'Pax',editable:false},
     {field: 'days', filter: true,headerName:'Days',editable:false},
     {field : 'inrCost', filter: true,headerName:'Total Cost',editable:false, valueFormatter : currencyFormatter},
    ]);
    const setCustomer = (selectedValue) => {
     setCustomerName(selectedValue);
   }

   //(3-7-23) vendor settlements main grid
   const[vendorrowDefs,vendorsetrowDefs]=useState();
   const[rowData1,setRowData1] =useState()
   const [invcsetcolumnDefs, setinvcsetColumnDefs] = useState([
    // {field:'id',headerName:'id'},
    // {field:'reqId',headerName:'reqid'},
    {field:'deliveryExpenseHead',filter:true,headerName:'Expense Head',editable:false},
    {field:'inrCost',filter:true,headerName:'Expense Value',editable:false},
    {field:'currencyType',filter:true,headerName:'Conversion',editable:false},       
    {field:'days', filter: true,headerName:'DAYS',editable:false},
    {field: 'vndStlGstPercentage',editable:true, filter: true,headerName:'GST %'},
    {field: 'vndStlTdsPercentage', filter: true,headerName:'TDS %'},
    {field: 'vndStlWht', filter: true,headerName:'WHT %'},  
    {field: 'vndStlGstValue', filter: true,headerName:'GST Value',editable:false
      // let total = params.data.inrCost;
      // let gstper = params.data.vndStlGstPercentage; 
      // return (total*(gstper/100));
    },   
    {field: 'vndStlTdsValue', filter: true,headerName:'TDS Value'
      // let total = params.data.inrCost;
      // let tdsper = params.data.vedtds; 
      // return (total*(tdsper/100));
     },    
    {field: 'vndStlWhtValue', filter: true,headerName:'WHT Value',editble:false,valueGetter:'data.inrCost * data.vedwht',
   
      // let total = params.data.inrCost;
      // let whtper = params.data.vedwht; 
      // return (total*(whtper/100));
    },
    
      // let curtypee=params.data.vedconversionconversion;
      // let whts=params.data.whts;
      // let inrCost=params.data.inrCost;

      // if (curtypee === 'USD') {
      //   return (Number(inrCost)- (Number(whts)))*usd.toFixed(2);      
      // } else if (curtypee === 'SGD') {     
      //   return (Number(inrCost)- (Number(whts)))*sgd.toFixed(2);     
      // } else if (curtypee === 'EUR') {     
      //   return (Number(inrCost)- (Number(whts)))*eur.toFixed(2);     
      // }else if(curtypee === "INR"){     
      //   return (Number(inrCost)- (Number(whts)))*eur.toFixed(2);       
      // }
    
    {field: 'vndStlNetPayableAmount', filter: true,headerName:'Net Payable',editable:false
      //let deliveryExpenseHead = params.data.deliveryExpenseHead;
      // let value3; 
      // let curtypee=params.data.currencyType;
      //  let vedwhtval=params.data.vedwhtval;
      //  let inrCost=params.data.inrCost;

      //  if(curtypee === "USD"){
      //   return(vedwhtval);
          
      //  } else if (curtypee === 'SGD') {     
      //    value3 =(Number(inrCost)- (Number(vedwhtval)))*sgd.toFixed(2);     
      //  } else if (curtypee === 'EUR') {     
      //   value3= (Number(inrCost)- (Number(vedwhtval)))*eur.toFixed(2);     
      //  }else if(curtypee === "INR"){     
      //   value3= (Number(inrCost)- (Number(vedwhtval)))*eur.toFixed(2);       
      //  }
        
    },
    {field:'vndStlInrCost',filter:true,headerName:'INR Cost',editable:false
      
      //return ((params.data.inrCost + params.data.rr - params.data.ee));
    },
    {field: 'vndStlDescription', filter: true,headerName:'Description'},
    ]);
//     useEffect(()=>{
//       axios.get(`${window.baseUrl}vendorexpensehead/copy-data`,{
//       headers: {
//         'Authorization': `Bearer ${localStorage.getItem("token")}`
//       }
//     }).then(res => res.json())
//     .then(vendorrowDefs =>vendorsetrowDefs(vendorrowDefs));    
//  },[]);
 useEffect(()=>{
  axios.get(`${window.baseUrl}vendorexpensehead/get/${window.Id}`,{
  headers: {
    'Authorization': `Bearer ${localStorage.getItem("token")}`
  }
}).then((response) =>{

  // response.data.pipe(fs.createWriteStream('ada_lovelace.jpg'))
  // let settlementGridData = [];
  // response.data.forEach(rowData1 => {settlementGridData.push(rowData1)});   
  setRowData1(response.data);

});
// }).then(res => res.json())


    
},[]);


   // Invoice Update page
   
   const[invoiceNumber,setInvoiceNumber] = useState('');
   const[invoiceDate,setInvoiceDate] = useState('');
   const[invoiceValue,setInvoiceValue] = useState(0);
   const[invoiceRemarks,setInvoiceRemarks] = useState('');
   const[invoiceFileUploads,setInvoiceFileUploads] = useState(null);
   const[invoiceFileUploadsName,setInvoiceFileUploadsName] = useState('');
   const Summary_po=[{name:'PO Number',value:po_numbers!==''?po_numbers:'empty'},
   {name:'PO Date',value:poDate!==''?poDate:'empty'},
   {name:'PO Value',value:po_values!==''?po_values:'empty'}];
   const Summary_invoice=[
   {name:'Invoice Number',value:invoiceNumber!==''?invoiceNumber:'empty'},
   {name:'Invoice Date',value:invoiceDate!==''?invoiceDate:'empty'},
   {name:'Invoice Value',value:invoiceValue!==''?invoiceValue:'empty'},];
   const Summary_file=[{name:'Expense File',value:expFormName},
   {name:'PO File',value:fileName!==''? fileName:null},
   {name:'Invoice File',value: invoiceFileUploadsName!==''? invoiceFileUploadsName:null},];

   const summaryfiledownload=(fname)=>{
    try{
      window.open((`${window.baseUrl}requirement/download/oneDrive/certs?id=${window.Id}&fileName=${fname}`),{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch(e){
      console.log(e);
    }
   }
 
   const [show, setShow] = useState(false);
   const[payshow,setpayshow]=useState(false);
   const [popup_content,setpopup_content]=useState([]);
   const  [popup_heading,setpopup_heading]=useState();
   const handleClose = () => setShow(false);
   const openpopup=(content)=>{
    setpopup_content(content==="invoice"?Summary_invoice:content==="po"?Summary_po:rowsData);
    setpopup_heading(content);
    setShow(true);
   }
   const openpaypopup=()=>{
    setpayshow(true);
   }
   const handlepayclose=()=>{
    setpayshow(false);
    setupdatepay(false); 
    setpayment_numbers('');
    setpayment_amt('');
    setpaymentFileName('');
    settentativepayment('');
    setpayment_type('');
   }
   const summary_qlfiles_download=(fileName)=>{
    try{
      window.open((`${window.baseUrl}download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`),{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch(e){
      console.log(e);
    }
   }
   const summary_pofiles_download=(fileName)=>{
    try{
      window.open((`${window.baseUrl}purchaseOrder/download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`),{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch(e){
      console.log(e);
    }
   }
   const summary_ivfiles_download=(fileName)=>{
    try{
      window.open((`${window.baseUrl}Invoice/download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`),{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch(e){
      console.log(e);
    }
   }
   const summary_payfiles_download=(fileName)=>{
    try{
      window.open((`${window.baseUrl}payment/download/oneDrive/docs?reqId=${window.Id}&fileName=${fileName}`),{
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch(e){
      console.log(e);
    }
   }
   function customerchange(e){
    setconPerMob('');   
    setCustomerName(e.target.value);    
    fetch(`${window.baseUrl}customer/getContphoneConNameByCusName?customer_name=${e.target.value}`,{    
   headers: {   
     'Authorization': `Bearer ${localStorage.getItem("token")}`
    }   
    })   
    .then(res => res.json() )    
    .then(record => {   
   let resetRecs = [];
    for(let i=0;i<record.length;i++){
      let contactPersonDetails = [];    
      let obj = {};
      obj.conPerName=record[i].contactPersonName;
      obj.mobileNum=record[i].contactMobileNumber;
      contactPersonDetails.push(obj);
      let newRec = record[i];
      newRec.contactPersonDetails=contactPersonDetails;
      resetRecs.push(newRec);
    }
   setContactperson(resetRecs);
    // setContactperson(record);   
     });
    }    
    function contactperson(e){   
    let mobno=e.target.options.selectedIndex-1;    
    let conpermobnum=conPerName[mobno].contactPersonDetails[0].mobileNum;    
    setconPerMob(conpermobnum);    
    console.log(conPerMob);    
    }
    const paygridRef = useRef();
    const [buttonvisible,setbuttonvisible]=useState(false);
    const [payrowData, setpayRowData] = useState([]);
    const [paycolumnDefs, setpayColumnDefs] = useState([{field: 'refNumber', filter: true,headerName:'Ref #'},{field:'partialorFullPay',filter:true,headerName:'Payment Type'},
        {field:String('amount').toLocaleString("en-IN"),filter:true,headerName:'Amount'},
    {field:'date',filter:true,headerName:'Date',cellRenderer: (data) => {
      return moment(new Date(data.data.date)).format("DD/MM/YYYY");
  }
  },
    {field:'paymentDoc',filter:true,headerName:'File'},
    {field : 'ACTION',cellRendererFramework : (params) =>
    <div>
      <EditIcon onClick={()=>updaterow(params.data)}/>
    </div>
    }
    ]); 
    const paydefaultColDef = useMemo(() => {return {  flex: 1,  minWidth: 150,  editable: true,resizable:true,};}, []);
    useEffect(() => {
        axios.get(`${window.baseUrl}payment/getPayment/reqId/${window.Id}`,{
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
          .then((res) =>{
            if(res.data != ''){
              setbuttonvisible(res.data[0].partialorFullPay);
              setCheckPaymentStatus(false);
              let dataamt=0;
              const totpay= res.data.map((e)=>{
                dataamt =e.amount+dataamt;
              });
              console.log(dataamt
                );
     settotpayamt(dataamt);
     const rows= res.data.map((e)=>{
     e.partialorFullPay == true ? e.partialorFullPay = "fullPay" : e.partialorFullPay = "partial";
     e.amount=e.amount.toLocaleString("en-IN");
     return e});
     setpayRowData(rows);
     setpayment_numbers('');
     setpayment_amt('');
     setpaymentFileName('');
     settentativepayment('');
     setpayment_type('');
            }
          }
          )
     },[]);
     let updaterow=(datas)=>{
      setupdatepay(true);
      console.log(datas)
      setpayshow(true);
      setpayment_numbers(datas.refNumber);
      setpayment_amt(datas.amount);
      setpaymentFileName(datas.paymentDoc);
      setpayment_ID(datas.payment_id);
      settentativepayment(datas.date);
      setpayment_type(datas.partialorFullPay=='partial'?"false":"true");  
     }
     function handleTentativePayment(invDate,e){
      setTentativePayment(e);
      setTentativePaymentDate(new Date(new Date(invDate).getFullYear(),new Date(invDate).getMonth(),new Date(invDate).getDate()+Number(e)).toLocaleDateString());
     }



// Post Training Page

const[attendanceFile,setAttendanceFile] = useState(null);
const[attendanceFileName,setAttendanceFileName] = useState(null);
const[reportsFile,setReportsfile] = useState(null);
const[reportsFileName,setReportsFileName] = useState(null);
const[certificatesFile,setCertificatesFile] = useState(null);
const[certificatesFileName,setCertificatesFileName] = useState(null);
const[client,setClient] = useState("");
const[trainingCourseName,setTrainingCourseName] = useState("");
const[trainingStartDate,setTrainingStartDate] = useState("");
const[trainingEndDate,setTrainingEndDate] = useState("");
const[trainingTotalParticipants,setTrainingTotalParticipants] = useState();
const[checkStatus,setCheckStatus] = useState(false);
const[checkAttendance,setCheckAttendance] = useState(true);

function PostTrainingFileDownload(fileName){
  window.open((`${window.baseUrl}postTraining/download/oneDrive/docs?reqId=${window.Id}&fileName=${fileName}`),{
    headers: {
      'Authorization': `Bearer ${localStorage.getItem("token")}`
    }
  });
}
function PostTrainingFileDelete(fileName,fileType){
  const id = toast.loading("Please wait...",{})
  let formData = new FormData();
  formData.append("reqId",window.Id);
  formData.append("fileName",fileName);
  axios({
    method:'Post',
    url:`${window.baseUrl}postTraining/deleteData/oneDrive/docs`,
    data:formData,
    headers: {
      'Authorization': `Bearer ${localStorage.getItem("token")}`,
      'Content-Type':'multipart/form-data'
    }
  })
  .then(res => {
    if(res.status ===  200){
      toast.update(id, { render: "File deleted successfully", type: "success", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
      if(fileType === "Attendance") {
        setAttendanceFileName(null);
      }
      else if(fileType === "Reports"){
        setReportsFileName(null);
      }
      else if(fileType === "Certificates"){
        setCertificatesFileName(null);
      }
    }
    else{
      toast.update(id, { render: "Error while deleting file", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
    }
  })
  .catch((err) => {
    toast.update(id, { render: "Error while deleting file", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
  })
}
function handleAttendanceSubmit(file){
  const id = toast.loading("Please wait...",{})
  let attendanceData = new FormData();
  attendanceData.append("attendanceFile",file);
  attendanceData.append("reqSqnNumber",seqNumber);
  if(file){
    if(file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"){
axios({
      method:'Post',
      url:`${window.baseUrl}postTraining/storeAttendanceData`,
      data:attendanceData,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`,
        'Content-Type':'multipart/form-data'
      }
    })
    .then((res) => {
      if(res.status === 200){
        toast.update(id, { render: "Attendance Uploaded Successfully", type: "success", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
        axios({
          method:'Post',
          url:`${window.baseUrl}postTraining/trainingDetails?reqSqnNumber=${seqNumber}`,
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`,
            'Content-Type':'multipart/form-data'
          }
        })
        .then((res) => {
          setCheckAttendance(false);
          setClient(res.data.client);
          setTrainingCourseName(res.data.coursename);
          setTrainingTotalParticipants(res.data.participantscount);
          setTrainingStartDate(res.data.fromdate);
          setTrainingEndDate(res.data.enddate);
          if(res.data.attendanceFile !== null){
          setCheckStatus(true);}
          setAttendanceFileName(res.data.attendancefile);
        })
      }
      else{
        toast.update(id, { render: "Error while uploading attendance", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
      }
    })
    .catch((err) => {
      toast.update(id, { render: "Error while uploading attendance", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
    })
    }
    else{
      toast.update(id, { render: "Please select an excel file", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
    }
  }
  else{
    toast.update(id, { render: "Please select an excel file", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
  }
}
function handleReportSubmit(file){
  const id = toast.loading("Please wait...",{})
  let reportData = new FormData();
  reportData.append("reportFile",file);
  reportData.append("reqSqnNumber",seqNumber);
  if(file){
    if(file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"){
axios({
      method:'Post',
      url:`${window.baseUrl}postTraining/storeReport`,
      data:reportData,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`,
        'Content-Type':'multipart/form-data'
      }
    })
    .then((res) => {
      if(res.status === 200){
        const config ={
          headers : {
            'Authorization': `Bearer ${localStorage.getItem("token")}`,
            'Content-Type':'multipart/form-data'
          }
        }
        toast.update(id, { render: "Reports Uploaded Successfully", type: "success", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
        axios({
          method:'Post',
          url:`${window.baseUrl}postTraining/trainingDetails?reqSqnNumber=${seqNumber}`,
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`,
            'Content-Type':'multipart/form-data'
          }
        })
        .then((res) => {
          setReportsFileName(res.data.postTrainingReport);
        })
      }
      else{
        toast.update(id, { render: "Error while uploading reports", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
      }
    })
    .catch((err) => {
      toast.update(id, { render: "Error while uploading reports", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
    })
  }
  else{
    toast.update(id, { render: "Please select an excel file", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
  }
  }
  else{
    toast.update(id, { render: "Please select a file", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
  }
}
function handleCertificateSubmit(file){
  const id = toast.loading("Please wait...",{})
  let certificateData = new FormData();
  certificateData.append("certitificateFile",file);
  certificateData.append("reqSqnNumber",seqNumber);
  if(file){
    if(file.type === "application/pdf"){
axios({
      method:'Post',
      url:`${window.baseUrl}postTraining/storeCertificate`,
      data:certificateData,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`,
        'Content-Type':'multipart/form-data'
      }
    })
    .then((res) => {
      if(res.status === 200){
        const config ={
          headers : {
            'Authorization': `Bearer ${localStorage.getItem("token")}`,
            'Content-Type':'multipart/form-data'
          }
        }
        toast.update(id, { render: "Certificate Uploaded Successfully", type: "success", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
        axios({
          method:'Post',
          url:`${window.baseUrl}postTraining/trainingDetails?reqSqnNumber=${seqNumber}`,
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`,
            'Content-Type':'multipart/form-data'
          }
        })
        .then((res) => {
          setCertificatesFileName(res.data.certificate);
        })
      }
      else{
        toast.update(id, { render: "Error while uploading certificate", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
      }
    })
    .catch((err) => {
      toast.update(id, { render: "Error while uploading certificate", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
    })
  }
  else{
    toast.update(id, { render: "Please select PDF file", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
  }
  }
  else{
    toast.update(id, { render: "Please select a file", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
  }
}
  return (
    <div className="scroll">
        <Modal    size="md"
      aria-labelledby="contained-modal-title-vcenter"
      centered show={show} onHide={handleClose} animation={true}>
    <Modal.Header closeButton>
      <Modal.Title style={{color:"#2d62ed"}}>{popup_heading==="invoice"?"Invoice Update":popup_heading==="po"?"Requirement Closure":"Delivery Expenses"}</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <div className="container">
        <div className="row">
         {popup_content.map(det => (
<div className="row m-1 ">
  <p className=" col-md-6 mt-1 d-flex justify-content-start">
 {popup_heading==="invoice"?det.name:popup_heading==="po"?det.name:det.deliveryExpenseHead}
 </p>
 <p className="col-md-6 mt-1 d-flex justify-content-end">{popup_heading==="invoice"?det.value:popup_heading==="po"?det.value:det.inrCost}</p>
 </div>
 ))}
      </div>
      </div>
    </Modal.Body>
    <Modal.Footer>
      <Button variant="primary" onClick={handleClose}>
        Close
      </Button>
    </Modal.Footer>
  </Modal>
  <Modal    size="md"
      aria-labelledby="contained-modal-title-vcenter"
      centered show={payshow} onHide={handlepayclose} animation={true}>
    <Modal.Header closeButton>
      <Modal.Title style={{color:"#2d62ed"}}>ADD PAYMENT</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <div className="container">
        <div className="row">
        <div className="row  p-1">
                  <p>payment Choice</p>
                    <div className="col-md-4 shadow-sm bg-body rounded-4">
                       <div class="btn-group btn-group-toggle " data-toggle="buttons"   onChange={e=>{setpayment_type(e.target.value);console.log(payment_type)}}>
                       <label class="btn btn-light  fs1">
                         <input type="radio" name="options"  checked={payment_type==='false'?true:false} value={false}/>Partial
                       </label>
                       <label class="btn btn-light  fs1">
                         <input type="radio" name="options" checked={payment_type==='true'?true : false} value={true}/> Full
                       </label>
                       </div>
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col">
                        <div className="input-group">
                            <span className="col col-md-4  input-group-text">Transaction<br/> Number</span>
                            <input className="col-md-4 form-control" value={payment_numbers} required onChange={(e)=>setpayment_numbers(e.target.value)}></input>
                        </div>
                    </div>            
                </div>
                <div className="row mt-2">
                    <div className="col">
                        <div className="input-group">
                            <span className="col col-md-4 col-sm-1 input-group-text">Amount </span>
                            <input className="col-md-4 form-control"  type={"number"} value={payment_amt} style={{textAlign : "right"}} required onChange={(e)=>setpayment_amt(e.target.value)}></input>
                        </div>
                    </div>
                </div>               
                <div className="row mt-3">
                    <div className="col">
                    {checkDeliveryExpense === "Update"&&updatepay ?
                  <div className='row heightaln'>             
                      <div className='col-12 col-md-5 '>
                      <DownloadIcon className='profileicon' onClick={ e => PaymentfileDownload(paymentfileName)}/>  
                      { (user_authority.includes(5) || user_authority.includes(3)) && (salesSpocId === localStorage.getItem("user_id")) && window.Id != null ?<DeleteOutlineIcon className='profileicon' onClick={e => PaymentfileDelete(paymentfileName,"PaymentForm")}/>:null}
                      <label>
                        <input style={{ display: "none" }} type={"file"} onChange={e=> {uploadpaymentFile(e)}} ></input>
                        <FaRegPlusSquare className='addfile'/> 
                      </label>
                    </div> 
                    <div>
                      <input className='inptTxtWdth' type={"text"} value={paymentfileName}  readOnly></input>
                    </div> 
                  </div>
                  :
                  <div>                
                  <input class="form-control fs2 " type="file" aria-label="Default select example" required onChange={(e)=> {uploadpaymentFile(e)}} multiple></input>
                  </div>
              }
                    </div>
                    <div className="col">
                        <div className="input-group">
                            <span className="col col-md-4 col-sm-1 input-group-text">Date</span>
                            <input className="col-md-4 form-control" type={"date"}  max={new Date().toISOString().split("T")[0]} value= {tentativepayment} onChange = {e => {settentativepayment(e.target.value)}}></input>
                        </div>
                    </div>
                </div>
                {/* <div className="row mt-3">
                    <div className="col">
                      <textarea class="form-control" id="exampleFormControlTextarea1" placeholder="Remarks...." rows="2" value={paymentRemarks} onChange={e=>{setPaymentRemarks(e.target.value)}}></textarea>
                    </div>
                </div> */}              
        </div>
      </div>
    </Modal.Body>
    <Modal.Footer>
      <Button variant="primary" onClick={handlepayclose}>
        Close
      </Button>
                    {(user_authority.includes(8) || user_authority.includes(9) && checkPayment) ? 

                       <button type="button" class="btn btn-primary" onClick={ e => {updatepay?handlePaymentupdate(e):handlePaymentSubmit(e)}}>{updatepay?'Update':'Submit'}</button>:null}                
    </Modal.Footer>
  </Modal>
        <SageMenu/>
    <Box>
     <div className="toptab">
        <Tabs className="toptabs"  value={value} onChange={handleChange} variant="scrollable"
  scrollButtons="auto" >
    {window.Id != null?<Tab className="Summarytab" label="Summary" {...a11yProps(0)} />:null}
          <Tab className="requirementtab" label="Prospect" {...a11yProps(window.Id != null?1:0)} />
          {user_authority.includes(5) ? <Tab className="preconfirmationtab"  disabled label="Qualified Lead" {...a11yProps(window.Id != null?2:1)} /> : <Tab className="preconfirmationtab"  label="Qualified Lead" {...a11yProps(window.Id != null?2:1)} /> }
          <Tab className="proposaltab" label="Proposal" {...a11yProps(window.Id != null?  3 :2)} />
          <Tab className="preclosure" label="Pre-Closure" {...a11yProps(window.Id !=null?4:3)} />
          <Tab className="invoicetab " label="Closure" {...a11yProps(window.Id != null? 5:4)} />
          {lead_generation==="Closure" &&(user_authority.includes(4) || user_authority.includes(6)) ?<Tab className="postTrainingTab " label="Training Closure" {...a11yProps(window.Id != null?6:5)} /> :null}
          {lead_generation==="Training Confirm" && user_authority.includes(10) ?<Tab className="postinvoice " label="Vendor Settlements" {...a11yProps(window.Id != null?7:6)} /> :null}
          
         
        </Tabs>
      </div>
      {window.Id != null?<TabPanel value={value} index={0}>

    <div  style={{marginTop:20+'px'}}>
            <div className="container-fluid mt-5" /*ref={pdfRef}*/ style={{fontSize:14+'px',borderRadius:15+'px',overflow:'scroll',height:90+'vh'}}>
              <div className="row">
                <div className="col col-md-1"></div>
              <div className="col col-md-6">  
              <div className="row  " >
                <div className="col col-md p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(0, 0, 0, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}} >
    <div className="col    bg-body  rounded-3 p-0  m-1"  style={{height:100+'%'}}>
    
        <div className="d-flex p-2 border-bottom ">
          <p  className=" col col-sm-10" style={{fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>Training</p>
         <TrainingIcon className="col col-sm-2" style={{width:30+'px',height:30+'px'}}/>
         </div>
       
      <div className="row m-1 ">

<p className=" col-md-6 mt-1 d-flex justify-content-start" >Customer Name</p>
<p className="col-md-6 mt-1 font-weight-bold" style={{fontWeight:'bold'}} >{customerName}</p>
<p className=" col-md-6 mt-1 d-flex justify-content-start" >Company</p>
<p className="col-md-6 mt-1" style={{fontWeight:'bold'}} >{company}</p>
</div>
    </div>
    </div>
    </div>
    <div className="row mt-1">
    <div className="col col-md p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}}>
    <div className="col    bg-body  rounded-3 p-0  m-1"  style={{height:100+'%'}}>
    
        <div className="d-flex p-2  ">
          <p  className=" col col-sm-12 border-bottom" style={{fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>Course code</p>
         </div>
         <div className="d-flex p-2  ">

         <p  className=" col col-sm-12" style={{fontWeight:"bolder",fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>{course_code}</p>
         </div>
    </div>
    </div>
    <div className="col col-md p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}}>
    <div className="col    bg-body  rounded-3 p-0  m-1"  style={{height:100+'%'}}>
    
        <div className="d-flex p-2  ">
          <p  className=" col col-sm-12 border-bottom" style={{fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>Course Name</p>
         </div>
         <div className="d-flex p-2  ">

         <p  className=" col col-sm-12" style={{fontWeight:"bolder",fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>{course_name}</p>
         </div>
    </div>
    </div>
    </div>
     <div className="row mt-1">
                <div className="col col-md p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}}>
    <div className="col    bg-body  rounded-3 p-0  m-1"  style={{height:100+'%'}}>
    
        <div className="d-flex p-2  ">
          <p  className=" col col-sm-10" style={{fontWeight:"bolder",fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>{stringmonth}</p>
         <MonthIcon className="col col-sm-2" style={{width:25+'px',height:25+'px'}}/>
         </div>
         <div className="d-flex p-2  ">

         <p  className=" col col-sm-10" style={{fontWeight:"bolder",fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>{reqLocation}</p>
         <LocationIcon className="col col-sm-2" style={{width:25+'px',height:25+'px'  }}/>
         </div>
    </div>
    </div>
    <div className="col col-md p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}}>
    <div className="col    bg-body  rounded-3 p-0  m-1"  style={{height:100+'%'}}>
    
        <div className="d-flex p-2  ">
          <p  className=" col col-sm-10" style={{fontWeight:"bolder",fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>{total_participant}</p>
         <ParticipantIcon className="col col-sm-2" style={{width:35+'px',height:35+'px'}}/>
         </div>
         <div className="d-flex p-2  ">
          <p  className=" col col-sm-10" style={{fontWeight:"bolder",fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>{technology}</p>
         <TechnologyIcon className="col col-sm-2" style={{width:25+'px',height:25+'px'}}/>
         </div>
    </div>
    </div>
    <div className="col col-md p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}}>
    <div className="col    bg-body  rounded-3 p-0  m-1"  style={{height:100+'%'}}>
    
        <div className="d-flex p-2  ">
          <p  className=" col col-sm-10" style={{fontWeight:"bolder",fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>{mode_of_delivery}</p>
         <ModeOfDeliveryIcon className="col col-sm-2" style={{width:35+'px',height:35+'px'}}/>
         </div>
         <div className="d-flex p-2  ">
          <p  className=" col col-sm-10" style={{fontWeight:"bolder",fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>{contact_person_name}</p>
         <ContactPersonIcon className="col col-sm-2" style={{width:35+'px',height:25+'px'}}/>
         </div>
    </div>
    </div>
    </div>
     <div className="row mt-1">
                <div className="col col-md p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}}>
    <div className="col    bg-body  rounded-3 p-0  m-1"  style={{height:100+'%'}}>
    
        <div className="d-flex p-2 border-bottom ">
          <p  className=" col col-sm-10" style={{fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>Trainer</p>
         <TrainerIcon className="col col-sm-2" style={{width:25+'px',height:25+'px'}}/>
         </div>
       
      <div className="row m-1 ">
<div className=" col-md-12 mt-3  " style={{fontWeight:'bold',fontSize: 1+'rem',alignSelf:'center'}}>{trainerName?trainerName:'None'}</div>
</div>
    </div>
    </div>
    </div>
     <div className="row mt-1">
                <div className="col col-md p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}}>
    <div className="col    bg-body  rounded-3 p-0  m-1"  style={{height:100+'%'}}>
    
        <div className="d-flex p-2 border-bottom ">
          <p  className=" col col-sm-10" style={{fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>SPOC</p>
         <SpocIcon1 className="col col-sm-2" style={{width:25+'px',height:25+'px'}}/>
         </div>
       
      <div className="row m-1 ">
      <p className=" col-md-6 mt-1" style={{fontWeight:'bold',justifyContent:'center'}} ><SalesSpocIcon style={{width:25+'px',height:25+'px'}}/>{user}</p>
      <p className="col-md-6 mt-1 " style={{fontWeight:'bold'}} ><DeliverySpocIcon style={{width:25+'px',height:25+'px'}}/>{delivery_spoc}</p>
     </div>
    </div>
    </div>
    </div>
    </div>
              <div className="col col-md-4">
                <div className="row">
 <div className="col  col-md p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}}>
    <div className="col   bg-body  rounded-3 p-0 m-1 "  >
    
    <div className="d-flex p-2 border-bottom ">
          <p  className=" col col-sm-10" style={{fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>Requirement Number</p>
         <ReqnoIcon className="col col-sm-2" style={{width:25+'px',height:25+'px'}}/>
         </div>
        <div className="row m-1  ">
        <p className=" col-md-6 mt-1 d-flex  mt-2" style={{fontWeight:'bold',fontSize:1.2+'rem'}}>{seqNumber}</p>
        </div>
            </div>
   
 
    </div>
  
    </div>
    <div className="row mt">
      <div className="col  col-md p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}} >
    <div className="col   bg-body  rounded-3 p-0 m-1 "  >
    
    <div className="d-flex p-2 border-bottom ">
          <p  className=" col col-sm-10" style={{fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>Delivery Expenses         <InfoIcon  style={{marginLeft:20+'px',width:20+'px'}} onClick={(e)=>{openpopup('deliverexp')}}/>
</p>

         <DeliveryExpensesIcon className="col col-sm-2" style={{width:25+'px',height:25+'px'}}/>
         </div>
        <div className="row m-1 ">
        <p className=" col-md-6 mt-1 d-flex  mt-2" style={{fontWeight:'bold',fontSize:1.2+'rem'}}>₹&nbsp;&nbsp;{reqTotalExpense}</p>
        </div>
            </div>
   
 
    </div>
    </div>
    <div className="row mt">
       <div className="col  col-md-6 p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}}>
    <div className="col   bg-body  rounded-3 p-0 m-1 "  >
    
    <div className="d-flex p-2 border-bottom ">
          <p  className=" col col-sm-10" style={{fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>PO Value  <InfoIcon  style={{marginLeft:20+'px',width:20+'px'}} onClick={(e)=>{openpopup('po')}}/></p>
         <PoIcon className="col col-sm-2" style={{width:25+'px',height:25+'px'}}/>
         </div>
        <div className="row m-1  ">
        <p className=" col-md-6 mt-1 d-flex  mt-2" style={{fontWeight:'bold',fontSize:1.2+'rem'}}>₹&nbsp;&nbsp;{po_values?po_values.toLocaleString("en-IN"):0}</p>
        </div>
            </div>
   
 
    </div>
    <div className="col  col-md-6 p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}}>
    <div className="col   bg-body  rounded-3 p-0 m-1 "  >
    
    <div className="d-flex p-2 border-bottom ">
          <p  className=" col col-sm-10" style={{fontSize: 1+'rem',margin:0,textAlign:'start'}}>Invoice Value  <InfoIcon  style={{marginLeft:10+'px',width:20+'px'}} onClick={(e)=>{openpopup('invoice')}}/></p>
         <PoIcon className="col col-sm-2" style={{width:25+'px',height:25+'px'}}/>
         </div>
        <div className="row m-1  ">
        <p className=" col-md-6 mt-1 d-flex  mt-2" style={{fontWeight:'bold',fontSize:1.2+'rem'}}>₹&nbsp;&nbsp;{invoiceValue?invoiceValue.toLocaleString("en-IN"):0}</p>
        </div>
            </div>
   
 
    </div>
              </div>
              <div className="row mt-">
              <div className="col  col-md p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}}>
    <div className="col   bg-body  rounded-3 p-0 m-1 "  >
    
    <div className="d-flex p-2 border-bottom ">
          <p  className=" col col-sm-6" style={{fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>Payment Details 
          </p>
          <p className="col col-sm-6 " style={{backgroundColor:"#2d62ed",color:'white',fontWeight:'bold',borderRadius:30,margin:0,fontSize:22+'px'}}>
            <div className="row">
            <p className="col col-md-4" style={{textAlign:'center',margin:0}}>₹</p>
            <p className="col col-md-8" style={{textAlign:'center',margin:0}}>{totalpayamt?totalpayamt.toLocaleString("en-IN"):0}</p>
            </div>
            </p>
         {/* <PaymentIcon className="col col-sm-2" style={{width:35+'px',height:35+'px'}}/> */}
         
         </div>
         <div className="row" >
          <div className="Card">
<div className="card-head">
<div className="row m-1 border-bottom " style={{fontWeight:'bold'}}>
        <p className=" col-md-4 mt-1 d-flex  mt-2" style={{justifyContent:'center'}}>Reference No</p>
        <p className=" col-md-4 mt-1 d-flex  mt-2" style={{justifyContent:'center'}}>Date</p>
        <p className=" col-md-4 mt-1 d-flex  mt-2" style={{justifyContent:'center'}}>Amount</p>

        </div>
</div>
{/* <Scrollbar style={{height:50+'px'}}> */}
<div className="card-body"  style={{height:175+'px'}}>
<div className="row " style={{overflowY:'auto',height:100+"%",position:'relative'}}>

{payrowData.map(lead=>(
<div className="row m-1 border-bottom " >  
 <p className=" col-md-4 mt-1 d-flex  mt-2" style={{justifyContent:'center'}}>{lead.refNumber}</p>
 <p className=" col-md-4 mt-1 d-flex  mt-2" style={{justifyContent:'center'}}>{lead.date}</p>
 <p className=" col-md-4 mt-1 d-flex  mt-2" style={{justifyContent:'center'}}>₹{lead.amount.toLocaleString("en-IN")}</p>
        </div>
          ))}
        </div>  
</div>
{/* </Scrollbar> */}

          </div>
       
       
        </div>
            </div>
   
 
    </div>
    </div>
    </div>
    </div>
    <div className="row mt-1">
                <div className="col col-md p-0" style={{WebkitFilter:' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))',filter:'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))'}} >
    <div className="col  border  bg-body  rounded-3 p-0  m-1"  style={{height:100+'%'}}>
    
        <div className="d-flex p-2 border-bottom ">
          <p  className=" col col-sm-11" style={{fontSize: 1+'rem',margin:0,textAlign:'start',paddingLeft:8+'px'}}>Files</p>
         <FileIcon className="col col-sm-1" style={{width:25+'px',height:25+'px'}}/>
         </div>
       
      <div className="row m-1 " >


      <div className="col col-md-3" style={{borderRight:1+'px solid black'}}>
<p style={{fontWeight:'bold'}}>Prospect</p>
<br/>
<div className="row d-flex" >
  <p className={prospectFileUploadName?"col col-md-10 p-0":"col col-md-12 p-0"}>{prospectFileUploadName?prospectFileUploadName: <img className="nofile" style={{height:35+'px',width:35+'px'}} src={nofile}></img>}</p>
  {prospectFileUploadName? <p className="col col-md-2"> <DownloadIcon1  style={{width:20+'px',height:20+'px',marginLeft:15+'px'}} onClick={e=>ProspectFileDownload(prospectFileUploadName)}/> 
</p>:null} 
  </div>
    </div>

    <div className="col col-md-3" style={{borderRight:1+'px solid black'}}>
<p style={{fontWeight:'bold'}}>Qualified Lead</p>
<br/>
<div className="row d-flex" >
  <p className={expFormName?"col col-md-10 p-0":"col col-md-12 p-0"}>{expFormName?expFormName: <img className="nofile" style={{height:35+'px',width:35+'px'}} src={nofile}></img>}</p>
  {expFormName? <p className="col col-md-2"> <DownloadIcon1  style={{width:20+'px',height:20+'px',marginLeft:15+'px'}} onClick={e=>summary_qlfiles_download(expFormName)}/> 
</p>:null} 
  </div>
    </div>

    <div className="col col-md-3" style={{borderRight:1+'px solid black'}}>
<p style={{fontWeight:'bold'}}>PO</p>
<br/>
<div className="row d-flex" >
  <p className={fileName?"col col-md-10 p-0":"col col-md-12 p-0"}>{fileName?fileName:<img className="nofile" style={{height:35+'px',width:35+'px'}} src={nofile}></img>}</p>
  {fileName? <p className="col col-md-2"> <DownloadIcon1  style={{width:20+'px',height:20+'px',marginLeft:15+'px'}} onClick={e=>summary_pofiles_download(fileName)}/>
</p>:null}
  </div>    </div>

    <div className="col col-md-3" style={{borderRight:1+'px solid black'}}>
<p style={{fontWeight:'bold'}}>Invoice</p>
<br/>
<div className="row d-flex" >
  <p className={invoiceFileUploadsName?"col col-md-10 p-0":"col col-md-12 p-0"} style={{textAlign:'center'}}>{invoiceFileUploadsName?invoiceFileUploadsName:<img className="nofile" style={{height:35+'px',width:35+'px'}} src={nofile}></img>}</p>
  {invoiceFileUploadsName?<p className="col col-md-2 p-0"><DownloadIcon1  style={{width:20+'px',height:20+'px',marginLeft:15+'px'}} onClick={e=>summary_ivfiles_download(invoiceFileUploadsName)}/>
</p>:null}
  </div>

    </div>
    <div className="col col-md-3" style={{height:100+'px',overflow:'scroll'}} >
<p style={{fontWeight:'bold'}}>Payment</p>
<br/>
<div className="row d-flex"  >
{payrowData.map(lead =>(
  <>
  <p className="col col-md-10 p-0" style={{textAlign:'center'}}>  {lead.paymentDoc!='empty'?lead.paymentDoc:<img className="nofile" style={{height:35+'px',width:35+'px'}} src={nofile}></img>}</p>
  <p className="col col-md-2 p-0">{lead.paymentDoc!='empty'?<DownloadIcon1  style={{width:20+'px',height:20+'px',marginLeft:25+'px'}} onClick={e=>summary_payfiles_download(lead.paymentDoc)}/>:null}</p>
  
  </>
))}


  </div>  

    </div>

</div>
    </div>
    </div>
  
  
    </div>
                </div>
                {/* <div className="row text-center mt-5">
<div className="col">
<button className="btn btn-primary" onClick={downloadPDF}>Download</button>
</div></div> */}
                </div>
    </TabPanel>:null}
      <TabPanel value={value} index={window.Id != null?1:0}>
      <div>
            <div className="container-fluid">
            <div className="row mt-5 shadow-lg p-2 rounded-4 ">
                <div className="col col-sm-6 col-md-2 mt-1">
                    <div className="card shadow-lg ">
                        <div className="card-body">
                            <div className><BsFileEarmarkBinaryFill style={{fontSize:20,color:"#2d62ed"}}/></div>
                            <h6 className="card-title">Requirement number</h6>
                            <h7>{seqNumber}</h7>                           
                        </div>
                    </div>
                </div>
                <div className="col col-sm-6 col-md-2 mt-1">
                    <div className="card shadow-lg">
                    <div className="card-body">
                            <div><BsPersonCircle style={{fontSize:20,color:"#2d62ed"}}/></div>
                            <h6>Sales Spoc</h6>                           
                            <h7>{user}</h7>
                        </div>
                    </div>
                </div>
                <div className="col col-sm-6 col-md-2 mt-1">
                    <div className="card shadow-lg">
                    <div className="card-body">
                        <div><BsPersonPlusFill style={{fontSize:20,color:"#2d62ed"}}/></div>
                            <h6>Delivery Spoc</h6>
                            <h7>{delivery_spoc}</h7>
                        </div>
                    </div>
                </div>
                <div className="col col-sm-6 col-md-2 mt-1">
                    <div className="card shadow-lg">
                    <div className="card-body">
                            <div><BiRupee style={{fontSize:20,color:"#2d62ed"}}/></div>
                            <h6>Estimated Cost</h6>
                            <h7>{reqTotalExpense}</h7>
                        </div>
                    </div>
                </div>
                <div className="col col-sm-6 col-md-2 mt-1">
                    <div className="card shadow-lg">
                    <div className="card-body">
                            <div><BsFileEarmarkDiffFill style={{fontSize:20,color:"#2d62ed"}}/></div>
                            <h6>PO Value</h6>
                            <h7>{requirementPoValue}</h7>
                        </div>
                    </div>
                </div>
                <div className="col col-sm-6 col-md-2 mt-1">
                    <div className="card shadow-lg">
                    <div className="card-body">
                            <div><BsCalendarEvent style={{fontSize:20,color:"#2d62ed"}}/></div>
                            <h6>PO Date</h6>
                            <h7>{requirementPoDate}</h7>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="container-fluid">
            <div className="row mt-3 shadow-lg p-2 rounded-4 ">
                <div className="row mt-1">
                    <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5 input-group-text">Lead Stage</span>
                            <input class="form-control"  aria-label="Default select example" value={lead_generation} readOnly = {true}>
                            </input>
                       </div>
                    </div>
                    <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                       <span className="col col-sm-2 col-md-5  input-group-text">Customer Name <span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span></span>
                       {(user_authority.includes(5) || user_authority.includes(3))  ?
 <select class="form-select"  aria-label="Default select example" value={customerName} onChange={(e) => {customerchange(e)}}>
                            <option value=''></option>
                              {customer.map(lead =>(
                              <option value={lead}> {lead}</option>
                              ))}
                            </select>: <input class="form-control"  aria-label="Default select example" value={customerName} readOnly={true}>
                            </input>}
                            </div>
                            </div>
                 {/* <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5 input-group-text">Contact Person</span>
                            <select class="form-select"  aria-label="Default select example" value={conPerName[0].contactPersonDetails[0].conPerName}  >
                            <option value=''></option>
                              {conPerName.map(lead =>(
                              <option value={lead.conPerName}> {lead.contactPersonDetails[0].conPerName}</option>
                              ))}
                            </select>
                       </div>
                    </div> */}
                  <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5 input-group-text">Contact Person <span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span></span>
                            {(user_authority.includes(5) || user_authority.includes(3))  ?
                            <select class="form-select"  aria-label="Default select example" value={contact_person_name}  onChange={(e) => {contactperson(e);setContact_person_name(e.target.value)}}  >
                            <option value=''></option>
                              {conPerName.map(lead=>(
                              <option value={lead.contactPersonDetails[0].conPerName} > {lead.contactPersonDetails[0].conPerName}</option>
                              ))}
                            </select>:<input class="form-control"  aria-label="Default select example" value={contact_person_name} readOnly={true}>
                            </input>}
                       </div>
                    </div>
                    <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5 input-group-text">Mobile <span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span></span>
                            <input class="form-control" type="number" aria-label="Default select example" value={conPerMob} readOnly={true}>
                            </input>
                       </div>
                    </div>
                </div>
                <div className="row mt-2">
                    <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className=" col col-sm-2 col-md-5  input-group-text">Mode Of delivery</span>
                            <select class="form-select"  aria-label="Default select example" value={mode_of_delivery} onChange={(e) => setMode_of_delivery(e.target.value)}>
                            <option value=''></option>
                {modl.map(lead =>(
                    <option value={lead.value}> {lead.value}</option>
                ))}
                            </select>
                       </div>
                    </div>
                    <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5  input-group-text">Company<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span></span>
                            <select class="form-select"  aria-label="Default select example" value={company} onChange={(e) => setCompany(e.target.value)}>
                            <option value=''></option>
                              {comp.map(lead =>(
                              <option value={lead.value}> {lead.value}</option>
                              ))}
                            </select>
                       </div>
                    </div>
                     <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5  input-group-text">Technology</span>
                            <select className="form-select" value={technology} onChange={(e) => technologyChange(e)}>
                <option value=''></option>
                {tech.map(lead =>(
                    <option value={lead.value}> {lead.value}</option>
                ))}
                </select>
                       </div>
                    </div>
                    <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5  input-group-text">Other Tech</span>
                            <input class="form-control"  aria-label="Default select example" readOnly={flag_check} value={altTech} onChange={(e) => setAltTech(e.target.value)}>
                            </input>
                       </div>
                    </div>
                    </div>                     
                    <div className="row mt-2">
                    <div className="col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                        <div className="col-md-5">
                            <span className="input-group-text">Month<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span></span>
                            </div>
                            <div className="col-md-7">
                            <DatePicker 
                           className="form-control"  aria-label="Default select example"
                           selected={reqMonth}
                           minDate={new Date(new Date().getFullYear(),new Date().getMonth())}
                           maxDate={addDays(new Date(), 365)}
                           onChange={(date) => setReqMonth(date)}
                           dateFormat="MM/yyyy"
                           showPreviousMonths = "false"
                           showMonthYearPicker
                           popperPlacement="top"
                          />
                </div>
                      </div>
                    </div>
                    <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5  input-group-text">Days</span>
                            <input class="form-control" type="number" aria-label="Default select example" style={{textAlign: "left"}} value={training_duration} onChange={(e) => setTraining_duration(e.target.value)}>
                            </input>
                       </div>
                    </div>
                    <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5  input-group-text">Course Code</span>
                            <input class="form-control"  aria-label="Default select example" value={course_code} onChange={(e) => setCourse_code(e.target.value)}>
                            </input>
                       </div>
                    </div>
                    <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5  input-group-text">Course Name</span>
                            <input class="form-control"  aria-label="Default select example" value={course_name} onChange={(e) => setCourse_name(e.target.value)}>
                            </input>
                       </div>
                    </div>
                  </div>              
                <div className="row mt-2">
                    <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5  input-group-text">Total Participants</span>
                            <input class="form-control"  aria-label="Default select example" type={"number"} style={{textAlign: "left"}}  value={total_participant} onChange={(e) => setTotal_participant(e.target.value)}>
                            </input>
                       </div>
                    </div>
                    <div className=" col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5  input-group-text">Location</span>
                            <input class="form-control"  aria-label="Default select example" value={reqLocation} onChange= {e => {setReqLocation(e.target.value)}}>
                            </input>
                       </div>
                    </div>                                    
                    <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5  input-group-text">Delivery Spoc</span>
                           
                            <select className="form-select" value={delivery_spoc} onChange={(e) => setDelivery_spoc(e.target.value)}>
                <option value=''></option>
                {del_spc.map(lead =>(
                  <option value={lead}> {lead}</option>
              ))}
                </select>
                       </div>
                    </div>
                    <div className=" col-sm-12  col-md-3 mt-1">
                      <div className=" input-group">
                            <span className="col col-sm-2 col-md-5  input-group-text">Sales spoc <br/> ReAssign</span>         
                            <select className="form-select" value={sales_spoc} onChange={(e) => setSales_spoc(e.target.value)}>
                              <option value=''></option>
                              {sale_spc.map(lead =>(
                              <option value={lead}> {lead}</option>
                              ))}
                            </select>
                      </div>
                    </div>
                  </div>                              
                <div className="row mt-2 ">
                  {/* <div class="col-6"> */}
                  {/* <div className=" col-sm-12 col-md-6 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-3  input-group-text">Remarks</span>
                            <textarea class=" form-control" rows="1" aria-label="Default select example" value={reqRemarks} onChange = {e => {setReqRemarks(e.target.value)}}></textarea>
                       </div>
                    </div> */}
                  <div className="col-sm-12 col-md-3 mt-1">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-5  input-group-text">Remarks</span>
                            <textarea class="form-control" style={{resize : "none"}}  aria-label="Default select example" value={reqRemarks} onChange={(e) => setReqRemarks(e.target.value)}>
                            </textarea>
                       </div>
                    {/* </div> */}
                  </div>
                  <div className="col-sm-12 col-md-3 mt-1"></div>
                  <div className="col-sm-12 col-md-3 mt-1">
                  <div class="col savendsubmit">
                {(user_authority.includes(5) || user_authority.includes(3)) && window.Id == null ? <button class="btn btn-primary btn-sm"    onClick={handleSubmit()}>SAVE</button> : null}
                {(user_authority.includes(5) || user_authority.includes(3)) && (lead_generation === "Opportunity" &&(salesSpocId === localStorage.getItem("user_id"))) && window.Id != null ?<button  class="btn btn-primary btn-sm"  onClick={updateHandleSubmit()}>Update</button>:null}
                </div>
                  </div>
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className="col">
                    {window.Id != null
                ?
                  <div className='row heightaln'> 
              
                      <div className='col-12 col-md-5 '>
                      <DownloadIcon className='profileicon' onClick={ e => ProspectFileDownload(prospectFileUploadName)} />  
                      {(user_authority.includes(5) || user_authority.includes(3)) && (salesSpocId === localStorage.getItem("user_id")) ? 
                      <DeleteOutlineIcon className='profileicon' onClick={e => prospectFileDelete(prospectFileUploadName)} />:null}
                      {(user_authority.includes(5) || user_authority.includes(3)) && (salesSpocId === localStorage.getItem("user_id")) ? 
                      <label>
                        <input style={{ display: "none" }} type={"file"} onChange={e=> {uploadProspectFile(e)}} ></input>
                        <FaRegPlusSquare className='addfile'/> 
                      </label> : null }
                    </div> 
                    <div>
                      <input className='inptTxtWdth' type={"text"} value={prospectFileUploadName}  readOnly></input>
                    </div> 
                  </div>
                  :
                  <div>                 
                  <input class="form-control fs2 " type="file" aria-label="Default select example" multiple onChange = {e => {uploadProspectFile(e)}}></input>
                  </div>
              }
                    </div>
                </div>

                {/* <div class="col savendsubmit">
                {(user_authority.includes(5) || user_authority.includes(3)) && window.Id == null ? <button class="btn btn-primary btn-sm"    onClick={handleSubmit()}>SAVE</button> : null}
                {(user_authority.includes(5) || user_authority.includes(3)) && (lead_generation === "Opportunity" &&(salesSpocId === localStorage.getItem("user_id"))) && window.Id != null ?<button  class="btn btn-primary btn-sm"  onClick={updateHandleSubmit()}>Update</button>:null}
                </div> */}
                </div>          
        </div>
        </div>
        </div>
      </TabPanel>
    

     {/* PreConfirmation Page */}
    {user_authority.includes(5) ? null :
    <TabPanel value={value} index={window.Id != null?2:1}>
      <div className="container-fluid">
           <div className="row mt-5 p-1 col-gap shadow  bg-body  rounded">
               <div className="col-md-3 mt-2 ">
                  <h5>Training Confirmation</h5>
                 <div className="row p-1 shadow border  bg-body  rounded-3">
                <div className=" input-group mt-1">
                            <span className="col-md-4 input-group-text">Trainer</span>

                            <select  class=" col-md-8 form-select" aria-label="Default select example" value={trainer_id} onChange={handChange}>
            <option></option>
            {trainerdata.map((data)=>(
              <option value={data.id+","+data.name}>{data.name}</option>
              ))}   
        </select>
                </div>                
                <div className=" input-group mt-1">
                            <span className="col-md-4 input-group-text">Company</span>
                            <input class=" col-md-8 form-control" aria-label="Default select example" readOnly value={trainerCompany}></input>
                </div>
                {/* <div className=" input-group">
                    <div className="col-md-12 mt-1">
                        <div className=" input-group ">
                            <span className="col-md-4  input-group-text">India-<FaRupeeSign/></span>
                            <input class="form-control"  aria-label="Default select example" style={{textAlign : "right"}} readOnly value={ trainerIndia}>
                            </input>
                        </div>
                    </div>
                    <div className="col-md mt-1">
                        <div className=" input-group">
                            <span className="col-md-4  input-group-text">Abroad-<FaRupeeSign/></span>
                            <input class="form-control"  aria-label="Default select example" style={{textAlign : "right"}} readOnly value={trainerAbroad}>
                            </input>
                        </div>
                    </div>
                </div> */}
                <div className="row mt-1">
                   <div className="input-group">
                     <span className=" input-group-text">Tech Call</span>
                     <Stack className="form-control" direction={"row"} spacing={1} alignItems={"center"}>
                      <Switch inputProps={{"aria-label" : "ant design"}} value={checktechcall} onChange={(e) => {{setChecktechcall(e.target.checked)}}}>
                      </Switch>
                      <input class="form-control" type="date" min={new Date().toISOString().split("T")[0]} value={techCallDate} style={{width : 100+"%"}} onChange={(e) => {{setTechCallDate(e.target.value)}}}/>
                     </Stack>
                   </div>      
                 </div>
                <div className=" input-group mt-1 ">
                            <span className="col-md-4 input-group-text">Available Dates</span>
                            <input class=" col-md-8 form-control" aria-label="Default select example" placeholder="DD-MM-YYYY,..." value={trainerAvalibalDates} onChange ={ e=> setTrainerAvalilableDates(e.target.value)}></input>
                </div>
              </div> 
              <div className="row p-1 mt-3 shadow border  bg-body  rounded-3">
                     <div className=" input-group">
                                <span className="col-md-4 input-group-text" >Course Code</span>
                                <input class="form-control" aria-label="Default select example" value={precourseCode} onChange={e => {setPrecourseCode(e.target.value)}}  ></input>
                     </div>
                     <div className=" input-group mt-1">
                                <span className="col-md-4 input-group-text">Course Name</span>
                                <input class="form-control" aria-label="Default select example" value={precourseName} required onChange={e => {setPrecourseName(e.target.value)}}></input>
                     </div>
                     <div className=" input-group mt-1">
                                <span className="col-md-4 input-group-text">Location</span>
                                <input class="form-control" aria-label="Default select example" value={prelocation} required onChange={e => {setPrelocation(e.target.value)}}></input>
                     </div>
                     <div className=" input-group mt-1">
                                <span className="col-md-4 input-group-text">Days</span>
                                <input class="form-control" aria-label="Default select example" type="number" style={{textAlign: "right"}} value={days}  onChange={e => {setDays(e.target.value)}}></input>
                                <span className="col-md-2 input-group-text">Pax</span>
                                <input class="form-control" aria-label="Default select example"  type="number" style={{textAlign: "right"}} value={preTotalParticipants} 
                                onChange={e => {setPreTotalParticipants(e.target.value)}}></input>
                     </div>
                     <div className=" input-group mt-1" >
                      <div className="row">
                        <div className="col-md-5">
                            <span className="input-group-text">Month</span>
                        </div>
                                <div className="col-md-6">
                                <DatePicker
                                    className="form-control" aria-label="Default select example"
                                    selected={pre_month}
                                    minDate={new Date(new Date().getFullYear(),new Date().getMonth())}
                                    maxDate={addDays(new Date(), 365)}
                                    onChange={(date) => setPre_month(date)}
                                    dateFormat="MM/yyyy"
                                    showPreviousMonths = "false"
                                    showMonthYearPicker
                                    popperPlacement="top"/>
                                </div>
                      </div>
                     </div>
                     <div className=" input-group mt-1">
                            <span className="col-md-4 input-group-text">Delivery Spoc <br/> ReAssign</span>
                            <select class=" col-md-8 form-select" aria-label="Default select example"   value={deliverySpoc} onChange={e => {setDeliverySpoc(e.target.value)}}>
            <option></option>
            {deliverySpocList.map((data)=>(
              <option value={data}>{data}</option>
              ))}  
        </select>
                     </div>
              </div> 
            </div>                    
            <div className="col-md-8 mt-2 shadow border  bg-body  rounded-3">
                <h6><span style={{float : "left",marginLeft : 20+"px"}}>Forex Last updated@: {forexLastUpdatedDate}</span>Expense Heads</h6>
                <div className="row">
                </div>
                <div className="row mt-1 col-gap">
                    <div className="col-md-7 p-1 shadow-lg  bg-body  rounded-3">
                        <div className=" input-group">
                            <span className="col-md input-group-text">Forex</span>
                            <span className="col-md input-group-text">USD -<FaDollarSign fa-lg/></span>
                            <span className="col-md input-group-text">SGD -<FaDollarSign fa-lg/></span>
                            <span className="col-md input-group-text">EUR -<FaEuroSign fa-lg/></span>
                        </div>
                        <div className="input-group mt-1">
                            <div className="row">
                               <div className="input-group">
                                <span className="col-md input-group-text">Today Rate</span>
                                <input className="col form-control" value={usd} style={{textAlign: "right"}} readOnly type={"number"}></input>
                                <input className="col form-control" value={sgd} style={{textAlign: "right"}} readOnly type={"number"}></input>
                                <input className="col form-control" value={eur} style={{textAlign: "right"}} readOnly type={"number"}></input>
                               </div> 
                               <div className="input-group">
                                <span className="col-md input-group-text">Buffer</span>
                                <input className="col form-control" value={bufferUsd.toLocaleString()} style={{textAlign: "right"}} id="bufferUSD" type={"number"} onChange={(e)=> {setBufferUsd(e.target.value)}}></input>
                                <input className="col form-control" value={bufferSgd.toLocaleString()} style={{textAlign: "right"}} id="bufferSGD" type={"number"} onChange={(e)=> {setBufferSgd(e.target.value)}}></input>
                                <input className="col form-control" value={bufferEur.toLocaleString()} style={{textAlign: "right"}} id="bufferEUR" type={"number"} onChange={(e)=> {setBufferEur(e.target.value)}}></input>
                               </div> 
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 shadow border  bg-body  rounded-3 ">
                     <div className=" input-group mt-2">
                            <span className="col-md-5 input-group-text">Total Expense</span>
                            <input class=" col-md-7 form-control" aria-label="Default select example" style={{textAlign : "right"}} readOnly={true} id="totalExpense" value={totalSum}></input>
                     </div>
                     <div className=" input-group mt-2">
                           
                     {checkDeliveryExpense === "Update"
                ?
                  <div className='row heightaln'>
              
                      <div className='col-12 col-md-5 '>
                    <DownloadIcon className='profileicon' onClick={ e => fileDownload(expFormName)}/>
                    {(user_authority.includes(4) || user_authority.includes(6)) && (localStorage.getItem("user_id") === loggedInDeliverySpocId)  ?<DeleteOutlineIcon className='profileicon' onClick={e => fileDelete(expFormName,"expForm")}/>:null}
                    {(user_authority.includes(4) || user_authority.includes(6)) && (localStorage.getItem("user_id") === loggedInDeliverySpocId)  ?<label>
                        <input style={{ display: "none" }} type={"file"} onChange={e=> {setexpForm(e.target.files[0]);setexpFormName(e.target.files[0].name)}} ></input>
                        <FaRegPlusSquare className='addfile'/> 
                      </label> : null
            }
                    </div> 
                    <div>
                      <input className='inptTxtWdth' type={"text"} value={expFormName}  readOnly></input>
                    </div> 
                  </div>
                  :
                  <div>                
                    <input type="file"  name="reg_form" id="file-upload-reg"   onChange={e => {setexpForm(e.target.files[0]);setexpFormName(e.target.files[0].name)}}></input>
                  </div>
              }                       
                </div>
                    </div>
                </div>
                <div className="row-lg mt-2  shadow bg-body rounded">
                    <div className="row">
                    <div className="col-md-2"><span className="col-md">Travel</span></div>
                    <div class="col  form-check form-switch">
                            <input class="form-check-input" type="checkbox" name="Travel" checked={checkTravel} onChange={(e) => {{setCheckTravel(e.target.checked)};acTableRows(e);}}/>
                            </div>
                    
                    <div className="col-md-3"><span className="col-md">Accomodation</span></div>
                    <div class="col  form-check form-switch">
                            <input class="form-check-input" type="checkbox" name="Accommodation" checked={checkAccom} onChange={(e) => {{setCheckAccom(e.target.checked)};acTableRows(e);}}/>
                            </div>
                    <div className="col-md-3"><span className="col-md">Per-Diem</span></div>
                    <div class="col  form-check form-switch">
                            <input class="form-check-input" type="checkbox" name="Perdiem" checked={checkPerDiem} onChange={(e) => {{setCheckPerDiem(e.target.checked)};acTableRows(e);}}/>
                            </div>
                            </div>
                            <div className="row">
                            <div className="col-md-2"><span className="col-md">visa</span></div>
                    <div class="col  form-check form-switch">
                            <input class="form-check-input" type="checkbox" name="visa" checked={checkVisa} onChange={(e) => {{setCheckVisa(e.target.checked)};acTableRows(e);}} />
                            </div>
                    <div className="col-md-3"><span className="col-md">Local Charges</span></div>
                    <div class="col  form-check form-switch">
                            <input class="form-check-input" type="checkbox" name="Local Conve" checked={checkLocalCharges} onChange={(e) => {{setChecklocalCharges(e.target.checked)};acTableRows(e);}}/>
                            </div>
                    
                    <div className="col-md-3"><span className="col-md">Venue</span></div> 
                    <div class="col  form-check form-switch">
                            <input class="form-check-input" type="checkbox" name="Venue" checked={checkVenue} onChange={(e) => {{setCheckVenue(e.target.checked)};acTableRows(e);}}/>
                            </div>
                </div></div>
                <div className="row-lg p-2 mt-2 shadow  bg-body  rounded-3">
                     <div className="row mt-2">
                      {/* <PreComTable/> */}
                      <div>
        {(user_authority.includes(4) || user_authority.includes(6)) && checkInvoiceSubmit ?<div className="row">
          <div className="col-md-4 ms-auto">
             Add New Expense &nbsp;
               <AddToPhotosIcon onClick={(e) =>{addTableRows()}}/>
               </div>
         </div> : null }
    <div  className="ag-theme-alpine" style={{ height: 250}}>     
      <AgGridReact 
        ref={gridRef}
        rowData={rowsData}
        editType={'fullRow'}
        columnDefs={columnDefs}
        singleClickEdit={true}
        defaultColDef={defaultColDef}
        rowSelection = {'multiple'}
        alwaysShowHorizontalScroll = {true}
        rowHeight = {rowHeight}
    />
    </div>
    </div>
                      </div>
                </div>
                <div className="row mt-1 p-1 col-gap">
                
                <div className="col-md">
                    <div className="row">
                     <div className="col input-group mt-1">
                            <span className="col-md-4 input-group-text">Remarks</span>
                            <textarea class="form-control" id="exampleFormControlTextarea1" style={{resize : "none"}} value={preConRemarks} onChange = {e => {setPreConRemarks(e.target.value)}} rows="2"></textarea>
                     </div>
                     <div className="col-md-2 mt-3">
                     {(user_authority.includes(4) || user_authority.includes(6)) &&(checkInvoiceSubmit && checkProspectSubmit && (localStorage.getItem("user_id") === loggedInDeliverySpocId))  ?<button class="btn btn-primary btn-sm" onClick={(e)=>{submitPreConfirmation()}}>SAVE</button> : null }
                     </div></div>
            </div></div>
            </div>          
           </div>  
        </div>      
      </TabPanel> }
      <TabPanel value={value} index={window.Id != null?3 :2}>       
       <div className="container-fluid">
            <div className="row p-2 mt-5  col-gap shadow-lg  bg-body rounded">
                <div className="col-md-6  shadow-s border p-3 mt-1 bg-body rounded">
                   <div className="row">
                     <div className="col">
                        <div className="row">
                            <div className="col-md-4 mt-1">
                              <div className="input-group">
                               <span className="col col-md-4 col-sm-1 input-group-text">Days</span>
                               <input className="col-md-4 form-control" style={{textAlign : "right",background: "#f1f1f1"}} readOnly value={propTotalDays}></input>
                              </div>
                            </div>
                            <div className=" col-md-4 mt-1">
                              <div className="input-group">
                               <span className="col col-sm-1 col-md-4 input-group-text">Pax</span>
                               <input className="col-md-4 form-control" style={{textAlign : "right",background: "#f1f1f1"}} readOnly value={propTotalParticipants}></input>
                              </div>
                            </div>
                            <div className="col-md-4 mt-1">
                              <div className="input-group">
                               <span className="col col-sm-2 col-md-5 input-group-text">Quote/Day</span>
                               <input className="col-md-4 form-control" type={"number"} value={costPerDay} readOnly={hide} style={{textAlign : "right"}} onChange = {e => {setCost(e)}}></input>
                              </div>
                            </div>
                            <div className="col-md-4 mt-3">
                            <div className="input-group ">
                               <h6>ReMarketer : {remarketPercent}%</h6>
                               <input className="col-md-4 form-range" type="range" min={0} max={15} step={1} value={remarketPercent} readOnly={hide} onChange = {e => {setremarket(e)}}></input>
                              </div>
                            </div>
                            <div className="col-md-4 mt-3">
                            <div className="input-group ">
                               <h6>Contingency : {contingencyPercent}%</h6>
                               <input className="col-md-4 form-range" type="range" min={5} max={15} step={1} value={contingencyPercent} readOnly={hide} onChange = {e => {setContin(e)}}></input>
                              </div>
                            </div>
                        </div>
                     </div>
                   </div>
                </div>
                <div className="col-md-5  shadow-s border p-3 mt-1 bg-body rounded">
                <div className="row">
                     <div className="col-md-6">
                        <div className="row">
                            <div className="col-md-12 mt-1">
                              <div className="input-group">
                               <span className="col col-sm-1 col-md-6 input-group-text">Delivery Expenses</span>
                               <input className="col-md-4 form-control" style={{textAlign : "right",background: "#f1f1f1"}} value={reqTotalExpense} readOnly></input>
                              </div>
                            </div>
                            <div className="col-md-12 mt-3">
                              <div className="input-group">
                               <span className="col col-sm-1 col-md-6 input-group-text">ReMarketer</span>
                               <input className="col-md-4 form-control" style={{textAlign : "right",background: "#f1f1f1"}} readOnly value={remarketer.toLocaleString("en-IN")}></input>
                              </div>
                            </div>
                            <div className="col-md-12 mt-3">
                              <div className="input-group">
                               <span className="col col-sm-1 col-md-6 input-group-text">Contingency</span>
                               <input className="col-md-4 form-control" style={{textAlign : "right",background: "#f1f1f1"}} readOnly value={contingency.toLocaleString("en-IN")}></input>
                              </div>
                            </div>
                            <div className="col-md-12 mt-3 ms-auto">
                              <div className="input-group">
                               <span className="col col-sm-1 col-md-6 font-weight-bold input-group-text">Total Expenses</span>
                               <input className="col-md-4 form-control font-weight-bold" style={{textAlign : "right",background: "#f1f1f1"}} readOnly value={salesExpenses.toLocaleString("en-IN")} /*value={(Number(reqTotalExpense.replace(/,/g, '')) + contingency).toLocaleString("en-IN")}*/ ></input>
                              </div>
                            </div>
                        </div>
                     </div>
                     <div className="col-md-6">
                     <div className="row">
                            <div className="col-md-12 mt-1">
                              <div className="input-group">
                               <span className="col col-sm-1 col-md-6 input-group-text">Total Quote Value</span>
                               <input className="col-md-4 form-control" readOnly style={{textAlign : "right",background: "#f1f1f1"}} value={totalOrderValue.toLocaleString("en-IN")}></input>
                              </div>
                            </div> 
                      </div>
                      <div className="row">
                            <div className="col-md-12 mt-1"> 
                            {checkCostPerDay?<div>Please save the form before proceeding to next step.</div>:null}
                            </div>
                            </div>
                     </div>
                </div> 
                </div>
                <div className="col-md-6 ags ag-theme-alpine shadow-s border  p-3 mt-1  bg-body rounded ">
                <div  className="ag-theme-alpine" style={{ height: 250}}>
      <AgGridReact ref={gridRef} rowData={propRowsData} editType={'fullRow'} columnDefs={propColumnDefs} singleClickEdit={true} defaultColDef={defaultColDef} />
    </div>
               </div>
               <div className="col-md-5  shadow-s border  mt-1  bg-body rounded ">
                 <div className="row">
                    <div className="col-md-6">
                        <div className="row"> 
                            <div className="input-group mt-4">
                               <span className="col col-sm-1 col-md-5 input-group-text">Gross Profit</span>
                               <input className="col-md-6 form-control" style={{textAlign : "right",background: "#f1f1f1"}} readOnly value={isNaN(revenue)?0:revenue.toLocaleString("en-IN")}></input>
                            </div>
                            <div className="input-group mt-2">
                               <span className="col col-sm-1 col-md-5 input-group-text">Profit %</span>
                               <input className="col-md-6 form-control" style={{textAlign : "right",background : grossProfitPercent < 15 ? "red" : grossProfitPercent >= 15 && grossProfitPercent <= 30 ? "yellow" : "lightGreen" }} value={grossProfitPercent < -1000 ? -1000  : grossProfitPercent.toFixed(2) }></input>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                    <GaugeChart   
                      nrOfLevels={15}
                      colors={["red","yellow","lightGreen"]}
                      textColor={"black"} 
                      arcWidth={0.3}
                      percent={grossProfitPercent>0 ?  grossProfitPercent/100 : 0}
                    />
                    </div>
                    <div className="col-md">
                        <div className="row">
                            <div className="input-group mt-2">
                               <span className="col col-sm-1 col-md-4 input-group-text">Remarks</span>
                               <textarea className="col-md-8 form-control" style={{resize : "none"}} rows="1" value={propRemarks} readOnly={read} onChange = {e => {setPropRemarks(e.target.value)}}></textarea>
                            </div>
                        </div>
                        {user_authority.includes(5) && grossProfitPercent<15 ?<div>
                           <span style={{color : "red",fontSize : "small"}}> *Gross Profit &lt; 15%, request will be submitted for Manager's Approval.</span>
                           </div> : null}
                        {(user_authority.includes(3) && salesSpocId !== localStorage.getItem("user_id")) ?  <div className="row">
                            <div className="input-group mt-2">
                               <span className="col col-sm-1 col-md-4 input-group-text">Manager Remarks</span>
                               <textarea className="col-md-6 form-control" style={{resize : "none"}} rows="1" value={propManagerRemarks} onChange = {e => {setPropManagerRemarks(e.target.value)}}></textarea>
                            </div>
                        </div> : null }
                        {(user_authority.includes(5) && (propManagerRemarks!==null && propManagerRemarks.trim() !== "") ) ?  <div className="row">
                            <div className="input-group mt-2">
                               <span className="col col-sm-1 col-md-4 input-group-text">Manager Remarks</span>
                               <textarea className="col-md-6 form-control" style={{resize : "none"}} rows="1" value={propManagerRemarks} onChange = {e => {setPropManagerRemarks(e.target.value)}}></textarea>
                            </div>
                        </div> : null }
                    </div>
                </div>
                <div className="row">
                 {(user_authority.includes(5) || user_authority.includes(3)) && (checkInvoiceSubmit && checkQualifiedSubmit  && (salesSpocId === localStorage.getItem("user_id"))) ?
                    
                    
                    <div className="col-md-8 mt-2">   
                    <div className="row">
                    {/* <div className="col-md-3">
                     <Stack>
                      <Switch value={managermail}  onChange={(e) => {{setManagermail(e.target.checked)}}}>
                      </Switch></Stack>  </div>  */}
                      <div className="col">             
                      <button type="button" class="btn btn-primary btn-sm" disabled={user_authority.includes(3) && grossProfitPercent < 15 ? true : false} onClick={e => {propHandleSubmit(e,"save")}}>save</button></div></div> </div>  :null}
                      {(user_authority.includes(5) || user_authority.includes(3)) && grossProfitPercent<15 && (checkInvoiceSubmit && checkQualifiedSubmit  && (salesSpocId === localStorage.getItem("user_id"))) ?
                      <div className="col-md-2 mt-2">
                        <button type="button" class="btn btn-primary btn-sm"  style={{marginLeft:10}} onClick={e=>{ propHandleSubmit(e,'rework');}} >Re-Work</button>
                      </div>
                      :null}
                     
                      </div>
                      
                   
                   {user_authority.includes(3) && checkManagerConsent == true ?  <div className="row mt-2 p-1">
                      <div className="col">
                        <button type="button" className="btn btn-primary btn-sm" onClick={e => {handleApproveReject(e,'Approved')}}>Approve</button>
                      </div>
                      <div className="col">
                        <button type="button" className="btn btn-primary btn-sm" onClick={e => {handleApproveReject(e,'Rejected')}}>Reject</button>
                      </div>
                   </div>: null }
               </div>
            </div>           
          </div>
      </TabPanel> 
     
      {/* /preclosure page */}
        <TabPanel value={value} index={window.Id!= null?4:3}>
         <div className="container-fluid mt-5">
          <div className="row col-gap p-1 mt-2">
           <div className="col mt-1 p-2 shadow-sm border bg-body rounded-3">
            <div className="row">
              <h4>Training Confirmation</h4>
            </div>
            <div className="row mt-4">
            
           <div className="col-md-4 mt-2">
           <div className="input-group ">
           <span className="col col-md-5 col-sm-4  input-group-text">
             From Date<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span> 
           </span>
           <input
             className="col form-control"
             type="date"
             id="fromdate1"
             value={fromdate}
            required = {true}
            onChange={(e) =>setFromdate(e.target.value)}
             ></input>
         </div>     
            </div>
            <div className="col-md-4 mt-2">
                      <div className="input-group">
                        <span className="col col-md-5 col-sm-4 input-group-text">
                          To Date<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span>
                        </span>
                        <input
                          className="col-md-4 form-control"
                          type="date"
                          id="todate1"
                          value={todate}
                          required = {true}
                          onChange={(e) =>setTodate(e.target.value)}
                        ></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2">
                    <div className="input-group">
                      <span className="col col-md-5 col-sm-4 input-group-text">
                        Time Zone
                      </span>
                      <input
                        className="col-md-4 form-control"
                        type="contact"
                        id="timezone"
                        // minLength={"10"}
                        maxLength={"10"}
                        value={zone}
                        required = {true}
                        onChange={(e) =>setZone(e.target.value)}
                      ></input>
                    </div>
                  </div>
            </div>
            <div className="row mt-2">
            
            <div className="col-md-4 mt-2">
            <div className="input-group ">
            <span className="col col-md-5 col-sm-4 input-group-text">
              No Of Days 
            </span>
            <input
              className="col form-control"    
              type="number"
              id="days1"
              value={days}
              required = {true}
              onChange={(e) =>setDays(e.target.value)}
            ></input>
          </div>     
             </div>
             <div className="col-md-4 mt-2">
                       <div className="input-group">
                         <span className="col col-md-5 col-sm-4 input-group-text">
                           Hours Per Day
                         </span>
                         <input
                           className="col-md-4 form-control"
                           type="number"
                           id="hour1"
                           value={hours}
                           required = {true}
                           onChange={(e) =>setHours(e.target.value)}
                         ></input>
                       </div>
                     </div>
                     <div className="col-md-4 mt-2">
                     <div className="input-group">
                       <span className="col col-md-5 col-sm-4 input-group-text">
                         Timings
                       </span>
                       <input
                         className="col-md-4 form-control"
                         type="contact"
                         id="timings1"
                         value={timings}
                        //  minLength={"10"}
                         maxLength={"50"}
                         required = {true}
                         onChange={(e) =>setTimings(e.target.value)}
                       ></input>
                     </div>
                   </div>
             </div>
             <div className="row mt-2">           
             <div className="col-md-4 mt-2">
             <div className="input-group ">
             <span className="col col-md-5 col-sm-4 input-group-text">
               Contact Person Name
             </span>
             <input
               className="col form-control"
               type="text"
               id="name1"
               value={name}
               required = {true}
               onChange={(e) =>setName(e.target.value)}
             ></input>
           </div>     
              </div>
              <div className="col-md-4 mt-2">
                        <div className="input-group">
                          <span className="col col-md-5 col-sm-4 input-group-text">
                            Contact Number
                          </span>
                          <input
                            className="col-md-4 form-control"
                            type='text'
                            id="number1"
                            placeholder="Contact Number x1,x2,..."
                            value={number}
                            required = {true}
                            onChange={(e) =>setNumber(e.target.value)}
                           ></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2">
                      <div className="input-group">
                        <span className="col col-md-5 col-sm-4  input-group-text">
                          Venue
                        </span>
                        <input
                          className="col-md-4 form-control"
                          type="text"
                          id="Venue1"
                          // minLength={"10"}
                          // maxLength={"10"}
                          value={venue}
                          required = {true}
                          onChange={(e) =>setVenue(e.target.value)}
                        ></input>
                      </div>
                    </div>
              </div>
              
    <div className="row mt-4">
      <div className="col-md-4">
      <div className="input-group">
        <span className="col-md-5 input-group-text">Po Delay<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span></span>
        <select  class=" col-md-8 form-select"  required = {true} value={podelay} onChange={(e)=> setPodelay(e.target.value)}>
                  <option></option>
                  <option value={true}>Yes</option>
                  <option value={false}>No</option>
        </select>
       </div>
      </div>
      <div className="col-md-4">
       <div className="input-group">
        <span className="col-md-5 input-group-text">Total Order Value<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span></span>
        <input className="col-md-4 form-control"   style={{textAlign : "right"}} type={"number"} readOnly value={totalOrderValue} required={true} onChange={(e) =>setTov(e.target.value)}></input>
       </div>
    </div>
    <div className="col-md-4">  
      <div className="row">
        {updatebtn === 1 ? (

      <>

        <div className="col-md-9">

          <input

            className="col form-control form-control"

            type="text"

            value={preClosureDocName}

            onChange={(e) => setPreClosureDocName(e.target.value)}

          />

        </div>

        <div className="col-md-2">

          <DownloadIcon

            className="col profileicon"

            onClick={(e) => PreclosurefileDownload(doc)}

          />

          <label className="col-md-1">

            <input

              style={{ display: "none" }}

              type="file"

              onChange={(e) => {

                setPreClosureDocName(e.target.files[0].name);

                setDoc(e.target.files[0]);

              }}

            />

            <AddCircleOutlineIcon

              className="addfile"

              icon="fa-sharp fa-solid fa-face-awesome"

            />

          </label>

        </div>

      </>

    ) : (

      <>

        <div className="col-md-10">

          <input

            className="col form-control form-control"

            type="file"

            onChange={(e) => {

              setPreClosureDocName(e.target.files[0].name);

              setDoc(e.target.files[0]);

            }}

          />

        </div>

        <div className="col-md mt-2">

          <DownloadIcon

            className="col profileicon"

            onClick={(e) => PreclosurefileDownload(doc)}

          />

        </div>

      </>

    )}
      </div>
   </div>
    <div className="col-md-4 mt-4">
    <div className=" input-group">
         <span  className="col-md-5 input-group-text">Remarks<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span></span>
         <textarea class="form-control " style={{resize : "none"}}   value={preclosremarks} onChange={(e) => setRemarks(e.target.value)}>
         </textarea>
    </div>
    
    </div>
   
    
    <div className="col-md-4 mt-4">
    {(user_authority.includes(3)) ?
    <div className=" input-group">
         <span  className="col-md-5 input-group-text">Manager Remarks</span>
         <textarea class="form-control " style={{resize : "none"}} value={premanagerremarks} onChange={(e)=>setpremanagerremarks(e.target.value)}>
         </textarea>
    </div>:null}
    {(user_authority.includes(5) && (premanagerremarks!==null||premanagerremarks==="")) ?  
     <div className="input-group">
           <span className="col  col-md-5 input-group-text">Manager Remarks</span>
           <textarea className="form-control" style={{resize : "none"}}  readOnly value={premanagerremarks} onChange = {e => {setpremanagerremarks(e.target.value)}}></textarea>
          </div>: null }
          </div>
    
    
    <div className="col-md-12 mt-4">
    {user_authority.includes(5) && podelay==="true"?<div>
                           <span style={{color : "red",fontSize : "small"}}>upon saving, request will be submitted for Manager's Approval.</span>
                           </div> : null}
                           </div>
</div>
              <div className='row mt-4'>
                 <div className='col col-md-12 ms-auto'>
                  {(lead_generation==='Negotiation' || lead_generation==='Training Confirm')?
                  <div className="row">
                    <div className="col-md-6" style={{textAlign:"end"}}>
                       <div>
                  {(user_authority.includes(5) || user_authority.includes(3)) && (checkInvoiceSubmit && (checkProposalSubmit || lead_generation==="Negotiation"))&&(updatebtn ===0)&& (salesSpocId === localStorage.getItem("user_id")) ? 
                 <button className="btn btn-primary" disabled={user_authority.includes(3) && podelay==="true" ? true : false} style={{marginLeft:10}} onClick={e => {handlepreclosuresubmit(e)}} >Save</button> : null}</div>
                  <div>{(user_authority.includes(5) || user_authority.includes(3)) && (checkInvoiceSubmit && checkProposalSubmit)&&(updatebtn ===1)&& (salesSpocId === localStorage.getItem("user_id")) ?
                 <button  class="btn btn-primary " disabled={user_authority.includes(3) && podelay==="true" ? true : false}  style={{marginLeft:10}}  onClick={ e => handlepreclosureupdate(e)}>Update</button>:null}</div>
                 {(user_authority.includes(3) && podelay === true) ?  <div className="row mt-2 p-1">
                      <div className="col-md-6">
                        <button type="button" className="btn btn-primary btn-sm" onClick={e => {handleprecloseApproveReject(e,'Approved')}}>Approve</button>
                      </div>
                      <div className="col-md-6">
                        <button type="button" className="btn btn-primary btn-sm" onClick={e => {handleprecloseApproveReject(e,'Rejected')}}>Reject</button>
                      </div>
                   </div>: null }</div>                                       
                  </div>:
                  <div className="row">
                  <div className="col-md-12" style={{textAlign:"center"}}>
                      {checkCostPerDay && lead_generation==='Qualified Lead' ?"Gross profit updated as per re-work, Please save Proposal data to proceed further.":null}              
                    </div>
                   </div> 
                  }
                 </div>                
              </div>
            </div>
            </div>
        </div>
      </TabPanel>
      <TabPanel value={value} index={window.Id != null?5:4}>    
        <div className="container-fluid mt-5 ">
           <div className="row col-gap p-1 shadow-lg bg-body rounded-3 ">
             <div className="col-md-4 mt-1 p-1 shadow-sm border bg-body rounded-3">
                <div className="row mt-3"><h6>Requirement Closure</h6></div>
                <div className="row mt-3">
                    <div className="col">
                        <div className="input-group">
                            <span className="col col-md-4  input-group-text">PO Number<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span></span>
                            <input className="col-md-4 form-control" value={po_numbers} required onChange={(e)=>setpo_numbers(e.target.value)}></input>
                        </div>
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col">
                        <div className="input-group">
                            <span className="col col-md-4 col-sm-1 input-group-text">PO Date</span>
                            <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={poDate} onChange ={ e=> setPoDate(e.target.value)}></input>
                        </div>
                    </div>
                </div>
                <div className="row mt-2">
                    <div className="col">
                        <div className="input-group">
                            <span className="col col-md-4 col-sm-1 input-group-text">PO Value</span>
                            <input className="col-md-4 form-control"  type={"number"} value={po_values} style={{textAlign : "right"}} required onChange={(e)=>setpo_values(e.target.value)}></input>
                        </div>
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col">
                    {checkPo === "Update"
                ?
                  <div className='row heightaln'>             
                      <div className='col-12 col-md-5 '>
                      <DownloadIcon className='profileicon' onClick={ e => POfileDownload(fileName)}/>  
                      {(user_authority.includes(5) || user_authority.includes(3)|| user_authority.includes(10))  && window.Id != null ?<DeleteOutlineIcon className='profileicon' onClick={e => POfileDelete(fileName,"POForm")}/>:null}
                      {(user_authority.includes(5) || user_authority.includes(3)|| user_authority.includes(10))  ?
                      <label>
                        <input style={{ display: "none" }} type={"file"} onChange={e=> {uploadFile(e)}} ></input>
                        <FaRegPlusSquare className='addfile'/> 
                      </label> : null }
                    </div> 
                    <div>
                      <input className='inptTxtWdth' type={"text"} value={fileName}  readOnly></input>
                    </div> 
                  </div>
                  :
                  <div>                 
                  <input class="form-control fs2 " type="file" aria-label="Default select example" required onChange={(e)=> {uploadFile(e)}} multiple></input>
                  </div>
              }
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col">
                      <textarea class="form-control" id="exampleFormControlTextarea1" style={{resize : "none"}} placeholder="Remarks...." rows="2" value={poRemarks} onChange={e=>{setPoRemarks(e.target.value)}}></textarea>
                    </div>
                </div>
               
                <div className="row mt-4">
                {(user_authority.includes(5) ||  user_authority.includes(3)) && (lead_generation==='Training Confirm' || lead_generation==='PO Received')&& (salesSpocId === localStorage.getItem("user_id")) ? 
                    <div className="col">
                       <button type="button" class="btn btn-primary" onClick={ e => handlePoSubmit(e)}>Save</button>
                    </div>: null}
                    {( user_authority.includes(10))&&(podelay===false || managerconsent2) && (lead_generation==='Training Confirm' || lead_generation==='PO Received') ?
                    <div className="col">
                    <button type="button" class="btn btn-primary" onClick={ e => handlePoSubmit(e)}>Save</button>
                 </div>: null
                  }
                </div> 
             </div>
             <div className="col-md-4 p-1 mt-1 shadow-sm border bg-body rounded-3">
              <div className="row mt-3"><h6>Invoice Update</h6></div>
                <div className="row mt-3">
                    <div className="col">
                        <div className="input-group">
                            <span className="col col-md-4 col-sm-1 input-group-text">Invoice #<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span></span>
                            <input className="col-md-4 form-control" value={invoiceNumber} onChange = {e => {setInvoiceNumber(e.target.value)}}></input>
                        </div>
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col">
                        <div className="input-group">
                            <span className="col col-md-4 col-sm-1 input-group-text">Invoice Date</span>
                            <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value= {invoiceDate} onChange = {e => {setInvoiceDate(e.target.value);handleTentativePayment(e.target.value,tentativePayment)}}></input>
                        </div>
                    </div>
                </div>
                <div className="row mt-2">
                    <div className="col">
                        <div className="input-group">
                            <span className="col col-md-4 col-sm-1 input-group-text">Invoice Value</span>
                            <input className="col-md-4 form-control" type={"number"}  value={invoiceValue} onChange = {e => setInvoiceValue(e.target.value)} style={{textAlign : "right"}} ></input>
                        </div>
                    </div>
                </div>
                <div className="row mt-2">
                  <div className="col">
                    <div className="input-group">
                      <span className="col-md-4 input-group-text">Payment terms</span>

                      <select  class=" col-md-8 form-select" aria-label="Default select example" value={tentativePayment} onChange={e => {handleTentativePayment(invoiceDate,e.target.value)}}>
                        <option></option>
                        <option value={0}>Advance</option>
                        <option value={30}>30 days</option>
                        <option value={45}>45 days</option> 
                        <option value={60}>60 days</option>
                        <option value={90}>90 days</option> 
                        <option value={120}>120 days</option>  
                      </select>
                    </div>
                  </div>           
                </div>
                <div className="row mt-3">
                    <div className="col">
                    {checkInvoice === "Update"
                ?
                  <div className='row heightaln'>              
                      <div className='col-12 col-md-5 '>
                      <DownloadIcon className='profileicon' onClick={ e => invoicefileDownload(invoiceFileUploadsName)}/>  
                      {(user_authority.includes(5) || user_authority.includes(3)|| user_authority.includes(10)) ? 
                      <DeleteOutlineIcon className='profileicon' onClick={e => invoicefileDelete(invoiceFileUploadsName,"InvoiceForm")}/>:null}
                      {(user_authority.includes(5) || user_authority.includes(3)|| user_authority.includes(10)) ? 
                      <label>
                        <input style={{ display: "none" }} type={"file"} onChange={e=> {uploadInvoiceFile(e)}} ></input>
                        <FaRegPlusSquare className='addfile'/> 
                      </label> : null }
                    </div> 
                    <div>
                      <input className='inptTxtWdth' type={"text"} value={invoiceFileUploadsName}  readOnly></input>
                    </div> 
                  </div>
                  :
                  <div>                 
                  <input class="form-control fs2 " type="file" aria-label="Default select example" multiple onChange = {e => {uploadInvoiceFile(e)}}></input>
                  </div>
              }
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col">
                      <textarea class="form-control" style={{resize : "none"}} id="exampleFormControlTextarea1" placeholder="Remarks...." rows="2" value={invoiceRemarks} onChange = {e => {setInvoiceRemarks(e.target.value)}} ></textarea>
                    </div>
                </div>
                <div className="row col-md-12"><span>Tentative Payment Date: {Number(tentativePayment) === 0 ? 'Payment should be made before training starts.' : moment(tentativePaymentDate).format("DD/MM/YYYY")} </span></div>               
                {(user_authority.includes(5) || user_authority.includes(3) || user_authority.includes(10)) && (checkPoSubmit && checkPreClosureSubmit && lead_generation !=='Closure' )&& (salesSpocId === localStorage.getItem("user_id")) ?
                <div className="row mt-4">
                    <div className="col">
                       <button type="button" class="btn btn-primary" onClick={e => handleInvoiceSubmit(e)} >Save</button>
                    </div>
                </div>: null } 
             </div>
             <div className="col-md-3  mt-1 shadow-sm border bg-body rounded-3 p-3">
              {(user_authority.includes(8) || user_authority.includes(5) || user_authority.includes(3)) && (lead_generation==='Closure' && financestatus==='inprogress')?
              
              <div>
                
               <div className="row mt-3"><h6 >Payment Details</h6></div>
               <div className="row col-md-12"><span>Tentative Payment Date : {moment(tentativePaymentDate).format("DD/MM/YYYY")}</span></div>
               <div className="row p-1 mt-1">
                <div className="col col-6">
                </div>
                <div className="col col-6">
                   {checkPayment ? <p style={{fontWeight:'bolder',textAlign:"right"}}>{Number(totalpayamt)>=Number(invoiceValue)?'Payment Completed':'Add Payment'}{totalpayamt>=invoiceValue ?<CheckCircleIcon style={{color:"green",marginLeft:5+'px'}}/> :< AddCircleIcon style={{color:"#2d62ed",marginLeft:5+'px'}} onClick={openpaypopup}/>}</p> :null}
                </div>
               </div>      
                <div className="row ">
                    <div className="col  shadow-sm bg-body rounded-3">
                    <div>       
                         <div  className="ag-theme-alpine" style={{ height: 250,overflow:'scroll'}}>
                          <AgGridReact ref={paygridRef}
                          rowData={payrowData} 
                          columnDefs={paycolumnDefs}
                          rowSelection={'multiple'}
                          defaultColDef={paydefaultColDef}    
                         />
                         </div>
                    </div>
                    </div>
                </div>
                </div>:null}                        
              {(user_authority.includes(5) || user_authority.includes(3)) &&  (lead_generation==='Invoice Generated') && (salesSpocId === localStorage.getItem("user_id")) ?       
                 <button className="btn btn-primary btn-sm mt-5" onClick={e=> handleCheckConfirm(e)}>Close The Requirement</button> :null}            
             </div>
           </div>
        </div>
      </TabPanel>
      <TabPanel value={value} index={window.Id != null?6:5}>
      <div className="container-fluid mt-5 ">
      <div className="row col-gap p-1 shadow-lg bg-body rounded-3 ">
      <div className="row mt-1">
                    <div className="col-sm-12 col-md-5 mt-1">
                      <div className="row">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-3 input-group-text ">Attendance <DownloadIcon onClick={ e => samplefiledownload()}/></span>
                           {attendanceFileName === null ?<input class="form-control"  aria-label="Default select example" onChange={e => {setAttendanceFile(e.target.files[0])}} type="file">
                            </input>  :
                            <input type="text" readOnly value={attendanceFileName} class="form-control"  aria-label="Default select example"></input>
                            }
                            {attendanceFileName === null ?
                            <span style={{marginLeft: "10px",marginTop:"5px"}} onClick={e => {handleAttendanceSubmit(attendanceFile)}}><CloudUploadIcon /> </span>
                            :
                            <div>
                      <DownloadIcon className='profileicon'  onClick={e => PostTrainingFileDownload(attendanceFileName)} style={{cursor : "pointer"}} />                  
                      <DeleteOutlineIcon className='profileicon' onClick={e => PostTrainingFileDelete(attendanceFileName,"Attendance")} style={{cursor : "pointer"}} />                     
                    </div> }    
                       </div>
                    </div>
                    {/* <div className="row mt-2">
                     <h6></h6>
                    </div> */}
                    <div className="row mt-3">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-3 input-group-text">Reports</span>
                            {reportsFileName === null ?
                            <input class="form-control"  aria-label="Default select example" onChange={e => {setReportsfile(e.target.files[0])}} type="file">
                            </input>  :
                            <input type="text" readOnly value={reportsFileName} class="form-control"  aria-label="Default select example"></input>
                            }
                            {reportsFileName === null ?
                            <span style={{marginLeft: "10px",marginTop:"5px"}} onClick={e => {handleReportSubmit(reportsFile)}}><CloudUploadIcon /> </span>
                            :
                            <div>
                      <DownloadIcon className='profileicon' onClick={e => PostTrainingFileDownload(reportsFileName)}/>                  
                      <DeleteOutlineIcon className='profileicon' onClick={e => PostTrainingFileDelete(reportsFileName,"Reports")}/>                    
                    </div> }
                       </div>
                    </div>
                    <div className="row mt-4">
                       <div className=" input-group">
                            <span className="col col-sm-2 col-md-3 input-group-text">Certifications</span>
                            {certificatesFileName === null ?<input class="form-control"  aria-label="Default select example" onChange={e => {setCertificatesFile(e.target.files[0])}} type="file">
                            </input>  :
                            <input type="text" readOnly value={certificatesFileName} class="form-control"  aria-label="Default select example"></input>
                            }
                            {certificatesFileName === null ?
                            <span style={{marginLeft: "10px",marginTop:"5px"}} onClick={e => {handleCertificateSubmit(certificatesFile)}}><CloudUploadIcon /> </span>
                            :
                            <div>
                      <DownloadIcon className='profileicon' onClick={e => PostTrainingFileDownload(certificatesFileName)}/>                  
                      <DeleteOutlineIcon className='profileicon' onClick={e => PostTrainingFileDelete(certificatesFileName,"Certificates")}/>           
                    </div> }
                       </div>
                    </div>
                    </div>
                { checkStatus ?
                <div className="col-sm-12 col-md-7">
                  <div className="col-md-12 col-gap p-1 shadow bg-body rounded-3 ">
                    <div className="row mt-1">
                    <div className=" input-group">
                            <span className="col col-sm-2 col-md-3 input-group-text">Client</span>
                            <input class="form-control"  aria-label="Default select example" readOnly value={client}>
                            </input>
                       </div>
                    </div>
                    <div className="row mt-1">
                    <div className=" input-group">
                            <span className="col col-sm-2 col-md-3 input-group-text">Course Name</span>
                            <input class="form-control"  aria-label="Default select example" readOnly value={trainingCourseName}>
                            </input>
                       </div>
                    </div>
                    <div className="row mt-1">
                    <div className=" input-group">
                            <span className="col col-sm-2 col-md-3 input-group-text">Start Date</span>
                            <input class="form-control"  aria-label="Default select example" readOnly value={trainingStartDate} >
                            </input>
                       </div>
                    </div>
                    <div className="row mt-1">
                    <div className=" input-group">
                            <span className="col col-sm-2 col-md-3 input-group-text">End Date</span>
                            <input class="form-control"  aria-label="Default select example" readOnly value={trainingEndDate} >
                            </input>
                       </div>
                    </div>
                    <div className="row mt-1">
                    <div className=" input-group">
                            <span className="col col-sm-2 col-md-3 input-group-text">Total Participants</span>
                            <input class="form-control"  aria-label="Default select example" readOnly value={trainingTotalParticipants}>
                            </input>
                       </div>
                    </div>
                  </div>
                </div>
                 : null}
              </div>
              </div>
        </div>
      </TabPanel> 

      <TabPanel value={value} index={window.Id != null?7:6}>
      <div className="container mt-5">
         <div className="row col-igap p-1 shadow border-white  bg-body rounded-4">
            <div className="row">
                <div className="col">
                    <div className="row adhc" style={{background:"#0d6efd",marginLeft:7+"px"}}>                 
                        <div className="col mt-1" style={{color:"white"}}><h5>ADHOC # : {adhocNum}</h5></div>
                    </div>
                    <div className="row mt-1">
                         <div className="col-md-1 ms-auto"></div>
                         <div className="col-md-2 venend">
                            <button type="button" class="btn border bg-body rounded-0" data-toggle="tooltip" data-placement="top" title="Save Expenses"><BsSave2 className="bsfills" style={{fontSize:15+"px"}} onClick={e => {vendorsubmit(e)}}/></button>
                         </div>                      
                    </div>
                    <div className="row" style={{marginTop:-20+"px"}}>
                    <div   className="ag-theme-alpine ata" style={{ height: 250}}>
                    <AgGridReact
                    ref={gridRef}
                    rowData={rowData1}
                    columnDefs={invcsetcolumnDefs}
                    defaultColDef={defaultColDef}
                   // onRowValueChanged={onRowValueChanged}
                   // onCellValueChanged={onCellValueChanged}
                    //editType={'fullRow'}
                    //singleClickEdit={true}

                    />
                    </div>
                    </div>
                </div>
            </div>
            <div className="row mt-4">
                <div className="col col-md-3 bg-primary text-white vendorinvoice">
                   <div className="row">
                    <div className="col-md-8 mt-2">Vendor PO<BiSolidPurchaseTagAlt style={{fontSize:"20",marginRight:"9"}}/> </div>
                     <div className="col-md-1"><button type="button" class="btn" data-toggle="tooltip" data-placement="right" title="Save PO"><BsSave2 className="bsfill" style={{fontSize:15+"px"}} onClick={e=>{handlevendorPoSubmit(e)}}/></button></div>
                   </div>
                </div>
                <div className="col-md-3"></div>
                <div className="col col-md-3 bg-primary text-white pol">
                   <div className="row">
                    <div className="col-md-9 mt-2 ">Vendor PO List <PiUserList style={{fontSize:"20",marginRight:"9",marginBottom:"3"}}/></div>                   
                   </div>
                </div>
            </div>   
            <div className="row mt-1">
                {/* fields */}
                <div className="col-md-6">
                    <div className="row">
                      <div className="col-md-6">
                      <div class="input-group mb-3 " style={{backgroundColor:"rgb(160 163 166)"}}>
                      <span class="input-group-text col-md-4">Vendor</span>
                      <input type="text" class="form-control" value={vendorstname} onChange = {e => setvendorstname(e.target.value)}></input>
                      </div>
                      </div>
                      <div className="col-md-6">
                      <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                      <span class="input-group-text col-md-4">PO #</span>
                      <input type="text" class="form-control" value={vendorstpo} onChange = {e => setvendorstpo(e.target.value)}></input>
                      </div>
                      </div>
                      
                    </div>
                    <div className="row">
                    <div className="col-md-6">
                      <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                      <span class="input-group-text col-md-4">Date</span>
                      <input type="text" class="form-control" value={vendorstdate} onChange = {e => setvendorstdate(e.target.value)}></input>
                      </div>
                      </div>
                      <div className="col-md-6">
                      <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                      <span class="input-group-text col-md-4">Value</span>
                      <input type="text" class="form-control" value={vendorstvalue} onChange = {e => setvendorstvalue(e.target.value)}></input>
                      </div>
                      </div>
                      
                      {/* <div className="-md-4"></div> */}
                      <div className="col-md-6">
                      <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                      <span class="input-group-text col-md-4">Expense<br/> Heads</span>
                      <select type="text" class="form-select" multiple data-mdb-filter="true" value={vendorstexphds} onChange = {e => setvendorstexphds(e.target.value)}></select>
                      </div>
                      </div>
                      <div className="col-md-6">
                      <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                      <span class="input-group-text col-md-4">Payment <br/>Terms</span>
                      <input type="text" class="form-control" value={vendorstpay} onChange = {e => setvendorstpay(e.target.value)}></input>
                      </div>
                      <div>
                      <div class="input-group">
                      <input type="file" class="form-control" value={vendorstfile} onChange = {e => setvendorstfile(e.target.value)}></input>
                      </div>
                      </div>
                      </div>
                    </div>
                </div>
                {/* table */}
                <div className="col-md-6" style={{marginTop:-20+"px"}}>
                   <div   className="ag-theme-alpine" style={{ height: 215}}>
                   {/* <AgGridReact
                    ref={gridRef}
                    rowData={rowsData}
                    columnDefs={invcsetcolumnDefs}
                    defaultColDef={defaultColDef}
                    /> */}
                    </div>               
                </div>
            </div>
            <div className="row mt-1">
                <div className="col col-md-3 bg-primary text-white vendorinvoice">
                <div className="row">
                    <div className="col-md-8 mt-2">Vendor Invoice<TbFileInvoice style={{fontSize:"20",marginRight:"9"}}/></div>
                     <div className="col-md-1"><button type="button" class="btn" data-toggle="tooltip" data-placement="right" title="Save Invoice"><BsSave2 className="bsfill" style={{fontSize:15+"px"}}/></button></div>
                   </div>
                </div>
                <div className="col-md-3"></div>
                <div className="col col-md-3 bg-primary text-white pol">
                   <div className="row">
                    <div className="col-md-9 mt-2 ">Vendor Invoice List<PiUserList style={{fontSize:"20",marginRight:"9",marginBottom:"3"}}/> </div>                   
                   </div>
                </div>
            </div> 
            <div className="row mt-1">
                {/* field */}
                <div className="col-md-6">
                  <div className="row">
                    <div className="col-md-6">
                    <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                    <span class="input-group-text col-md-4">Vendor</span>
                    <select type="text" class="form-select" ></select>
                    </div>
                    </div>
                    <div className="col-md-6">
                    <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                    <span class="input-group-text col-md-4">Invoice #</span>
                    <input type="text" class="form-control" ></input>
                    </div>
                    </div>                                     
                  </div>
                  <div className="row mt-1">  
                     <div className="col-md-6">
                    <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                    <span class="input-group-text col-md-4">Date</span>
                    <input type="text" class="form-control" ></input>
                    </div>
                    </div> 
                    <div className="col-md-6">
                    <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                    <span class="input-group-text col-md-4">Value</span>
                    <input type="text" class="form-control" ></input>
                    </div>
                    </div>                                                       
                 </div>
                 <div className="row">
                    <div className="col-md-6">
                    <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                    <span class="input-group-text col-md-4">GST</span>
                      <input type="text" class="form-control" ></input>
                    </div>
                    </div>   
                    <div className="col-md-6">
                    <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                    <span class="input-group-text col-md-4">TDS</span>
                      <input type="text" class="form-control" ></input>
                    </div>
                    </div>       
                      
                   <div className="col-md">
                   <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                   <span class="input-group-text col-md-4">WHT%</span>
                   <input type="text" class="form-control" ></input>
                   </div>
                   </div>
                   <div className="col-md">
                   <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                   <span class="input-group-text col-md-4">WHT Value</span>
                   <input type="text" class="form-control" ></input>
                   </div>
                   </div>                  
                 </div>
                 <div className="row">
                    <div className="col-md-6">
                    <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                    <span class="input-group-text col-md-4">Payable</span>
                    <input type="text" class="form-control" ></input>
                    </div>
                    </div>  
                   <div className="col-md-6">
                   <div class="input-group mb-3" style={{backgroundColor:"rgb(160 163 166)"}}>
                   <span class="input-group-text col-md-4">Royalty</span>
                   <input type="text" class="form-control" ></input>
                   </div>
                   </div>
                 </div>
                </div>
                {/* table */}
                <div className="col-md-6" style={{marginTop:-20+"px"}}>
                    <div   className="ag-theme-alpine" style={{ height: 200}}>
                    {/* <AgGridReact
                    ref={gridRef}
                    rowData={vendorrowDefs}
                    columnDefs={invcsetcolumnDefs}
                    defaultColDef={defaultColDef}
                    /> */}
                    </div>    
                    <div class="input-group mt-3">
                    <input type="file" class="form-control"></input>
                     </div>  
                </div>
            </div>          
        </div>
        </div>
 
      </TabPanel>
    </Box>
    </div>     
  );
    }