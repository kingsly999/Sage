import { useState, useEffect, React, useMemo, useCallback } from "react";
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
import { FaRegPlusSquare } from "react-icons/fa";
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
// import "/node_modules/flag-icons/css/flag-icons.min.css";
import { Button } from "react-bootstrap";
import './po.css';
import nofile from "./nofile.png"
import { ReactComponent as SalesSpocIcon } from "./icons/salesspoc.svg";
import { ReactComponent as DeliverySpocIcon } from "./icons/delivery_spoc.svg";
import { ReactComponent as TrainingIcon } from "./icons/training.svg";
import { ReactComponent as ReqnoIcon } from "./icons/req_no_icon.svg";
import { ReactComponent as LocationIcon } from "./icons/location.svg";
import { ReactComponent as ModeOfDeliveryIcon } from "./icons/mode_of_delivery.svg";
import { ReactComponent as MonthIcon } from "./icons/month_icon.svg";
import { ReactComponent as ParticipantIcon } from "./icons/participant_icon.svg";
import { ReactComponent as TechnologyIcon } from "./icons/Technology.svg";
import { ReactComponent as ContactPersonIcon } from "./icons/contact_person.svg";
import { ReactComponent as DeliveryExpensesIcon } from "./icons/delivery_expense_icon.svg";
import { ReactComponent as TrainerIcon } from "./icons/trainer.svg";
import { ReactComponent as InfoIcon } from "./icons/info_icon.svg";
import { ReactComponent as PoIcon } from "./icons/po_invoice.svg";
import { ReactComponent as FileIcon } from "./icons/file_icon.svg";
import { ReactComponent as SpocIcon1 } from "./icons/spoc.svg";
import { ReactComponent as DownloadIcon1 } from "./icons/download_icon.svg";
import './invoice.css';
import './proposal.css';
import GaugeChart from 'react-gauge-chart';
import { toast } from 'react-toastify';
import { FaDollarSign, FaEuroSign } from "react-icons/fa";
import './preconfirm.css';
import './proposal copy.css';
import { BsFileEarmarkBinaryFill, BsCalendarEvent, BsPersonCircle, BsPersonPlusFill, BsFileEarmarkDiffFill } from "react-icons/bs";
import { BiRupee } from "react-icons/bi";
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import './Requirement.css';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import moment from 'moment';
import { confirmAlert } from 'react-confirm-alert'; // Import
import 'react-confirm-alert/src/react-confirm-alert.css'
import { BsThreeDotsVertical, BsSave2 } from "react-icons/bs";
import { BiSolidPurchaseTagAlt } from "react-icons/bi";
import { TbFileInvoice } from "react-icons/tb";
import { PiUserList } from "react-icons/pi";
import PersonAddAltOutlinedIcon from '@mui/icons-material/PersonAddAltOutlined';
import { Sidebar } from 'primereact/sidebar';
import { ClipLoader } from 'react-spinners';



const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 40,
  height: 16,
  padding: 0,
  display: 'flex',
  '&:active': {
    '& .MuiSwitch-thumb': {
      width: 15,
    }, '& .MuiSwitch-switchBase.Mui-checked': {
      transform: 'translateX(9px)',
    },
  }, '& .MuiSwitch-switchBase': {
    padding: 2,
    '&.Mui-checked': {
      transform: 'translateX(23px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: theme.palette.mode === 'dark' ? '#177ddc' : '#1890ff',
      },
    },
  }, '& .MuiSwitch-thumb': {
    boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
    width: 12,
    height: 12,
    borderRadius: 6,
    transition: theme.transitions.create(['width'], {
      duration: 200,
    }),
  }, '& .MuiSwitch-track': {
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
    </div>);
}
TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};
function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}
export default function BasicTabs() {
  const sleep = ms => new Promise(
    resolve => setTimeout(resolve, ms)
  );
  window.Id = localStorage.getItem("Id");
  const [value, setValue] = useState(0);
  const [lead_generation, setLead_generation] = useState('Opportunity');
  const [mode_of_delivery, setMode_of_delivery] = useState('');
  const [course_name, setCourse_name] = useState('');
  const [training_duration, setTraining_duration] = useState('');
  const [company, setCompany] = useState('');
  const [course_code, setCourse_code] = useState('');
  const [total_participant, setTotal_participant] = useState('');
  const [delivery_spoc, setDelivery_spoc] = useState('');
  const [technology, setTechnology] = useState('');
  const [customer_name, setCustomer_name] = useState('');
  const [lead_gen, setLead_gen] = useState([]);
  const [sales_spoc, setSales_spoc] = useState('');
  const [modl, setModl] = useState([]);
  const [comp, setcompany] = useState([]);
  const [tech, setTechnologys] = useState([]);
  const [open, setOpen] = useState(false);
  const [customer, setcustomer] = useState([]);
  const [del_spc, setDel_spc] = useState([]);
  const [sale_spc, setSale_spc] = useState([]);
  const [rowsData, setRowsData] = useState([{ deliveryExpenseHead: "SME Cost", cost: 0, days: '', pax: '', currencyType: '', costDesc: '', inrCost: '', reqId: window.Id }]);
  const [checkTraining, setCheckTraining] = useState("New");
  const [checkFlags, setCheckFlags] = useState("New");
  const [checkDeliveryExpense, setCheckDeliveryExpense] = useState("New");
  const [altTech, setAltTech] = useState("");
  let salesspcId = null;
  let salesspcName = null;
  let deliverySpocId = null;
  let deliverySpocName = null;
  const [flag_check, setFlagCheck] = useState(true);
  const [reqMonth, setReqMonth] = useState();
  const [stringmonth, setstringmonth] = useState();
  const [reqLocation, setReqLocation] = useState('');
  const [seqNumber, setSeqNumber] = useState('');
  const [adhocNum, setadhocNum] = useState('')
  const [reqRemarks, setReqRemarks] = useState('');
  const [customerName, setCustomerName] = useState([]);
  const [conPerName, setContactperson] = useState([]);
  const [contact_person_name, setContact_person_name] = useState('');
  const [conPerMob, setconPerMob] = useState('');
  const [reqTotalExpense, setReqTotalExpense] = useState(0);
  const [deliveryTotalExpense, setDeliveryTotalExpense] = useState(0);
  const [forexLastUpdatedDate, setForexLastUpdatedDate] = useState('');
  const [salesSpocId, setSalesSpocId] = useState('');
  const [checkManagerConsent, setCheckManagerConsent] = useState();
  const [requirementPoValue, setRequirementPoValue] = useState();
  const [requirementPoDate, setRequirementPoDate] = useState();
  const [loggedInDeliverySpocId, setLoggedInDeliverySpocId] = useState('');
  const [updateid, setupdateid] = useState(false);
  const [expForm, setexpForm] = useState();
  const [expFormName, setexpFormName] = useState(null);
  const [loading, setLoading] = useState(true);
  var delspc = delivery_spoc.split(',');
  const user_authority = localStorage.getItem('user_authority');
  const[trainid,settrainId] = useState('');
  const [user, setUser] = useState("");
  const [read, setRead] = useState(false);
  const [hide, sethide] = useState(false);
  const Summary_reqdet = [{ name: 'Requirement Number', value: seqNumber },
  { name: 'Sales Spoc', value: user },
  { name: 'Delivery Spoc', value: delivery_spoc },
  { name: 'Estimate Cost', value: '₹' + reqTotalExpense },
  { name: 'PO Date', value: requirementPoDate !== '' ? requirementPoDate : 'none' }];
  const Summary_trainingdet = [{ name: 'Customer Name', value: customerName },
  { name: 'Company', value: company },
  { name: 'Course Code', value: course_code },
  { name: 'Course name', value: course_name },
  { name: 'Technology', value: technology },
  { name: 'Month', value: stringmonth },
  { name: 'Mode OF Delivery', value: mode_of_delivery },
  { name: 'Total Participant', value: total_participant },
  { name: 'Location', value: reqLocation },
  { name: 'Training Duration', value: training_duration }
  ];
  const [contingency, setContingency] = useState(0);
  const [checkPo, setCheckPo] = useState('');
  const [checkInvoice, setCheckInvoice] = useState('');
  const [checkPayment, setCheckPayment] = useState(false);
  const [checkPaymentStatus, setCheckPaymentStatus] = useState(true);
  const [tentativePaymentDate, setTentativePaymentDate] = useState();
  const [financestatus, setFinnceStatus] = useState(null);
  const [tentativePayment, setTentativePayment] = useState();
  const [salesExpenses, setSalesExpenses] = useState(0);
  const [checkInvoiceSubmit, setCheckInvoiceSubmit] = useState(true);
  const [checkProspectSubmit, setCheckProspectSubmit] = useState(false);
  const [checkQualifiedSubmit, setCheckQualifiedSubmit] = useState(false);
  const [checkProposalSubmit, setCheckProposalSubmit] = useState(false);
  const [checkPoSubmit, setCheckPoSubmit] = useState(false);
  const [checkPreClosureSubmit, setCheckPreClosureSubmit] = useState(false);
  const [checkclosereqsubmit, setclosereqsubmit] = useState(true);


  // //pre-closure    
  const [fromdate, setFromdate] = useState();
  const [todate, setTodate] = useState();
  const [zone, setZone] = useState();
  // const[days,setDays]=useState();
  const [hours, setHours] = useState();
  const [timings, setTimings] = useState();
  const [name, setName] = useState();
  const [number, setNumber] = useState();
  const [venue, setVenue] = useState();
  // const[notes,setNotes]=useState();
  const [preclosremarks, setRemarks] = useState();
  const [tov, setTov] = useState();
  const [doc, setDoc] = useState();
  const [checkCostPerDay, setCheckCostPerDay] = useState(false);
  const [podelay, setPodelay] = useState();
  const [updatebtn, setUpdatebtn] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [propRowsData1, setPropRowsData1] = useState([]);


  const handleInputClick = () => {
    setShowModal(true);
  };

  const handleClose1 = () => {
    
    setShowModal(false);
  };

  const handleSaveChanges = () => {
    // Add your save logic here
    console.log('Saved changes for Trainer ID:', trainerId);
    setShowModal(false);
  };


  useEffect(() => {
    axios
      .get(`${window.baseUrl}rates/getRates`)
      .then((res) => {
        setUsd(Math.round(res.data.usd * 1e2) / 1e2);
        setSgd(Math.round(res.data.sgd * 1e2) / 1e2);
        setEur(Math.round(res.data.eur * 1e2) / 1e2);
        setBufferUsd(Math.round(res.data.usd * 1e2) / 1e2);
        setBufferSgd(Math.round(res.data.sgd * 1e2) / 1e2);
        setBufferEur(Math.round(res.data.eur * 1e2) / 1e2);
        setForexLastUpdatedDate(new Date(res.data.datetime).toLocaleString());
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  let fileDownload = async (fileName) => {
    try {
      window.open((`${window.baseUrl}download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch (e) {
      console.log(e);
    }
  }
  let ProspectFileDownload = async (fileName) => {
    try {
      window.open((`${window.baseUrl}requirement/download/oneDrive/docs?id=${window.Id}&fileName=${fileName}`), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`,
          'Cache-Control': 'no-store'
        }
      });
    }
    catch (e) {
      console.log(e);
    }
  }


  let invoicefileDownload = async (fileName) => {
    try {
      window.open((`${window.baseUrl}Invoice/download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch (e) {
      console.log(e);
    }
  }
  let POfileDownload = async (fileName) => {
    try {
      window.open((`${window.baseUrl}purchaseOrder/download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch (e) {
      console.log(e);
    }
  }
  function profiledownload(id, profile) {
    console.log("PROFILEFiledownload", profile);
    console.log(id);
    

    window.open(
      `${window.baseUrl}trainerdetails/download/oneDrive/certs?id=${id}&fileName=${profile}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  }

  let PreclosurefileDownload = async (fileName) => {
    try {
      window.open((`${window.baseUrl}preClosure/download/oneDrive/docs?reqId=${window.Id}&fileName=${fileName}`), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch (e) {
      console.log(e);
    }
  }
  let PaymentfileDownload = async (fileName) => {
    try {
      window.open((`${window.baseUrl}payment/download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch (e) {
      console.log(e);
    }
  }

  let samplefiledownload = async (fileName) => {
    try {
      window.open((`${window.baseUrl}postTraining/download/oneDrive/Template?fileName=${fileName}`), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch (e) {
      console.log(e);
    }
  }

  let fileDelete = async (fileName) => {
    const Id = toast.loading("Please wait...", {
    })
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    console.log(fileName);
    try {
      let res = await axios.post(`${window.baseUrl}deleteData/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`, config);
      if (res.status === 200) {
        toast.update(Id, { render: "File Deleted Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        setexpFormName('');
      }
    }
    catch (e) {
      toast.update(Id, { render: "Error while Deleting the File !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  }
  let prospectFileDelete = async (fileName) => {
    const Id = toast.loading("Please wait...", {
    })
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    console.log(fileName);
    try {
      let res = await axios.post(`${window.baseUrl}requirement/deleteData/oneDrive/docs?id=${window.Id}&fileName=${fileName}`, config);
      if (res.status === 200) {
        toast.update(Id, { render: "File Deleted Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        setProspectFileUploadName('');
      }
    }
    catch (e) {
      toast.update(Id, { render: "Error while Deleting the File !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  }
  let invoicefileDelete = async (fileName) => {
    const Id = toast.loading("Please wait...", {
    })
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    console.log(fileName);
    try {
      let res = await axios.post(`${window.baseUrl}Invoice/deleteData/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`, config);
      if (res.status === 200) {
        toast.update(Id, { render: "File Deleted Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        setInvoiceFileUploadsName('');
      }
    }
    catch (e) {
      toast.update(Id, { render: "Error while Deleting the File !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  }
  let POfileDelete = async (fileName) => {
    const Id = toast.loading("Please wait...", {
    })
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    console.log(fileName);
    try {
      let res = await axios.post(`${window.baseUrl}purchaseOrder/deleteData/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`, config);
      if (res.status === 200) {
        toast.update(Id, { render: "File Deleted Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        setFileName('');
      }
    }
    catch (e) {
      toast.update(Id, { render: "Error while Deleting the File !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  }
  let PaymentfileDelete = async (fileName) => {
    const Id = toast.loading("Please wait...", {
    })
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    console.log(fileName);
    try {
      let res = await axios.post(`${window.baseUrl}payment/deleteData/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`, config);
      if (res.status === 200) {
        toast.update(Id, { render: "File Deleted Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        setFileName('');
      }
    }
    catch (e) {
      toast.update(Id, { render: "Error while Deleting the File !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  }
  useEffect(() => {
    if (window.Id != null) {
      axios
        .get(`${window.baseUrl}postTraining/trainingDetails?reqSqnNumber=${seqNumber}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then((res) => {
          console.log(res);
        })
    }
  }, []);

  

  useEffect(() => {
    if (user_authority.includes(3) || user_authority.includes(5)) {
      setUser(localStorage.getItem('user_id') + '-' + localStorage.getItem('user_name'));
    }
    if (user_authority.includes(3)) {
      if (window.Manager === true) {
        setValue(window.tabIndx);
      }
    }
    if (window.Id !== null) {
      axios.get(`${window.baseUrl}requirement/getReq/` + window.Id,
        { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } }
      )
        .then((res) => {
          if (res.data != '') {
            if (res.data.deliverySpocId === '') {
              setDelivery_spoc('');
            }
            else {
              var dels = res.data.deliverySpocId + ',' + res.data.deliverySpocName;
              setDelivery_spoc(dels);
            }
            setReqTotalExpense(Number(res.data.totalExpense).toLocaleString("en-IN"));
            setDeliveryTotalExpense(Number(res.data.totalExpense));
            setCheckProspectSubmit(true);
            setupdateid(true);
            setFinnceStatus(res.data.financeStatus);
            setexpFormName(res.data.expForm);
            setLead_generation(res.data.leadstage);
            setMode_of_delivery(res.data.modeOfDelivery);
            setTotal_participant(res.data.noOfParticipants);
            setCustomer_name(res.data.customerName);
            setCustomerName(res.data.customerName);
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
            setUser(res.data.salesSpocId + "-" + res.data.salesSpocName);
            setReqLocation(res.data.location);
            setSeqNumber(res.data.reqSqnNumber);
            setSalesSpocId(res.data.salesSpocId);
            setCheckManagerConsent(res.data.managerConsent);
            setLoggedInDeliverySpocId(res.data.deliverySpocId);

            if (res.data.technology === "Others") {
              setFlagCheck(false);
            }
            axios.get(`${window.baseUrl}requirement/getDeliverySpocs/${res.data.deliverySpocId}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } })
              .then((response) => {
                setDeliverySpocList(response.data);
              })

            if (user_authority.includes(8) || user_authority.includes(10)) {
              setManagerConsent2(res.data.managerConsent2);
              setaprvrjct2(res.data.managerConsent2AprvRjct);
            }

            if ((user_authority.length === 1 && user_authority.includes(6)) || user_authority.includes(4)) {
              setPrecourseCode(res.data.coursecode);
              setPre_month(new Date(res.data.month));
              setDays(res.data.trainingDuration);
              setPrecourseName(res.data.coursename);
              setPreTotalParticipants(res.data.noOfParticipants);
              setPrelocation(res.data.location);
              axios({
                method: 'Post',
                url: `${window.baseUrl}postTraining/trainingDetails?reqSqnNumber=${res.data.reqSqnNumber}`,
                headers: {
                  'Authorization': `Bearer ${localStorage.getItem("token")}`,
                  'Content-Type': 'multipart/form-data'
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
                  setCheckStatus(true);
                  setReportsFileName(res.data.postTrainingReport);
                  setCertificatesFileName(res.data.certificate);
                })
            }

            fetch(`${window.baseUrl}customer/getContphoneConNameByCusName?customer_name=${res.data.customerName}&user_id=${localStorage.getItem("user_id")}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } })
              .then(res => res.json())
              .then(record => {
                let resetRecs = [];
                for (let i = 0; i < record.length; i++) {
                  let contactPersonDetails = [];
                  let obj = {};
                  obj.conPerName = record[i].contactPersonName;
                  obj.mobileNum = record[i].contactMobileNumber;
                  contactPersonDetails.push(obj);
                  let newRec = record[i];
                  newRec.contactPersonDetails = contactPersonDetails;
                  resetRecs.push(newRec);
                }
                setContactperson(resetRecs);
              });

          }
        })

      axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${1}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
        .then((res) => {
          if (res.data != '') {
            setReqRemarks(res.data.remarks);
          }
        })

      axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${2}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
        .then((res) => {
          if (res.data != '') {
            setPreConRemarks(res.data.remarks);
          }
        })

      axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${4}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
        .then((res) => {
          if (res.data != '') {
            setPoRemarks(res.data.remarks);
          }
        })

      axios.get(`${window.baseUrl}requirementremarks/findRemarks/${window.Id}/${5}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
        .then((res) => {
          if (res.data != '') {
            setInvoiceRemarks(res.data.remarks);
          }
        })

      axios.get(`${window.baseUrl}getDeliveryData/${window.Id}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } })
        .then((res) => {
          if (res.data != '') {
            setCheckDeliveryExpense("Update");
            setRowsData(res.data);
            setPropRowsData(res.data);
            setPropRowsData1([...res.data,...defaultRows]);
          }
        })
        
       

        axios.get(`${window.baseUrl}operations/getOperationsInfo?reqId=${window.Id}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } })
        .then((res) => {
          if(res.data !=''){
          setOpedata(res.data)
          calculateTotal(res.data);
          }
        })
      
      axios.get(`${window.baseUrl}getTrainingByReq/${window.Id}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } })
        .then((res) => {
          
          if (res.data != '') {
            setCheckQualifiedSubmit(true);
            setPre_month(new Date(res.data.month));
            setPrecourseCode(res.data.courseCode);
            setPrecourseName(res.data.courseName);
            setPrelocation(res.data.trainingLocation);
            setChecktechcall(res.data.techCall);
            settrainer_id(res.data.trainerId);
            setTrainerName(res.data.trainerName);
            setDays(res.data.numberOfTrainingDays);
            setPropTotalDays(res.data.numberOfTrainingDays);
        
            setPropTotalParticipants(res.data.totalParticipants);
            console.log(propTotalParticipants);
            
            setviewTrainer(res.data.profile);
            setCheckTraining("Update");
            setTechCallDate(res.data.techCallDate);
            setTrainerAvalilableDates(res.data.availableDates);
            setDownId(res.data.trainerId);
            
            setPreTotalParticipants(res.data.totalParticipants);
            axios.get(`${window.baseUrl}trainerdetails/get/${res.data.trainerId}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } })
              .then((res) => {
                console.log(res.data.profile);
                setviewTrainer(res.data.profile);
                setTrainerAbroad(Number(res.data.costingAbroad).toLocaleString("en-IN"));
                setTrainerIndia(Number(res.data.costingIndia).toLocaleString("en-IN"));
                setTrainerMobileNo(res.data.phone);
                if (res.data.type === "Vendor") {
                  setTrainerCompany(res.data.vendor[0].vendorCompName);
                }
                else if (res.data.type === "GKT") {
                  setTrainerCompany(res.data.type);
                }
                else {
                  setTrainerCompany(res.data.brand);
                }
              })
          }
        });

      axios.get(`${window.baseUrl}Flags/getFlag/req/${window.Id}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } })
        .then((res) => {
          if (res.data.flagId != null) {
            setCheckFlags("Update");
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
        });


      axios.get(`${window.baseUrl}proposal/findProposal/reqId/${window.Id}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } })
        .then(res => {
          if (res.data) {
            if (user_authority.includes(4) || user_authority.includes(6)) {
              sethide(true);
            }
            if (res.data.costPerDay > 0) {
              setCheckCostPerDay(true);
            }
            setCheckProposalSubmit(true);
            setCostPerDay(res.data.costPerDay);
            settotalOrderValue(res.data.totalOrderValue);
            setRemarketPercent(res.data.reMarketerPercent);
            setRemarketer(res.data.reMarketerValue);
            setContingencyPercent(res.data.contingencyPercent);
            setContingency(res.data.contingencyValue);
            axios.get(`${window.baseUrl}requirement/getReq/` + window.Id, { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } })
              .then((response) => {
                setSalesExpenses(res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense);
                setRevenue(res.data.totalOrderValue - (res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense));
                setGrossProfitPercent((res.data.totalOrderValue - (res.data.reMarketerValue + res.data.contingencyValue + response.data.totalExpense)) / res.data.totalOrderValue * 100);
              })
            setSalesExpenses(res.data.reMarketerValue + res.data.contingencyValue + reqTotalExpense);
            setGrossProfitPercent(res.data.grossProfitPercent);
            totalExpense = res.data.totalExpense;
            setPropRemarks(res.data.salesSpocRemarks)
            setPropManagerRemarks(res.data.salesManagerRemarks);
          }
        })


      axios.get(`${window.baseUrl}preClosure/get/reqId/${window.Id}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } })
        .then((res) => {
          if (res.data != '') {
            setCheckPreClosureSubmit(true);
            setFromdate(res.data.fromDate);
            setTodate(res.data.toDate);
            setZone(res.data.timeZone);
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
        })

      axios.get(`${window.baseUrl}purchaseOrder/getPO/reqId/${window.Id}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } })
        .then((res) => {
          if (res.data != '') {
            setCheckPoSubmit(true);
            setCheckPo("Update");
            setPoDate(res.data.poDate);
            setFileName(res.data.poDocName);
            setpo_values(Number(res.data.poValue));
            setpo_numbers(res.data.poNumber);
            setRequirementPoValue(Number(res.data.poValue).toLocaleString("en-IN"));
            setRequirementPoDate(res.data.poDate);
          }
        })

      axios.get(`${window.baseUrl}Invoice/getInvoice/reqId/${window.Id}`, { headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` } })
        .then((res) => {

          if (res.data != '') {
            setCheckInvoiceSubmit(false);
            setCheckInvoice("Update");
            setInvoiceValue(res.data.invValue);
            setInvoiceFileUploadsName(res.data.invDocName);
            setInvoiceNumber(res.data.invNumber);
            setInvoiceDate(res.data.invDate);
            setCheckPayment(true);
            setTentativePayment(res.data.tentativeOption);
            handleTentativePayment(res.data.invDate, res.data.tentativeOption);
            // setTentativePaymentDate(new Date(new Date(res.data.invoiceDate).getFullYear(),new Date(res.data.invoiceDate).getMonth(),new Date(res.data.invoiceDate).getDate()+Number(res.data.tentativeOption)).toLocaleDateString());
            if (user_authority.includes(8) || user_authority.includes(10)) {
              sethide(true);
            }
          }
        })
    }
  }, []);

  useEffect(() => {
    console.log("Updated propRowsData1:", propRowsData1); // Logs when the state updates
}, [propRowsData1]); // Runs whenever propRowsData1 changes


 

  const [state] = useState({
    open1: false,
    vertical: 'top',
    horizontal: 'center',
  });
  const navigate = useNavigate();
  const { vertical, horizontal } = state;
  useEffect(() => {
    fetch(`${window.baseUrl}requirement/getSalesSpocs`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(records => {
        setSale_spc(records);
      });
  }, []);
  useEffect(() => {
    axios
      .get(`${window.baseUrl}utility/get/DLVEXPHD`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        setDelexp(res.data);
        setDelexp1(res.data);
        if (delExp.length === 0) {
          res.data.map((c) => {
            delExp.push(c.value);
          })
        }
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  // useEffect(() => {
  //   axios
  //     .get(`${window.baseUrl}utility/get/DLVEXPHD`, {
  //       headers: {
  //         'Authorization': `Bearer ${localStorage.getItem("token")}`
  //       }
  //     })
  //     .then((res) => {
  //       setDelexp1(res.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, []);
  useEffect(() => {
    axios
      .get(`${window.baseUrl}utility/get/FOREX`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        setCur(res.data);
        if (curr.length == 0) {
          res.data.map((a) => {
            curr.push(a.value);
          })
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  useEffect(() => {
    axios
      .get(`${window.baseUrl}utility/get/COSTDESC`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      .then((res) => {
        setCostdes(res.data);
        if (costDes.length == 0) {
          res.data.map((b) => {
            costDes.push(b.value);
          })
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  useEffect(() => {
    axios
      .get(`${window.baseUrl}trainerdetails/getTrainers`, {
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
    fetch(`${window.baseUrl}user/get/userByRole/6,4`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(records => {
        setDel_spc(records);
      });
  }, []);
  useEffect(() => {
    fetch(`${window.baseUrl}utility/get/leadstg`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(records => {
        setLead_gen(records);
      });
  }, []);
  useEffect(() => {
    fetch(`${window.baseUrl}utility/get/modlvry`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(records => {
        setModl(records);
      });
  }, []);
  useEffect(() => {
    fetch(`${window.baseUrl}utility/get/company`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(records => {
        setcompany(records);
      });
  }, []);
  useEffect(() => {
    fetch(`${window.baseUrl}customer/getCustomersByCustomerName?created_by_id=${localStorage.getItem("user_id")}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(records => {
        setcustomer(records);
      });
  }, []);
  useEffect(() => {
    fetch(`${window.baseUrl}utility/get/TECH`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(records => {
        setTechnologys(records);
      });
  }, []);
  let updateHandleSubmit = () => async (e) => {
    let prospectFile = prospectFileUpload;
    e.preventDefault();
    const id = toast.loading("Please wait...", {
    })
    console.log("sales_spoc" + sales_spoc);
    if (sales_spoc.length > 0) {
      var salespc = sales_spoc.split(',');
      console.log("Salespc" + salespc);
      salesspcId = salespc[0];
      salesspcName = salespc[1];
      console.log(salesspcId + " " + salesspcName);
    }
    let reqremarks = JSON.stringify({
      userRoles: localStorage.getItem("user_authority"),
      remarks: reqRemarks,
      pageNo: 1
    });
    let prospectData = JSON.stringify({
      id: window.Id,
      leadstage: lead_generation,
      customerName: customerName,
      contactPersonName: contact_person_name,
      mobileNo: conPerMob,
      company: company,
      modeOfDelivery: mode_of_delivery,
      technology: technology,
      month: ((reqMonth.getFullYear()) + "/" + (reqMonth.getMonth() + 1)),
      coursecode: course_code,
      coursename: course_name,
      noOfParticipants: total_participant,
      trainingDuration: training_duration,
      financeStatus: financestatus,
      deliverySpocId: delspc[0],
      deliverySpocName: delspc[1],
      salesSpocId: salesspcId,
      salesSpocName: salesspcName,
      altTech: altTech,
      location: reqLocation,
      reqForm: prospectFileUploadName,
    })
    let reqFormData = new FormData();
    reqFormData.append("reqDoc", prospectFile);
    reqFormData.append("reqModel", prospectData);
    console.log(reqFormData);
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    try {
      if (company != '') {
        let res = await axios.post(`${window.baseUrl}requirement/updateRequirement`, reqFormData, config);
        axios({
          method: 'post',
          url: `${window.baseUrl}requirementremarks/storeRemarks?reqId=${window.Id}`,
          data: reqremarks,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        if (res.status === 200) {
          toast.update(id, { render: "Requirement Updated Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          await sleep(5000);
          navigate("/RequirementList")
        }
        else {
          toast.update(id, { render: "Error while updating Requirement !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        }
      }
      else {
        toast.update(id, { render: "Company not found !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
    }
    catch (err) {
      toast.update(id, { render: "Error while updating Requirement !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  }

  let handleSubmit = (newstate) => async (e) => {
    const id = toast.loading("Please wait...", {
    })
    setOpen(!open);
    e.preventDefault();
    if (sales_spoc.length > 0) {

      var salespc = sales_spoc.split(',');
      salesspcId = salespc[0];
      salesspcName = salespc[1];
    }
    let remarkData = JSON.stringify({
      userRoles: localStorage.getItem("user_authority"),
      remarks: reqRemarks,
      pageNo: 1
    });
    try {
      if (company !== '') {
        if (customerName.length > 0) {
          if (reqMonth != null) {
            const config = {
              headers: {
                'Content-Type': 'multipart/form-data',
                'Authorization': `Bearer ${localStorage.getItem("token")}`
              }
            }
            let body = JSON.stringify({
              leadstage: lead_generation,
              customerName: customerName,
              contactPersonName: contact_person_name,
              mobileNo: conPerMob,
              company: company,
              modeOfDelivery: mode_of_delivery,
              technology: technology,
              month: ((reqMonth.getFullYear()) + "/" + (reqMonth.getMonth() + 1)),
              coursecode: course_code,
              coursename: course_name,
              noOfParticipants: total_participant,
              trainingDuration: training_duration,
              deliverySpocId: delspc[0],
              deliverySpocName: delspc[1],
              salesSpocId: salesspcId,
              salesSpocName: salesspcName,
              altTech: altTech,
              location: reqLocation,
              reqForm: prospectFileUploadName,
            });
            let form = new FormData();
            form.append("reqModel", body);
            form.append("Remarks", remarkData);
            form.append("reqDoc", prospectFileUpload);
            let res = await axios.post(`${window.baseUrl}requirement/addRequirement`, form, config);
            if (res.status === 200) {
              toast.update(id, { render: "Requirement Created Successfully!! \nreference #:" + res.data.ReqSqn, type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
              await sleep(5000);
              navigate("/RequirementList")
            }
            else {
              toast.update(id, { render: "Error while creating Requirement !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
            }
          }
          else {
            toast.update(id, { render: "Enter the mandatory field  Customer name,Contact person,mobile number,Month to save the requirement. ", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          }
        }
        else {
          toast.update(id, { render: "Please enter the mandatory field  Customer name,Contact person,mobile number,Month and Company to save the requirement. ", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        }
      }
      else {
        toast.update(id, { render: "Please enter the mandatory field  Customer name,Contact person,Mobile number,Month and Company to save the requirement.", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
    }
    catch (err) {
      toast.update(id, { render: "Error while creating Requirement !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  };
  const technologyChange = (event) => {
    setFlagCheck(true);
    setAltTech("");
    setTechnology(event.target.value);
    if (event.target.value == "Others") {
      setFlagCheck(false);
      console.log(flag_check);
    }
  }
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  let total_exp = 0;
  const [delexp, setDelexp] = useState([]);
  const [delexp1, setDelexp1] = useState([]);
  const [delexp2,setDelexp2] = useState('');
  const [cur, setCur] = useState([]);
  const [costdes, setCostdes] = useState([]);
  // const[DeliverySpocId,setDeliverySpocId] = useState('');
  const [trainer_id, settrainer_id] = useState('');
  const [trainerName, setTrainerName] = useState("");
  const [ downId,setDownId] =useState('');
  const [trainerMobileNo,setTrainerMobileNo] = useState("");
  const [pre_month, setPre_month] = useState();
  const [precourseCode, setPrecourseCode] = useState("");
  const [precourseName, setPrecourseName] = useState("");
  const [checktechcall, setChecktechcall] = useState(false);
  const [prelocation, setPrelocation] = useState("");
  const [days, setDays] = useState("");
  const [checkAccom, setCheckAccom] = useState(false);
  const [checkTravel, setCheckTravel] = useState(false);
  const [checkPerDiem, setCheckPerDiem] = useState(false);
  const [checkLocalCharges, setChecklocalCharges] = useState(false);
  const [checkVisa, setCheckVisa] = useState(false);
  const [checkVenue, setCheckVenue] = useState(false);
  const [usd, setUsd] = useState(0);
  const [sgd, setSgd] = useState(0);
  const [eur, setEur] = useState(0);
  const [bufferUsd, setBufferUsd] = useState(0);
  const [bufferSgd, setBufferSgd] = useState(0);
  const [bufferEur, setBufferEur] = useState(0);
  const [trainerdata, setTrainerdata] = useState([]);
  const [preTotalParticipants, setPreTotalParticipants] = useState("");
  const [viewtrainer,setviewTrainer] = useState("");
  const [deliverySpoc, setDeliverySpoc] = useState('');
  const [deliverySpocList, setDeliverySpocList] = useState([]);
  const [preConRemarks, setPreConRemarks] = useState('');
  const [trainerAvalibalDates, setTrainerAvalilableDates] = useState('');
  let res;
  let res1;
  let res2;
  let value1;
  window.dict = {};
  const [deliveryExpenseHeadList, setDeliveryExpenseHeadList] = useState([]);
  function calculateExpense() {
    
    window.sum = 0;
    let delexphead = [];
    let totCalcExpense = 0;
    gridRef.current.api.forEachNode(function (rowNode, index) {
      delexphead.push(rowNode.data.deliveryExpenseHead);
      totCalcExpense += Number(rowNode.data.inrCost);
    });
    console.log("Tot Exp: " + totCalcExpense);
    setDeliveryExpenseHeadList(delexphead);
    window.sum = totCalcExpense.toLocaleString("en-IN");
    totalSum = totCalcExpense.toLocaleString("en-IN");
    document.getElementById("totalExpense").value = totCalcExpense.toLocaleString("en-IN");
  }
  function finalCheck() {
    console.log(deliveryExpenseHeadList);
    let flag = 0;
    if (checkTravel === true) {
      if (!(deliveryExpenseHeadList.includes("Travel", 0))) {
        flag += 1;
      }
    }
    if (checkAccom === true) {
      if (!(deliveryExpenseHeadList.includes("Accommodation", 0))) {
        flag += 1;
      }
    }
    if (checkPerDiem === true) {
      if (!(deliveryExpenseHeadList.includes("Perdiem", 0))) {
        flag += 1;
      }
    }
    if (checkLocalCharges === true) {
      if (!(deliveryExpenseHeadList.includes("Local Conve", 0))) {
        flag += 1;
      }
    }
    if (checkVisa === true) {
      if (!(deliveryExpenseHeadList.includes("visa", 0))) {
        flag += 1;
      }
    }
    if (checkVenue === true) {
      if (!(deliveryExpenseHeadList.includes("Venue", 0))) {
        flag += 1;
      }
    }
    return flag;
  }
 
  
   const handChange = (id) => {
    settrainer_id(id);
    axios.get(`${window.baseUrl}trainerdetails/get/${id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then((res) => {
        console.log(res.data);
        setTrainerMobileNo(res.data.phone);
        setTrainerAbroad(Number(res.data.costingAbroad).toLocaleString("en-IN"));
        setTrainerIndia(Number(res.data.costingIndia).toLocaleString("en-IN"));
        if (res.data.type === "Vendor") {
          setTrainerCompany(res.data.vendor[0].vendorCompName);
        }
        else if (res.data.type === "GKT") {
          setTrainerCompany(res.data.type);
        }
        else {
          setTrainerCompany(res.data.brand);
        }
      })
  }

  const [showCompanyDiv, setShowCompanyDiv] = useState(false);
  //const [inputFields, setInputFields] = useState([]);
  function handChange1(e) {
    console.log('Dropdown value changed');
    
    // Get the new value from the dropdown
    const selectedValue = e.target.value;
    
    
    // Set the new value to state
    setDelexp2(selectedValue);
    setShowCompanyDiv(true);
    // Make the POST request using the selected value
    axios.get(`${window.baseUrl}trainerdetails/get/${selectedValue}`, {
        headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
    })
    .then(response => {
        console.log('Response:', response.data);
        // Handle successful response here
        
    })
    .catch(error => {
        console.error('Error:', error);
        // Handle error here
    });
}

  function acTableRows(e) {
    if (e.target.checked) {
      const rowsInput = {
        deliveryExpenseHead: e.target.name,
        cost: '',
        currencyType: '',
        costDesc: '',
        pax: '',
        days: '',
        inrCost: '',
        reqId: window.Id
      }
      setRowsData([...rowsData, rowsInput])
      console.log(rowsInput);
      
    }
    else {
      for (let i = 0; i < rowsData.length; i++) {
        if (rowsData[i].deliveryExpenseHead == e.target.name) {
          deleteTableRows(i);
        }
       
      }
    }
  }
  let saveFlag = true;
  let count = 0;
  function addTableRows() {
    addDictToList();
    if (saveFlag) {
      const rowsInput = {
        deliveryExpenseHead: '',
        cost: '',
        currencyType: '',
        costDesc: '',
        pax: '',
        days: '',
        inrCost: '',
        reqId: window.Id
      }
      setRowsData([...rowsData, rowsInput])
      console.log(rowsData);
    }
  }
  // const deleteTableRows = (params) => {
  //   if (params.data.deliveryExpenseHead === "Travel") {
  //     setCheckTravel(false);
  //   }
  //   let rows = [];
  //   gridRef.current.api.forEachNode(function (rowNode, index) {
  //     if (index !== Number(params)) {
  //       rows.push(rowNode.data)
  //     }
      
  //   });
    
  //   setRowsData(rows);
    
  // }
  const deleteTableRows = (rowIndex) => {
    debugger;
    setRowsData(prevRows => {
      // Get the row to be deleted
      const rowToDelete = prevRows[rowIndex];
  
      // If the deleted row was "Travel", uncheck the toggle
      if (rowToDelete?.deliveryExpenseHead === "Travel") {
        setCheckTravel(false);
      }
  
      // Remove the row using filter
      return prevRows.filter((_, index) => index !== rowIndex);
    });
  };
  

  const preHandleChange = (index, evnt) => {
    const { name, value } = evnt.target;
    const rowsInput = [...rowsData];
    if (value === "per pax") {
      rowsInput[index]["pax"] = preTotalParticipants;
    }
    if (value === "per day") {
      rowsInput[index]["days"] = days;
    } if (value === "per hour") {
      rowsInput[index]["days"] = days;
    }
    if (value === "per pax per day") {
      rowsInput[index]["pax"] = preTotalParticipants;
      rowsInput[index]["days"] = days;
    }
    rowsInput[index][name] = value;
    setRowsData(rowsInput);
  }
  let submitPreConfirmation = async (e) => {
    const id = toast.loading("Please wait...", {
    })
    saveFlag = false;
    let flag = finalCheck();
    if (flag > 0) {
      toast.update(id, { render: "Please make sure all the predefined Expense heads are filled as per the selection!!", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
    else {
      let data1 = JSON.stringify({
        "reqId": window.Id,
        "travel": checkTravel,
        "accomodation": checkAccom,
        "perDiem": checkPerDiem,
        "localCharges": checkLocalCharges,
        "visa": checkVisa,
        "venue": checkVenue,
        "usd": usd,
        "sgd": sgd,
        "eur": eur,
        "buffUSD": bufferUsd,
        "buffSGD": bufferSgd,
        "buffEUR": bufferEur
      })
      if (deliverySpoc.length > 0) {
        let del = deliverySpoc.split(',');
        deliverySpocId = del[0];
        deliverySpocName = del[1]
      }
      let req = JSON.stringify({
        "id": window.Id,
        "deliverySpocId": deliverySpocId,
        "deliverySpocName": deliverySpocName,
        "totalExpense": totalSum !== undefined ? parseFloat(totalSum.toString().replace(/,/g, '')) : 0,
        'expForm': expFormName,
      });
     // let trainer = trainer_id.split(",");
      let data = JSON.stringify({
        "month": ((pre_month.getFullYear()) + "/" + (pre_month.getMonth() + 1)),
        "courseCode": precourseCode,
        "courseName": precourseName,
        "trainerName": trainerName,
        "techCall": checktechcall,
        "trainingLocation": prelocation,
        "numberOfTrainingDays": days,
        "reqId": window.Id,
        "trainerId": trainer_id,
        "totalParticipants": preTotalParticipants,
        "techCallDate": techCallDate,
        "availableDates": trainerAvalibalDates
      });
      let reqdata = JSON.stringify({
        "reqList": rowsData,
      })
      let formData = new FormData();
      formData.append("reqList", reqdata);
      formData.append("reqId", Number(window.Id));
      formData.append("req", req);
      formData.append('expForm', expForm)
      let form = new FormData();
      form.append("reqId", window.Id);
      form.append("totalExpense", totalSum !== undefined ? parseFloat(totalSum.toString().replace(/,/g, '')) : 0);
      // const con = {'Content-Type' :  'multipart/form-data'}
      try {
        const config = {
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem("token")}` }
        }
        const config1 = {
          headers: { 'Content-Type': 'multipart/form-data', 'Authorization': `Bearer ${localStorage.getItem("token")}` }
        }
        try {
          if (checkTraining === "Update") {
            console.log("CheckTraingInfo" + checkTraining);
            res = await axios.post(`${window.baseUrl}updateTrainingData/`, data, config);
          }
          else {
            res = await axios.post(`${window.baseUrl}postTraining/`, data, config);
          }
          if (checkFlags === "Update") {
            console.log("Sending Check flags" + checkFlags);
            res2 = await axios.post(`${window.baseUrl}Flags/updateFlags`, data1, config);
          }
          else {
            res2 = await axios.post(`${window.baseUrl}Flags/storeFlags`, data1, config);
          }
          if (checkDeliveryExpense === "Update") {
            console.log("checkDeliveryExpense" + checkDeliveryExpense);
            res1 = await axios.post(`${window.baseUrl}updateDeliveryData`, formData, config1);
          }
          else {
            res1 = await axios.post(`${window.baseUrl}postDeliveryData/`, formData, config1);
          }
          let reqremarks = {
            userRoles: localStorage.getItem("user_authority"),
            remarks: preConRemarks,
            pageNo: 2
          }
          let res4 = await axios.post(`${window.baseUrl}preConformation/emailNotify`, form, {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          });
          // let r = await axios(`${window.baseUrl}requirementremarks/storeRemarks?reqId=10`,reqremarks);     
          axios({
            method: 'post',
            url: `${window.baseUrl}requirementremarks/storeRemarks?reqId=${window.Id}`,
            data: reqremarks,
            headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
          })
        }
        catch (err) {
          toast.update(id, { render: "Error while uploading Delivery Expense !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        }
        if ((res.status && res1.status && res2.status) == 200) {
          toast.update(id, { render: "Delivery Expense Added Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          await sleep(3000);
          navigate("/RequirementList");
        }
        else {
          toast.update(id, { render: "Error while uploading Delivery Expense !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        }
      }
      catch (err) {
        toast.update(id, { render: "Error while uploading Delivery Expense !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        console.log(err);
      }
    }
  };

  const deliverySpocReassign = async(deliverySpoc) => {
    const id = toast.loading("Please wait...", {})
    

    if(deliverySpoc === ""){
      toast.update(id, { render: "Please select a deliverySpoc", type: "alert", isLoading: false, autoClose: true, closeButton: true });
      return;
    }
      let [delId,delName] = deliverySpoc.split(",");
 
 
      let formData = {
        "id" : window.Id,
        "deliverySpocId" : delId,
        "deliverySpocName" : delName
      }
      await axios.post(`${window.baseUrl}storeDeliverySpoc`,formData,{
        headers : {'Authorization': `Bearer ${localStorage.getItem("token")}`,
        'Content-Type': 'application/json'}
      })
      .then((res) => {
        if(res.status === 200){
          toast.update(id, { render: "DeliverySpoc Reassigned Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          sleep(3000);
          navigate("/RequirementList");
        }
      })
      .catch((err) => {
        toast.update(id, { render: "Error while Reassigning Delivery Spoc", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      })
  }


  for (let key in window.dict) {
    if (window.dict[key] != null) {
      total_exp = total_exp + window.dict[key];
    }
  }
  const [requirementList, setRequirementList] = useState([]);
  let valueDict = {};
  function addReq(key, value) {
    valueDict["reqId"] = window.Id
    valueDict[key] = value;
  }
  function addDictToList() {
    if (valueDict != '') {
      requirementList.push(valueDict);
    }
  }
  const [costPerDay, setCostPerDay] = useState(0);
  const [totalOrderValue, settotalOrderValue] = useState(0);
  const [remarketer, setRemarketer] = useState(0);
  const [remarketPercent, setRemarketPercent] = useState(0);
  const [contingencyPercent, setContingencyPercent] = useState(15);
  // const[totalExpense,setTotalExpense] = useState(0); 
  let totalExpense = window.sum;
  const [revenue, setRevenue] = useState(0);
  const [propTotalDays, setPropTotalDays] = useState("");
  const [propTotalParticipants, setPropTotalParticipants] = useState("");
  const [propUsd, setPropUsd] = useState("");
  const [propSgd, setPropSgd] = useState("");
  const [propEur, setPropEur] = useState("");
  const [propBuffUsd, setPropBuffUsd] = useState("");
  const [propBuffSgd, setPropBuffSgd] = useState("");
  const [propBuffEur, setPropBuffEur] = useState("");
  const [propTravel, setPropTravel] = useState("");
  const [propAccom, setPropAccom] = useState("");
  const [propPerdiem, setPropPerdiem] = useState("");
  const [propLocalCharges, setPropLocalCharges] = useState("");
  const [propVisa, setPropVisa] = useState("");
  const [propVenue, setPropVenue] = useState("");
  const [propRowsData, setPropRowsData] = useState([]);
  
  const [grossProfitPercent, setGrossProfitPercent] = useState(0);
  const [error, setError] = useState(false);
  const [propRemarks, setPropRemarks] = useState("");
  const [propManagerRemarks, setPropManagerRemarks] = useState("");
  const Summary_negoation = [{ name: 'Gross Profit', value: revenue },
  { name: 'Profit', value: grossProfitPercent + '%' },
  { name: 'Remarks', value: propRemarks !== '' ? propRemarks : 'none' },];
  const setCost = event => {
    setCostPerDay(event.target.value);
    settotalOrderValue(event.target.value * days);
    setContingency((event.target.value * days * contingencyPercent) / 100);
    setSalesExpenses(deliveryTotalExpense + ((event.target.value * days * contingencyPercent) / 100) + ((event.target.value * days * remarketPercent) / 100));
    setRevenue((event.target.value * days) - (deliveryTotalExpense + remarketer + ((event.target.value * days * contingencyPercent) / 100)));
    if (event.target.value > 0) {
      setGrossProfitPercent(((event.target.value * days) - (deliveryTotalExpense + remarketer + ((event.target.value * days * contingencyPercent) / 100))) / (event.target.value * days) * 100);
    }
    else {
      setGrossProfitPercent(0);
    }
  }
  const setremarket = event => {
    setRemarketPercent(event.target.value);
    setRemarketer(totalOrderValue * event.target.value / 100);
    setRevenue(totalOrderValue - (deliveryTotalExpense + (totalOrderValue * event.target.value / 100) + contingency));
    setGrossProfitPercent((totalOrderValue - (deliveryTotalExpense + (totalOrderValue * event.target.value / 100) + contingency)) / totalOrderValue * 100);
    setSalesExpenses(deliveryTotalExpense + contingency + totalOrderValue * event.target.value / 100)
  }
  const setContin = event => {
    setContingencyPercent(event.target.value);
    setContingency(totalOrderValue * event.target.value / 100);
    setRevenue(totalOrderValue - (deliveryTotalExpense + remarketer + (totalOrderValue * event.target.value / 100)));
    setGrossProfitPercent((totalOrderValue - (deliveryTotalExpense + remarketer + (totalOrderValue * event.target.value / 100))) / totalOrderValue * 100);
    setSalesExpenses(deliveryTotalExpense + remarketer + totalOrderValue * event.target.value / 100);
  }


  //04-07-2023 - vendor settlements
  let vendorsubmit = useCallback(async (e) => {

    //const id =toast.loading("please wait..",{})
    let data = e.data;
    let vendsettle = JSON.stringify({
      reqId: data.Id,
      deliveryExpenseHead: data.deliveryExpenseHead,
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
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    try {
      let res = await axios.post(`${window.baseUrl}vendorexpensehead/setVendorSettlement`, vendsettle, config);
      if (res.status === 200) {
        toast.update(id, { render: "vendor settlement", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        sleep(3000);
        navigate("/RequirementList");
      } else {
        toast.update(id, { render: "vendor error", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        sleep(3000);
        navigate("/RequirementList");
      }
    }
    catch (err) {
      toast.update(id, { render: "Error while adding vendor", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  })

  const onCellValueChanged = useCallback((event) => {
    console.log('onCellValueChanged :' + event.colDef.field + '=' + event.newvalue)
  })


  // 07-06-2023 - Proposal submission logic rework Start


  let propHandleSubmit = async (e, action) => {
    const id = toast.loading("Please wait...", {
    })
    let prop_data = JSON.stringify({
      reqId: window.Id,
      costPerDay: costPerDay,
      totalExpense: Number(reqTotalExpense.replace(/,/g, '')),
      totalOrderValue: totalOrderValue,
      reMarketerPercent: remarketPercent,
      reMarketerValue: remarketer,
      contingencyPercent: contingencyPercent,
      contingencyValue: contingency,
      gkRevenue: revenue,
      grossProfitPercent: grossProfitPercent.toFixed(2),
      salesSpocRemarks: propRemarks
    });
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    let boolSaveProposal = false;
    let sndMngrEml = "No";

    if (grossProfitPercent < 15) {
      if (user_authority.includes(3)) {
        toast.update(id, { render: "Gross profit to be greater than 15%", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      } else if (propRemarks.length == 0) {
        toast.update(id, { render: "Remarks Mandatory", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      } else {
        boolSaveProposal = true;
        if (action === 'save') sndMngrEml = 'Yes';
      }
    }
    if (grossProfitPercent >= 15 || boolSaveProposal) {
      try {
        let prop = await axios.post(`${window.baseUrl}proposal/addproposal?mgrEmltrgr=` + sndMngrEml, prop_data, config);
        console.log(prop);
        if (prop.status === 200) {
          if (boolSaveProposal && action === "save") {

            toast.update(id, { render: "Proposal sent for Manager Consent", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          } else if (boolSaveProposal && action === "rework") {

            let preClosureFormData1 = new FormData();
            preClosureFormData1.append("isReWork", true);
            preClosureFormData1.append("reqId", window.Id);
            preClosureFormData1.append("totalOrderValue", totalOrderValue);
            const config = {
              headers: {
                'Content-Type': 'multipart/form-data',
                'Authorization': `Bearer ${localStorage.getItem("token")}`
              }
            }
            try {

              let res = await axios.post(`${window.baseUrl}preClosure/reWork/emailNotify`, preClosureFormData1, config);
              if (res.status === 200) {
                toast.update(id, { render: "Mail Sent To Delivery Spoc", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
              }
              sleep(3000);
              navigate("/RequirementList");
            } catch (err) {
              toast.update(id, { render: "Error while uploading Proposal !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
            }
            toast.update(id, { render: "Proposal sent for Delivery Spoc", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          } else {
            toast.update(id, { render: "Proposal added successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          }
          sleep(3000);
          navigate("/RequirementList");
        }
      } catch (err) {
        toast.update(id, { render: "Error while uploading Proposal !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
    }

  }

  // 07-06-2023 - Proposal submission logic rework end...



  // 07-08-2023 re-writing  manager approval/rejection of proposal start
  let handleApproveReject = async (e, action) => {
    const id = toast.loading("Please wait...", {
    })
    console.log(propManagerRemarks)
    if (propManagerRemarks === null) {
      toast.update(id, { render: "Please enter remarks", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
    else {
      console.log(propManagerRemarks);

      let mgrConsentStstus = false;
      if (action === 'Approved') mgrConsentStstus = true;


      let form = new FormData();
      form.append('consentStatus', mgrConsentStstus);
      form.append('reqId', window.Id);
      form.append('remarks', propManagerRemarks);
      try {
        let app = await axios.post(`${window.baseUrl}requirement/action/consentStatus`, form, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        });
        if (app.status === 200) {
          toast.update(id, { render: "Proposal " + action + " successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          sleep(3000);
          navigate("/ConsentTable");
        }
      }
      catch (err) {
        toast.update(id, { render: "Error while updating the Proposal to " + action + ". \n Please try after sometime!!", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
    }
  }
  // 07-08-2023 re-writing  manager approval/rejection of proposal end

  //vendor po start

  const [vendorstname, setvendorstname] = useState('');
  const [vendorstpo, setvendorstpo] = useState('');
  const [vendorstdate, setvendorstdate] = useState('');
  const [vendorstvalue, setvendorstvalue] = useState('');
  const [vendorstexphds, setvendorstexphds] = useState('');
  const [vendorstpay, setvendorstpay] = useState('');
  const [vendorstfile, setvendorstfile] = useState('');
  const [vendoc, setvendoc] = useState('');

  let handlevendorPoSubmit = async (e) => {
    const id = toast.loading("Please wait...", {});
    e.preventDefault();
    let data = JSON.stringify({
      reqId: Number(window.Id),
      poVndName: vendorstname,
      VndPoNumber: vendorstpo,
      VndPoValue: vendorstvalue,
      VndPoExpenseHead: vendorstexphds,
      VndPoPaymentTerms: vendorstpay,
      VndPoDate: vendorstdate,
      VndPoDocName: vendorstfile
    });
    let vendorpostlFormData = new FormData();
    vendorpostlFormData.append("vendorPo", data);
    vendorpostlFormData.append("vndPoDoc", vendorstfile);
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    try {
      if (vendorstfile === null) {
        toast.update(id, { render: "file mand", type: "error", isLoading: false, autoClose: 3000, closeButton: true, theme: 'colored', progress: undefined });
      } else {
        let res = await axios.post(`${window.baseUrl}vendorpo/storePO`, vendorpostlFormData, config);
        if (res.status === 200) {
          toast.update(id, { render: "vendor po submitted", type: "success", isLoading: false, autoClose: 3000, closeButton: true, theme: 'colored', progress: undefined });
          sleep(3000);
          navigate("/RequirementList");
        }
      }
    }
    catch (err) {
      toast.update(id, { render: " Error while  creating vendor po.", type: "error", isLoading: false, autoClose: 3000, closeButton: true, theme: 'colored', progress: undefined });
    }
  }



  //req closure start
  const [po_numbers, setpo_numbers] = useState('');
  const [po_values, setpo_values] = useState('');
  const [file_uploads, setfile_uploads] = useState(null);
  const [fileName, setFileName] = useState('');
  const [poRemarks, setPoRemarks] = useState('');
  const [poDate, setPoDate] = useState('');
  const [payment_numbers, setpayment_numbers] = useState('');
  const [payment_amt, setpayment_amt] = useState('');
  const [totalpayamt, settotpayamt] = useState(0);
  const [paymentRemarks, setPaymentRemarks] = useState('');
  const [paymentfileName, setpaymentFileName] = useState('');
  const [paymentfile_uploads, setpaymentfile_uploads] = useState('');
  const [tentativepayment, settentativepayment] = useState('');
  const [payment_type, setpayment_type] = useState('');
  const [payment_ID, setpayment_ID] = useState('');
  const [updatepay, setupdatepay] = useState(false);

  //  const[fileupload,setfileupload]=useState([]);
  let windowrepo = "GKTSAGE_Repo/PO UPDATE"
  const [id, setId] = useState("");
  const uploadFile = event => {
    setfile_uploads(event.target.files[0]);
    setFileName(event.target.files[0].name);
  }
  const [prospectFileUpload, setProspectFileUpload] = useState(null);
  const [prospectFileUploadName, setProspectFileUploadName] = useState('');
  const uploadProspectFile = event => {
    setProspectFileUpload(event.target.files[0]);
    setProspectFileUploadName(event.target.files[0].name);
  }
  const uploadInvoiceFile = event => {
    setInvoiceFileUploads(event.target.files[0]);
    setInvoiceFileUploadsName(event.target.files[0].name);
    
  }
  const uploadpaymentFile = event => {
    setpaymentfile_uploads(event.target.files[0]);
    setpaymentFileName(event.target.files[0].name);
  }
  const [poDoc, setpoDoc] = useState([]);
  let handlePoSubmit = async (e) => {
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    let data = JSON.stringify({
      reqId: window.Id,
      poValue: Number(po_values.replace(/,/g, '')),
      poDocName: fileName,
      poNumber: po_numbers,
      poDate: poDate
    });
    if (file_uploads === null) {
      toast.update(id, { render: "Please upload new PO File", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
    else {
      try {
        const config = {
          headers: { 'Content-Type': 'multipart/form-data', 'Authorization': `Bearer ${localStorage.getItem("token")}` }
        }
        const formData = new FormData();
        formData.append("PO", data);
        formData.append("poDoc", file_uploads);

        let reqremarks = {
          userRoles: localStorage.getItem("user_authority"),
          remarks: poRemarks,
          pageNo: 4
        }
        let res = await axios.post(`${window.baseUrl}purchaseOrder/storePO`, formData, config);
        axios({
          method: 'post',
          url: `${window.baseUrl}requirementremarks/storeRemarks?reqId=${window.Id}`,
          data: reqremarks,
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        if (res.status == 200) {
          toast.update(id, { render: "Po Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          sleep(3000);
          window.location.reload(false);
        }
        else {
          toast.update(id, { render: "Some Error Occured", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        }
      }
      catch (err) {
        toast.update(id, { render: err.message, type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
    }
  };
  let handleInvoiceSubmit = async (e) => {
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    let data = JSON.stringify({
      reqId: window.Id,
      invValue: invoiceValue,
      invDocName: invoiceFileUploadsName,
      invNumber: invoiceNumber,
      invDate: invoiceDate,
      tentativeOption: tentativePayment,
    });
    if (invoiceFileUploads === null) {
      toast.update(id, { render: "Please upload new Invoice file", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
    else {
      try {
        const config = {
          headers: { 'Content-Type': 'multipart/form-data', 'Authorization': `Bearer ${localStorage.getItem("token")}` }
        }
        const formData = new FormData();
        formData.append("invoice", data);
        formData.append("invoiceDoc", invoiceFileUploads);
        let reqremarks = {
          userRoles: localStorage.getItem("user_authority"),
          remarks: invoiceRemarks,
          pageNo: 5
        }
        axios({
          method: 'post',
          url: `${window.baseUrl}requirementremarks/storeRemarks?reqId=${window.Id}`,
          data: reqremarks,
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        await axios.post(`${window.baseUrl}Invoice/storeInvoice`, formData, config)
          .then((res) => {
            if (res.status == 200) {
              setCheckInvoiceSubmit(false);
              toast.update(id, { render: "Invoice Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
              sleep(3000);
              window.location.reload(false);
            }
            else {
              toast.update(id, { render: "Some Error Occured", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
            }
          })
      }
      catch (err) {
        toast.update(id, { render: err.message, type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
    }
  };
  let handlepreclosureupdate = async (e) => {
    const id = toast.loading("Please wait...", {});
    e.preventDefault();

    let data = JSON.stringify({
      reqId: Number(window.Id),
      fromDate: fromdate,
      toDate: todate,
      noOfDays: days,
      noOfHours: hours,
      timings: timings,
      timeZone: zone,
      contactPerName: name,
      totalOrderValue: tov,
      preClosureDocName: preClosureDocName,
      podelay: podelay,
      venue: venue,
      mobileNo: number,
      salesSpocRemarks: preclosremarks,
      salesManagerRemarks: premanagerremarks,

    });
    let preClosureFormData = new FormData();
    preClosureFormData.append("preClosure", data);
    preClosureFormData.append("preClosureDoc", doc);

    // preClosureFormData2.append("totalOrderValue", totalOrderValue);

    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    try {
      if (preclosremarks.length == 0) {
        toast.update(id, { render: "Remarks Mandatory", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
      else {
        let res = await axios.post(`${window.baseUrl}preClosure/update/${window.Id}`, preClosureFormData, config);
        if (res.status === 200) {
          toast.update(id, { render: "PreClosure Updated Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          console.log("PoDelay --> " + podelay);


          let preClosureFormData2 = new FormData();
          preClosureFormData2.append("consentStatus", podelay);
          preClosureFormData2.append("reqId", window.Id);
          preClosureFormData2.append("remarks", preclosremarks); //   set the remarks provided by salesspoc during training confirmation.
          let res = await axios.post(`${window.baseUrl}requirement/action/setTrngConfMngrCnsnt`, preClosureFormData2, config);
          if (res.status === 200) {
            // if(user_authority.includes(3)){
            if (podelay.toString().toLowerCase() === "false") {
              let preClosureFormData3 = new FormData();
              preClosureFormData3.append("isReWork", false);
              preClosureFormData3.append("reqId", window.Id);
              preClosureFormData3.append("totalOrderValue", totalOrderValue);
              let res = await axios.post(`${window.baseUrl}preClosure/reWork/emailNotify`, preClosureFormData3, config);
              if (res.status === 200) {

                toast.update(id, { render: "PreClosure Submitted Successfully And Mail Sent To Operations", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
              } else {
                toast.update(id, { render: "PreClosure Updated Successfully!... ", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
              }
              navigate("/RequirementList");
            } else {
              toast.update(id, { render: "PreClosure Updated Successfully ", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
              navigate("/RequirementList");
            }

          } else {
            navigate("/RequirementList");
          }
        }
      }
    } catch (e) {
      toast.update(id, { render: "Error while Updating Preclosure !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  };
  const [preClosureDocName, setPreClosureDocName] = useState("");
  let handlepreclosuresubmit = async (e) => {
    const id = toast.loading("Please wait...", {})
    e.preventDefault();

    let data = JSON.stringify({
      reqId: Number(window.Id),
      fromDate: fromdate,
      toDate: todate,
      noOfDays: days,
      noOfHours: hours,
      timings: timings,
      timeZone: zone,
      contactPerName: name,
      totalOrderValue: tov,
      preClosureDocName: preClosureDocName,
      podelay: podelay,
      venue: venue,
      mobileNo: number,
      salesSpocRemarks: preclosremarks,
      salesManagerRemarks: premanagerremarks,

    });
    let preClosureFormData = new FormData();
    preClosureFormData.append("preClosure", data);
    preClosureFormData.append("preClosureDoc", doc);

    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    try {

      if (preclosremarks === null || preclosremarks === 'undefined') {
        toast.update(id, { render: "Remarks Mandatory", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
      else {
        let res = await axios.post(`${window.baseUrl}preClosure/storePreClosure`, preClosureFormData, config);
        if (res.status === 200) {
          console.log("PoDelay --> " + podelay);

          let preClosureFormData2 = new FormData();
          preClosureFormData2.append("consentStatus", podelay);
          preClosureFormData2.append("reqId", window.Id);
          preClosureFormData2.append("remarks", preclosremarks); //   set the remarks provided by salesspoc during training confirmation.
          let res = await axios.post(`${window.baseUrl}requirement/action/setTrngConfMngrCnsnt`, preClosureFormData2, config);
          if (res.status === 200) {
            if (podelay.toString().toLowerCase() === "false") {
              let preClosureFormData3 = new FormData();
              preClosureFormData3.append("isReWork", false);
              preClosureFormData3.append("reqId", window.Id);
              preClosureFormData3.append("totalOrderValue", totalOrderValue);
              let res = await axios.post(`${window.baseUrl}preClosure/reWork/emailNotify`, preClosureFormData3, config);
              if (res.status === 200) {
                toast.update(id, { render: "PreClosure Submitted Successfully And Mail Sent To Operations", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
              }
              else {
                toast.update(id, { render: "PreClosure Updated Successfully.", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
              }
              navigate("/RequirementList");
            }
            else {
              toast.update(id, { render: "PreClosure Sent For Manager Consent", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
              navigate("/RequirementList");
            }

          } else {
            navigate("/RequirementList");

          }
        }
      }
    } catch (e) {
      toast.update(id, { render: "Error while creating Preclosure !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  };

  //preclosure file delete
  let preclosurefileDelete = async (fileName) => {
    const Id = toast.loading("Please wait...", {
    })
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    console.log(fileName);
    try {
      let res = await axios.post(`${window.baseUrl}preClosure//deleteData/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`, config);
      if (res.status === 200) {
        toast.update(Id, { render: "File Deleted Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        setFileName('');
      }
    }
    catch (e) {
      toast.update(Id, { render: "Error while Deleting the File !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  }


  //preclosureapprove reject --start
  const [managerconsent2, setManagerConsent2] = useState();
  const [aprvrjct2, setaprvrjct2] = useState();
  const [premanagerremarks, setpremanagerremarks] = useState();

  let handleprecloseApproveReject = async (e, action) => {
    const id = toast.loading("Please wait...", {
    })

    if (premanagerremarks === null || premanagerremarks === "") {
      toast.update(id, { render: "Please enter remarks", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
    else {
      console.log(premanagerremarks);

      let mgrConsentStstus2 = 'Rejected';
      if (action === 'Approved') mgrConsentStstus2 = 'Approved';


      let form = new FormData();
      form.append('mgrAction', mgrConsentStstus2);
      form.append('reqId', window.Id);
      form.append('mgrRemarks', premanagerremarks);
      try {
        let app = await axios.post(`${window.baseUrl}requirement/action/aprvRjctTrngConfMngrCnsnt`, form, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        });
        if (app.status === 200) {
          toast.update(id, { render: "Preclosure " + action + " successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          sleep(3000);
          navigate("/ConsentTable");
        }
      }
      catch (err) {
        toast.update(id, { render: "Error while updating the Pre-Closure to " + action + ". \n Please try after sometime!!", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
    }
  }

  //preclosureapprove reject --End



  let handleCheckConfirm = async (e) => {
    confirmAlert({
      message: 'Are you sure to close the requirement -' + seqNumber,
      buttons: [
        {
          label: 'Yes',
          onClick: () => handlecloserequirementsubmit()
        },
        {
          label: 'Later',
          // onClick: () => alert('Click No')
        }
      ]
    });
  }
  let handlecloserequirementsubmit = async () => {
    // const id = toast.loading("please wait...",{})
    let data = JSON.stringify({
      reqId: Number(window.Id),
    });
    let closerequirementFormData = new FormData();
    // closerequirementFormData.append("reqClose",true);
    closerequirementFormData.append("reqId", window.Id);
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }
    try {
      let res = await axios.post(`${window.baseUrl}requirement/submit/isReqClose`, closerequirementFormData, config);
      if (res.status === 200) {
        setclosereqsubmit(false);
        toast.update(id, { render: "Requirement Closed Successfully.", type: " success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        // window.location.reload(false);
        navigate("/RequirementList");
      }
    } catch (e) {
      toast.update(id, { render: "Error While Closing The Requirement !", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  }
  let handlePaymentSubmit = async (e) => {
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    let data = JSON.stringify({
      reqId: Number(window.Id),
      amount: Number(payment_amt.replace(/,/g, '')),
      paymentDoc: paymentfileName,
      refNumber: payment_numbers,
      date: tentativepayment,
      partialorFullPay: payment_type,
    });
    try {
      const config = {
        headers: { 'Content-Type': 'multipart/form-data', 'Authorization': `Bearer ${localStorage.getItem("token")}` }
      }
      const formData = new FormData();
      formData.append("payment", data);
      formData.append("paymentDoc", paymentfile_uploads);

      let reqremarks = {
        userRoles: localStorage.getItem("user_authority"),
        remarks: paymentRemarks,
        pageNo: 4
      }
      let res = await axios.post(`${window.baseUrl}payment/storePayment`, formData, config);
      // let r = await axios(`${window.baseUrl}requirementremarks/storeRemarks?reqId=10`,reqremarks);
      axios({
        method: 'post',
        url: `${window.baseUrl}requirementremarks/storeRemarks?reqId=${window.Id}`,
        data: reqremarks,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
      if (res.status == 200) {
        toast.update(id, { render: "Payment Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        sleep(3000);
        navigate("/RequirementList");
        setpayshow(false);
        axios.get(`${window.baseUrl}payment/getPayment/reqId/${window.Id}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
          .then((res) => {
            if (res.data != '') {
              setbuttonvisible(res.data[0].partialorFullPay);
              setCheckPaymentStatus(false);
              let dataamt = 0;
              const totpay = res.data.map((e) => {
                dataamt = e.amount + dataamt;
              });
              console.log(dataamt
              );
              settotpayamt(dataamt);
              const rows = res.data.map((e) => { e.partialorFullPay == true ? e.partialorFullPay = "fullPay" : e.partialorFullPay = "partial"; return e });
              setpayRowData(rows);
            }
          }
          )
      }
      else {
        toast.update(id, { render: "Some Error Occured", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
    }
    catch (err) {
      toast.update(id, { render: err.message, type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  };
  let handlePaymentupdate = async (e) => {
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    let data = JSON.stringify({
      payment_id: payment_ID,
      reqId: Number(window.Id),
      amount: Number(payment_amt),
      paymentDoc: paymentfileName,
      refNumber: payment_numbers,
      date: tentativepayment,
      partialorFullPay: payment_type,
    });
    try {
      const config = {
        headers: { 'Content-Type': 'multipart/form-data', 'Authorization': `Bearer ${localStorage.getItem("token")}` }
      }
      const formData = new FormData();
      formData.append("payment", data);
      formData.append("paymentDoc", null);
      let reqremarks = {
        userRoles: localStorage.getItem("user_authority"),
        remarks: poRemarks,
        pageNo: 4
      }
      let res = await axios.post(`${window.baseUrl}payment/updatePayment`, formData, config);
      // let r = await axios(`${window.baseUrl}requirementremarks/storeRemarks?reqId=10`,reqremarks);
      axios({
        method: 'post',
        url: `${window.baseUrl}requirementremarks/storeRemarks?reqId=${window.Id}`,
        data: reqremarks,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      })
      if (res.status == 200) {
        toast.update(id, { render: "Payment Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        sleep(3000);
        navigate("/RequirementList");
        setpayshow(false);
        axios.get(`${window.baseUrl}payment/getPayment/reqId/${window.Id}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
          .then((res) => {
            if (res.data != '') {
              setbuttonvisible(res.data[0].partialorFullPay);
              setCheckPaymentStatus(false);
              let dataamt = 0;
              const totpay = res.data.map((e) => {
                dataamt = e.amount + dataamt;
              });
              console.log(dataamt
              );
              settotpayamt(dataamt);
              const rows = res.data.map((e) => { e.partialorFullPay == true ? e.partialorFullPay = "fullPay" : e.partialorFullPay = "partial"; return e });
              setpayRowData(rows);
            }
          }
          )
      }
      else {
        toast.update(id, { render: "Some Error Occured", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
    }
    catch (err) {
      toast.update(id, { render: err.message, type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  };

  // PRECONFIRMATION PAGE    
  const [curr, setCurr] = useState([]);
  const [costDes, setCostDes] = useState([]);
  const [delExp, setDelExp] = useState([]);
  const [trainerCompany, setTrainerCompany] = useState('');
  const [trainerIndia, setTrainerIndia] = useState(0);
  const [trainerAbroad, setTrainerAbroad] = useState(0);
  const [techCallDate, setTechCallDate] = useState();
  const summary_trainerdet = [{ name: 'Trainer Name', value: trainerName !== '' ? trainerName : 'select the trainer' },
  { name: 'India', value: trainerIndia },
  { name: 'Abroad', value: trainerAbroad }];
  useEffect(() => {
    // axios
    //   .get(`${window.baseUrl}utility/get/FOREX`, {
    //     headers: {
    //       'Authorization': `Bearer ${localStorage.getItem("token")}`
    //     }
    //   })
    //   .then((res) => {
    //     if (curr.length == 0) {
    //       res.data.map((a) => {
    //         curr.push(a.value);
    //       })
    //     }
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
    // axios
    //   .get(`${window.baseUrl}utility/get/COSTDESC`, {
    //     headers: {
    //       'Authorization': `Bearer ${localStorage.getItem("token")}`
    //     }
    //   })
    //   .then((res) => {
    //     if (costDes.length == 0) {
    //       res.data.map((b) => {
    //         costDes.push(b.value);
    //       })
    //     }
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
    // axios
    //   .get(`${window.baseUrl}utility/get/DLVEXPHD`, {
    //     headers: {
    //       'Authorization': `Bearer ${localStorage.getItem("token")}`
    //     }
    //   })
    //   .then((res) => {
    //     if (delExp.length === 0) {
    //       res.data.map((c) => {
    //         delExp.push(c.value);
    //       })
    //     }
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
  }, []);
  function currencyFormatter(params) {
    if (params.value == null) return '';
    return params.value.toLocaleString("en-IN");
  }
  //operation
  const defaultRows = [
    { deliveryExpenseHead:'Contingency'}, // Replace with your fields
    { deliveryExpenseHead:'ReMarketer'},
];

  const rowHeight = 40;
  const [columnDefs, setColumnDefs] = useState([
    { field: 'deliveryExpenseHead', filter: true, headerName: 'Delivery Expense', pinned: true, cellEditor: 'agSelectCellEditor', cellEditorParams: { values: delExp } },
    { field: 'cost', filter: true, headerName: 'Cost', valueFormatter: currencyFormatter },
    { field: 'currencyType', filter: true, headerName: 'Currency Type', cellEditor: 'agSelectCellEditor', cellEditorParams: { values: curr } },
    { field: 'costDesc', filter: true, headerName: 'Cost Desc', cellEditor: 'agSelectCellEditor', cellEditorParams: { values: costDes } },
    { field: 'pax', filter: true, headerName: 'Pax' },
    { field: 'days', filter: true, headerName: 'Hours/ Days' },
    {
      field: 'inrCost', filter: true, headerName: 'Total Cost -INR', valueGetter: (params) => {
        let deliveryExpenseHead = params.data.deliveryExpenseHead;
        let currency_type = params.data.currencyType;
        let cost = params.data.cost;
        let cost_des = params.data.costDesc;
        let pax = params.data.pax;
        let days = params.data.days;
        if (currency_type === "USD") {
          value1 = (cost * Number(document.getElementById("bufferUSD").value)).toFixed(2);
        }
        else if (currency_type === "SGD") {
          value1 = (cost * Number(document.getElementById("bufferSGD").value)).toFixed(2);
        }
        else if (currency_type === "EUR") {
          value1 = (cost * Number(document.getElementById("bufferEUR").value)).toFixed(2);
        }
        else if (currency_type === "INR") {
          value1 = cost;
        }
        
        if (cost_des === "per pax") {
          value1 = value1 * pax;
          window.dict[deliveryExpenseHead] = value1;

          params.data.inrCost = value1.toFixed(2);
          calculateExpense();
        }
        else if (cost_des === "per day") {
          value1 = value1 * days;
          window.dict[deliveryExpenseHead] = value1;

          params.data.inrCost = value1.toFixed(2);
          calculateExpense();
        }
        else if (cost_des === "per hour") {
          value1 = value1 * days;
          window.dict[deliveryExpenseHead] = value1;

          params.data.inrCost = value1.toFixed(2);
          calculateExpense();
        }
        else if (cost_des === "per pax per day") {
          value1 = value1 * pax * days;
          window.dict[deliveryExpenseHead] = value1;

          params.data.inrCost = value1.toFixed(2)
          calculateExpense();
        }
        else if (cost_des === "per training") {
          window.dict[deliveryExpenseHead] = value1;

          params.data.inrCost = value1;
          calculateExpense();
        }
        else if (cost_des === "per half day") {
          value1 = value1 * days;
          window.dict[deliveryExpenseHead] = value1;
 
          params.data.inrCost = value1.toFixed(2);
          calculateExpense();
        }
        return Number(params.data.inrCost).toLocaleString("en-IN");
      },
      editable: false
    },
    { field: 'totalValue', hide: "true", headerName: "TotalVal" },
    { field: 'Action', editable: false, hide: (user_authority.includes(3) || user_authority.includes(5)) ? true : false, cellRendererFramework: (params) => <div><DeleteForeverIcon onClick={e => deleteTableRows(params.node.rowIndex)} /></div> },
  ]);
  const defaultColDef = useMemo(() => { return { flex: 1, minWidth: 100, editable: true, resizable: true, wrapHeaderText: true, autoHeaderHeight: true, }; }, []);
  const gridRef = useRef();
  let totalSum = window.sum;
  const onRemoveSelected = useCallback(() => { const selectedData = gridRef.current.api.getSelectedRows(); }, []);
  const [propColumnDefs, setPropColumnDefs] = useState([
    { field: 'deliveryExpenseHead', filter: true, headerName: 'Delivery Expense', pinned: true, editable: false, width: 70 },
    { field: 'cost', filter: true, headerName: 'Cost', editable: false, valueFormatter: currencyFormatter, width: 60 },
    { field: 'currencyType', filter: true, headerName: 'Currency Type', editable: false },
    { field: 'costDesc', filter: true, headerName: 'Cost Desc', editable: false },
    { field: 'pax', filter: true, headerName: 'Pax', editable: false },
    { field: 'days', filter: true, headerName: 'Days', editable: false },
    { field: 'inrCost', filter: true, headerName: 'Total Cost', editable: false, valueFormatter: currencyFormatter },
  ]);
  const setCustomer = (selectedValue) => {
    setCustomerName(selectedValue);
  }

  // operation 
  // for Trainer Expense

  
 const [opedata,setOpedata] = useState([]);
 const [totalFinalExpense, setTotalFinalExpense] = useState(0);
 const[opegrosspercent,setOpegrosspercent] = useState('');
 const[opegppercent,setOpegppercent] = useState(0);
 const [opebutton,setOpebutton] = useState(0);
 const calculateTotal = (data) => {
  const total = data.reduce((sum, row) => sum + (parseFloat(row.overAllExpense) || 0), 0);
  setTotalFinalExpense(total);
};

  const [delColumnDefs,setDelColumnDef] = useState([
    {headerName:'Delivery Expense',field:'deliveryExpenseHead'},
    {headerName:'VENDOR',field:'vendor'},
    {headerName:'PO NUMBER',field:'poNumber'},
    {headerName:'PO VALUE',field:'poValue'},
    {headerName:'INVOICE NUMBER',field:'invoiceNumber'},
    {headerName:'INVOICE VALUE',field:'invoiceWithoutGST'},
    {headerName:'FINAL EXPENSE',field:'overAllExpense'}
  ])
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [trainerven,setTrainerven] = useState('');
  const [trainerid,setTrainerid] = useState();
  const[trainercost,setTrainercost] = useState('');
  const[trainerponum,setTrainerponum] = useState('');
  const[trainerpodate,setTrainerpodate] = useState('');
  const[trainerpovalue,setTrainerpovalue] = useState('');
  const[trainerinvoicenum,setTrainerinvoicenum] = useState('');
  const[trainerinvoicedate,setTrainerinvoicedate] = useState('')
  const[trainerinvoicegst,setTrainerinvoicegst] = useState('');
  const[trainerinvoicewogst,setTrainerinvoicewogst] = useState('');
  const[trainergstamt,setTrainergstamt] = useState('');
  const[trainergstpercent,setTrainergstpercent]= useState('')
  const[trainertdsamt,setTrainertdsamt] = useState('');
  const[trainertdspercent,setTrainertdspercent] = useState('10');
  const[trainerlocal,setTrainerlocal] = useState('');
  const[trainerperdiem,setTrainerperdiem] = useState('');
  const[trainerexpense,setTrainerexpense] = useState('');
  const[trainerpay,setTrainerpay] = useState('');
  const[trainerinvdate,setTrainerinvdate] = useState('');
  const[trainerpayterm,setTrainerpayterm] = useState('');
  const[trainerpaydue,setTrainerpaydue] = useState('');
  const[trainerpaystatus,setTrainerpaystatus] = useState('');
  const[trainerpayval,setTrainerpayval] = useState('');
  const[trainercheno,setTrainercheno] = useState('');
  const[trainernot,setTrainernot] = useState('');
  const[trainernotes,setTrainernotes] = useState('');
  const[smefile_uploads,setsmefile_uploads] = useState(null);
  const[smeFileName,setsmeFileName] = useState('');
  const[smefile_uploads1,setsmefile_uploads1] = useState(null);
  const[smeFileName1,setsmeFileName1] = useState('');
  
    const smeupload = event => {
    setsmefile_uploads(event.target.files[0]);
    setsmeFileName(event.target.files[0].name);
  }
 
   // for Travel Expense
  const[travelven,setTravelven] = useState('');
  const[travelid,setTravelid] = useState();
  const[travelponum,setTravelponum] = useState('');
  const[travelpodate,setTravelpodate] = useState('');
  const[travelpovalue,setTravelpovalue] = useState('');
  const[travelinvoicenum,setTravelinvoicenum] = useState('');
  const[travelinvoicedate,setTravelinvoicedate] = useState('');
  const[travelinvoicewogst,setTravelinvoicewogst] = useState('');
  const[travelgstamt,setTravelgstamt] = useState('');
  const[traveltdsamt,setTraveltdsamt] = useState('');
  const[travelsc,setTravelsc] = useState('');
  const[travelsgst,setTravelsgst] = useState('');
  const[travelgstpercent,setTravelgstpercent]= useState('')
  const[traveltdspercent,setTraveltdspercent] = useState('10');
  const[travelvisa,setTravelvisa] = useState('');
  const[travelcredit,setTravelcredit] = useState('');
  const[travelexpense,setTravelexpense] = useState('');
  const[travelinvdate,setTravelinvdate] = useState('');
  const[travelpayterm,setTravelpayterm] = useState('');
  const[travelpaydue,setTravelpaydue] = useState('');
  const[travelpaystatus,setTravelpaystatus] = useState('');
  const[travelpayval,setTravelpayval] = useState('');
  const[travelcheno,setTravelcheno] = useState('');
  const[travelnotes,setTravelnotes] = useState('');
  const[travelovalue,setTravelovalue] = useState('');
  const[travelfile_uploads,settravelfile_uploads] = useState(null);
  const[travelFileName,settravelFileName] = useState('');
  const[travelfile_uploads1,settravelfile_uploads1] = useState(null);
  const[travelFileName1,settravelFileName1] = useState('');
  
  const travelupload = event => {
    settravelfile_uploads(event.target.files[0]);
    settravelFileName(event.target.files[0].name);
  }
  //for Material expense
  const[matven,setMatven] = useState('');
  const[matid,setMatid] = useState();
  const[matval,setMatval] = useState('');
  const[matponum,setMatponum] = useState('');
  const[matpodate,setMatpodate] = useState('');
  const[matpovalue,setMatpovalue] = useState('');
  const[matinvoicenum,setmatinvoicenum] = useState('');
  const[matinvoicedate,setMatinvoicedate] = useState('');
  const[matinvoicewogst,setMatinvoicewogst] = useState('');
  const[matgstamt,setMatgstamt] = useState('');
  const[matgstamount,setMatgstamount] = useState('');
  const[mattdsamt,setMattdsamt] = useState('');
  const[matinvdate,setMatinvdate]=useState('');
  const[matexpense,setMatexpense] = useState('');
  const[matpayterm,setMatpayterm] = useState('');
  const[matpaydue,setMatpaydue] = useState('');
  const[matpaystatus,setMatpaystatus] = useState('');
  const[matpayval,setMatpayval] = useState('');
  const[matcheno,setMatcheno] = useState('');
  const[matnotes,setMatnotes] = useState('');
  const[matovalue,setMatovalue] = useState('');
  const[matfile_uploads,setmatfile_uploads] = useState(null);
  const[matFileName,setmatFileName] = useState('');
  const[matfile_uploads1,setmatfile_uploads1] = useState(null);
  const[matFileName1,setmatFileName1] = useState('');
  const matupload = event => {
    setmatfile_uploads(event.target.files[0]);
    setmatFileName(event.target.files[0].name);
  }
  //Accomdation expense
  const[accven,setAccven] = useState('');
  const [accid,setAccid] = useState();
  const[acctarif,setAcctarif] = useState('');
  const[accponum,setAccponum] = useState('');
  const[accpodate,setAccpodate] = useState('');
  const[accpovalue,setAccpovalue] = useState('');
  const[accinvoicenum,setAccinvoicenum] = useState('');
  const[accinvoicedate,setAccinvoicedate] = useState('');
  const[accinvoicewogst,setAccinvoicewogst] = useState('');
  const[accgstamt,setAccgstamt] = useState('');
  const[acctdsamt,setAcctdsamt] = useState('');
  const[accsc,setAccsc] = useState('');
  const[accsgst,setAccsgst] = useState('');
  const[acccredit,setAcccredit] = useState('');
  const[accexpense,setAccexpense] = useState('');
  const[accinvdate,setAccinvdate] = useState('');
  const[accpayterm,setAccpayterm] = useState('');
  const[accpaydue,setAccpaydue] = useState('');
  const[accpaystatus,setAccpaystatus] = useState('');
  const[accpayval,setAccpayval] = useState('');
  const[acccheno,setAcccheno] = useState('');
  const[accnotes,setAccnotes] = useState('');
  const[accovalue,setAccovalue] = useState('');
  const[accfile_uploads,setaccfile_uploads] = useState(null);
  const[accFileName,setaccFileName] = useState('');
  const[accfile_uploads1,setaccfile_uploads1] = useState(null);
  const[accFileName1,setaccFileName1] = useState('');
  const accupload = event => {
    setaccfile_uploads(event.target.files[0]);
    setaccFileName(event.target.files[0].name);
  }
  //lab cost
  const[labven,setLabven] = useState('');
  const[labid,setLabid] = useState();
  const[labponum,setLabponum] = useState('');
  const[labpodate,setLabpodate] = useState('');
  const[labpousd,setLabpousd] = useState('');
  const[labpoinr,setLabpoinr] = useState('');
  const[labinvoicenum,setLabinvoicenum] = useState('');
  const[labinvoicedate,setLabinvoicedate] = useState('');
  const[labinvoicewogst,setlabinvoicewogst] = useState('');
  const[labgstpercent,setLabgstpercent] = useState('');
  const[labtdspercent,setLabtdspercent] = useState('');
  const[labcr,setLabcr] = useState('');
  const[labgstamt,setLabgstamt] = useState('');
  const[labtdsamt,setLabtdsamt] = useState('');
  const[labinusd,setLabinusd] = useState('');
  const[labininr,setLabininr] = useState('');
  const[labexpense,setlabexpense] = useState('');
  const[labinvdate,setLabinvdate] = useState('');
  const[labpayterm,setLabpayterm] = useState('');
  const[labpaydue,setLabpaydue] = useState('');
  const[labcheno,setLabcheno] = useState('');
  const[labnotes,setTLabnotes] = useState('');
  const[labovalue,setLabovalue] = useState('');
  const[labfile_uploads,setlabfile_uploads] = useState(null);
  const[labFileName,setlabFileName] = useState('');
  const[labfile_uploads1,setlabfile_uploads1] = useState(null);
  const[labFileName1,setlabFileName1] = useState('');
  const labupload = event => {
    setlabfile_uploads(event.target.files[0]);
    setlabFileName(event.target.files[0].name);
  }
  //Vouchers
  const[vouven,setVouven] = useState('');
  const[vouid,setVouid] = useState();
  const[vouponum,setVouponum] = useState('');
  const[voupodate,setVoupodate] = useState('');
  const[voupousd,setVoupousd] = useState('');
  const[voupoinr,setVoupoinr] = useState('');
  const[vouinvoicenum,setVouinvoicenum] = useState('');
  const[vouinvoicedate,setVouinvoicedate] = useState('');
  const[vouinvoicewogst,setVouinvoicewogst] = useState('');
  const[vougstpercent,setVougstpercent] = useState('');
  const[voutdspercent,setVoutdspercent] = useState('');
  const[voucr,setVoucr] = useState('');
  const[vougstamt,setVougstamt] = useState('');
  const[voutdsamt,setVoutdsamt] = useState('');
  const[vouinusd,setVouinusd] = useState('');
  const[vouininr,setVouininr] = useState('');
  const[vouexpense,setVouexpense] = useState('');
  const[vouinvdate,setVouinvdate] = useState('');
  const[voupayterm,setVoupayterm] = useState('');
  const[voupaydue,setVoupaydue] = useState('');
  const[voucheno,setVoucheno] = useState('');
  const[vounotes,setVounotes] = useState('');
  const[vouovalue,setVouovalue] = useState('');
  const[voufile_uploads,setvoufile_uploads] = useState(null);
  const[vouFileName,setvouFileName] = useState('');
  const[voufile_uploads1,setvoufile_uploads1] = useState(null);
  const[vouFileName1,setvouFileName1] = useState('');
  const vouupload = event => {
    setvoufile_uploads(event.target.files[0]);
    setvouFileName(event.target.files[0].name);
  }
  //Venue
  const[venueven,setVenueven] = useState('');
  const[venueid,setVenueid] = useState();
  const[machinehire,setMachinehire] = useState('');
  const[machinecost,setMachinecost] = useState('');
  const[venueponum,setVenueponum] = useState('');
  const[venuepodate,setVenuepodate] = useState('');
  const[venuepovalue,setVenuepovalue] = useState('');
  const[venueinvoicenum,setVenueinvoicenum] = useState('');
  const[venueinvoicedate,setVenueinvoicedate] = useState('');
  const[venueinvoicewogst,setVenueinvoicewogst] = useState('');
  const[venueinvoicegst,setVenueinvoicegst] = useState('');
  const[venuegstamt,setVenuegstamt] = useState('');
  const[venuetdsamt,setVenuetdsamt] = useState('');
  const[venuegstpercent,setVenuegstpercent] = useState('');
  const[venuetdspercent,setVenuetdspercent] = useState('');
  const[venueexpense,setVenueexpense] = useState('');
  const[venueinvdate,setVenueinvdate] = useState('');
  const[venuepayterm,setVenuepayterm] = useState('');
  const[venuepaydue,setVenuepaydue] = useState('');
  const[venuefeb,setvenuefeb] = useState('');
  const[venuepaysts,setvenuepaysts] = useState('');
  const[venuepayval,setVenuepayval] = useState('');
  const[venuecheno,setVenuecheno] = useState('');
  const[venuenotes,setVenuenotes] = useState('');
  const[venueovalue,setVenueovalue] = useState('');
  const[venuefile_uploads,setvenuefile_uploads] = useState(null);
  const[venueFileName,setvenueFileName] = useState('');
  const[venuefile_uploads1,setvenuefile_uploads1] = useState(null);
  const[venueFileName1,setvenueFileName1] = useState('');
  const venueupload = event => {
    setvenuefile_uploads(event.target.files[0]);
    setvenueFileName(event.target.files[0].name);
  }
  //Contingency
  const[conid,setConid] = useState('');
  const[conven,setConven] = useState('');
  const[conpercent,setConpercent] = useState('');
  const[convalue,setConvalue] = useState('');
  
  //Royalty
  const[royaltyven,setRoyaltyven] = useState('');
  const[royalid,setroyalid] = useState();
  const[royaltyval,setRoyaltyval] = useState('');
  const[royaltyponum,setRoyaltyponum] = useState('');
  const[royaltypodate,setRoyaltypodate] = useState('');
  const[royaltypovalue,setRoyaltypovalue] = useState('');
  const[royaltyinvoicenum,setRoyaltyinvoicenum] = useState('');
  const[royaltyinvoicedate,setRoyaltyinvoicedate] = useState('');
  const[royaltyinvoicewogst,setRoyaltyinvoicewogst] = useState('');
  const[royalgstpercent,setRoyalgstpercent] = useState('');
  const[royaltdspercent,setRoyaltdspercent] = useState('');
  const[royaltygstamt,setRoyaltygstamt] = useState('');
  const[royaltytdsamt,setRoyaltytdsamt] = useState('');
  const[royaltyinusd,setRoyaltyinusd] = useState('');
  const[royaltyininr,setRoyaltyininr] = useState('');
  const[royalcr,setRoyalcr] = useState('');
  const[royaltyexpense,setRoyaltyexpense] = useState('');
  const[royaltyindate,setRoyaltyindate] = useState('');
  const[royaltypayterm,setRoyaltypayterm] = useState('');
  const[royaltypaydue,setRoyaltypaydue] = useState('');
  const[royaltypaystatus,setRoyaltypaystatus] = useState('');
  const[royalnotes,setRoyalnotes] = useState('');
  const[royalovalue,setRoyalovalue] = useState('');
  const[royaltyfile_uploads,setroyaltyfile_uploads] = useState(null);
  const[royaltyFileName,setroyaltyFileName] = useState('');
  const[royaltyfile_uploads1,setroyaltyfile_uploads1] = useState(null);
  const[royaltyFileName1,setroyaltyFileName1] = useState('');
  const royaltyupload = event => {
    setroyaltyfile_uploads(event.target.files[0]);
    setroyaltyFileName(event.target.files[0].name);
  }

  const[remven,setRemven] = useState('');
  const[remid,setRemid] = useState();
  const[remval,setRemval] = useState('');
  const[remponum,setRemponum] = useState('');
  const[rempodate,setRempodate] = useState('');
  const[rempovalue,setRempovalue] = useState('');
  const[reminvoicenum,setReminvoicenum] = useState('');
  const[reminvoicedate,setReminvoicedate] = useState('');
  const[reminvoicewogst,setReminvoicewogst] = useState('');
  const[remgstpercent,setRemgstpercent] = useState('');
  const[remtdspercent,setRemtdspercent] = useState('');
  const[remgstamt,setRemgstamt] = useState('');
  const[remtdsamt,setRemtdsamt] = useState('');
  const[reminusd,setReminusd] = useState('');
  const[remininr,setRemininr] = useState('');
  const[remcr,setRemcr] = useState('');
  const[remexpense,setRemexpense] = useState('');
  const[remindate,setRemindate] = useState('');
  const[rempayterm,setRempayterm] = useState('');
  const[rempaydue,setRempaydue] = useState('');
  const[rempaystatus,setRempaystatus] = useState('');
  const[remnotes,setRemnotes] = useState('');
  const[removalue,setRemovalue] = useState('');
  const[remfile_uploads,setRemfile_uploads] = useState(null);
  const[remFileName,setRemFileName] = useState('');
  const[remfile_uploads1,setRemfile_uploads1] = useState(null);
  const[remFileName1,setRemFileName1] = useState('');
  const remupload = event => {
    setRemfile_uploads(event.target.files[0]);
    setRemFileName(event.target.files[0].name);
  }

  //Using this invoice value in operation tab so it is defined at top of invoice tab
  const [invoiceValue, setInvoiceValue] = useState(0);
  
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const [year, month, day] = dateString.split("-");
    return `${day}-${month}-${year}`;
  };
  //sme calculation
  useEffect(() => {
    // Convert `trainerinvoicewogst` to a number to handle calculations
    const invoiceWoGST = parseFloat(trainerinvoicewogst) || 0;
    const gstPercentage = parseFloat(trainergstpercent) || 0;
    const tdsPercentage = parseFloat(trainertdspercent) || 0;
    // Calculate the GST amount
    const gstAmount = (invoiceWoGST * gstPercentage) / 100;
    const tdsAmount = (invoiceWoGST * tdsPercentage)/ 100;
    const localcon = parseFloat(trainerlocal) || 0;
    const trainerpd = parseFloat(trainerperdiem) || 0;
    const traineroe = parseFloat(trainerexpense) || 0;
     // Set the "Invoice With GST" as sum of base and GST
    const overallExp = (invoiceWoGST + gstAmount - tdsAmount + localcon +trainerpd +traineroe);
    const smeoexp = (invoiceWoGST + localcon +trainerpd +traineroe);
    console.log(localcon);
    
    setTrainerpay(overallExp);
    setTrainernot(smeoexp);
    setTrainerinvoicegst((invoiceWoGST + gstAmount));
    setTrainergstamt(gstAmount)
    setTrainertdsamt(tdsAmount);
  }, [trainerinvoicewogst, trainergstpercent,trainerlocal,trainerperdiem,trainerexpense]);
  //travel calculation
  useEffect(() => {
    const invoiceWoGST1 = parseFloat(travelinvoicewogst) || 0;
    const travelcharge = parseFloat(travelsc) || 0;
    const travelgst = parseFloat(travelsgst) || 0;
    const gstAmount1 = parseFloat(travelgstamt) ||0;
    const travelvs = parseFloat(travelvisa) ||0;
    const travelcna = parseFloat(travelcredit)||0;
    const overallExp1 = (invoiceWoGST1 + gstAmount1  + travelcharge +travelgst +travelvs - travelcna);
    const traoexp = (invoiceWoGST1 + travelcharge +travelgst +travelvs - travelcna)
    setTravelgstamt(gstAmount1);
    setTravelexpense(overallExp1);
    setTravelovalue(traoexp);
  }, [travelinvoicewogst,travelgstamt,travelsc,travelsgst,travelvisa,travelcredit]);
//acc calculation
useEffect(() => {
  const invoiceWoGST2 = parseFloat(accinvoicewogst) || 0;
  const gstAmount2 = parseFloat(accgstamt) ||0;
  const acccharge1 = parseFloat(accsc) || 0;
  const accgst1 = parseFloat(accsgst) || 0;
  const acccn = parseFloat(acccredit)||0;
  const overallExp2 = (invoiceWoGST2 + gstAmount2  + acccharge1 + accgst1 - acccn)
  const accoexp = (invoiceWoGST2  + acccharge1 + accgst1 - acccn)
  setAccexpense(overallExp2);
  setAccovalue(accoexp);
}, [accinvoicewogst,accgstamt,accsc,accsgst,acccredit,]);
//venue calculation
useEffect(() => {
  // Convert `trainerinvoicewogst` to a number to handle calculations
  const invoiceWoGST3 = parseFloat(venueinvoicewogst) || 0;
  const gstPercentage3 = parseFloat(venuegstpercent) || 0;
  const tdsPercentage3 = parseFloat(venuetdspercent) || 0;
  const foodexpb = parseFloat(venuefeb) || 0;
  // Calculate the GST amount
  const gstAmount3 = (invoiceWoGST3 * gstPercentage3) / 100;
  const tdsAmount3 = (invoiceWoGST3 * tdsPercentage3)/ 100;

   // Set the "Invoice With GST" as sum of base and GST
  const overallExp3 = (invoiceWoGST3 + gstAmount3 - tdsAmount3 + foodexpb)
  const venueoexp = (invoiceWoGST3 + foodexpb)
  setVenueinvoicegst((invoiceWoGST3 + gstAmount3))
  setVenueexpense(overallExp3);
  setVenuegstamt(gstAmount3);
  setVenuetdsamt(tdsAmount3);
  setVenueovalue(venueoexp);
}, [venueinvoicewogst,venuegstpercent,venuetdspercent,venuefeb]);
//lab calculation
useEffect(() => {
  // Parse inputs and default to 0 if invalid
  const invoiceWoGST4 = parseFloat(labinvoicewogst) || 0;
  const gstPercentage4 = parseFloat(labgstpercent) || 0;
  const tdsPercentage4 = parseFloat(labtdspercent) || 0;
  const labusdcost = parseFloat(labinusd) || 0;
  const labConversionRate = parseFloat(labcr) || 0;
  const labInrManual = parseFloat(labininr) || 0;

  // Calculate converted INR cost
  const labConvertedInr = labusdcost * labConversionRate;

  // Calculate GST and TDS amounts
  const gstAmount4 = (invoiceWoGST4 * gstPercentage4) / 100;
  const tdsAmount4 = (invoiceWoGST4 * tdsPercentage4) / 100;

  // Calculate final expenses
  const laboexp = invoiceWoGST4 + labInrManual; // Without GST and TDS
  const overallExp4 = invoiceWoGST4 + gstAmount4 - tdsAmount4 + labInrManual;

  // Update state
  setLabgstamt(gstAmount4);
  setLabtdsamt(tdsAmount4);
  setlabexpense(overallExp4);
  setLabovalue(laboexp);
  setLabininr(labConvertedInr.toFixed(2)); // Converted USD to INR
}, [labinvoicewogst, labgstpercent, labtdspercent, labinusd, labcr, labininr]);
//royalty calculation
useEffect(() => {
  // Convert `trainerinvoicewogst` to a number to handle calculations
  const invoiceWoGST5 = parseFloat(royaltyinvoicewogst) || 0;
  const gstPercentage5 = parseFloat(royalgstpercent) || 0;
  const tdsPercentage5 = parseFloat(royaltdspercent) || 0;
  const labusdcost1 = parseFloat(royaltyinusd) ||0;
  const labconver1 = parseFloat(royalcr)||0;
  const labinr1 = parseFloat(royaltyininr) ||0;

  // Calculate converted INR cost
  const labConvertedInr1 = labusdcost1 * labconver1;
  // Calculate the GST amount
  
  const gstAmount5 = (invoiceWoGST5 * gstPercentage5) / 100;
  const tdsAmount5 = (invoiceWoGST5 * tdsPercentage5)/ 100;

 // Calculate final expenses
 const royoexp = invoiceWoGST5 + labinr1; // Without GST and TDS
 const royoverallExp4 = invoiceWoGST5 + gstAmount5 - tdsAmount5 + labinr1;
 // Update state
  setRoyaltygstamt(gstAmount5);
  setRoyaltytdsamt(tdsAmount5);
  setRoyaltyininr(labConvertedInr1.toFixed(2));
  setRoyaltyexpense(royoverallExp4);
  setRoyalovalue(royoexp);
  
}, [royaltyinvoicewogst,royalgstpercent,royaltdspercent,royaltyinusd,royalcr,royaltyininr]);
//remarketer calculation
useEffect(() => {
  // Convert `trainerinvoicewogst` to a number to handle calculations
  const invoiceWoGST6 = parseFloat(reminvoicewogst) || 0;
  const gstPercentage6 = parseFloat(remgstpercent) || 0;
  const tdsPercentage6 = parseFloat(remtdspercent) || 0;
  const labusdcost2 = parseFloat(reminusd) ||0;
  const labconver2 = parseFloat(remcr)||0;
  const labinr2 = parseFloat(remininr) ||0;

  // Calculate converted INR cost
  const labConvertedInr2 = labusdcost2 * labconver2;
  // Calculate the GST amount
  
  const gstAmount6 = (invoiceWoGST6 * gstPercentage6) / 100;
  const tdsAmount6 = (invoiceWoGST6 * tdsPercentage6)/ 100;

 // Calculate final expenses
 const remoexp = invoiceWoGST6 + labinr2; // Without GST and TDS
 const removerallExp4 = invoiceWoGST6 + gstAmount6 - tdsAmount6 + labinr2;
 // Update state
  setRemgstamt(gstAmount6);
  setRemtdsamt(tdsAmount6);
  setRemininr(labConvertedInr2.toFixed(2));
  setRemexpense(removerallExp4);
  setRemovalue(remoexp);
  
}, [reminvoicewogst,remgstpercent,remtdspercent,reminusd,remcr,remininr]);
//voucher calculation
useEffect(() => {
  // Convert `trainerinvoicewogst` to a number to handle calculations
  const vouinwogst = parseFloat(vouinvoicewogst) || 0;
  const vougpercent = parseFloat(vougstpercent) || 0;
  const voutpersent = parseFloat(voutdspercent) || 0;
  const vouu = parseFloat(vouinusd) ||0;
  const vouconr = parseFloat(voucr)||0;
  const vouinr = parseFloat(vouininr) ||0;

  // Calculate converted INR cost
  const vouiainr =  vouu * vouconr  ;
  // Calculate the GST amount
  
  const vougamount = (vouinwogst * vougpercent) / 100;
  const voutamount = (vouinwogst * voutpersent)/ 100;

 // Calculate final expenses
 const vouexp = vouinwogst + vouinr; // Without GST and TDS
 const vouoverax = vouinwogst + vougamount - voutamount + vouinr;
 // Update state
  setVougstamt(vougamount);
  setVoutdsamt(voutamount);
  setVouininr(vouiainr.toFixed(2));
  setVouexpense(vouoverax);
  setVouovalue(vouexp);
  
}, [vouinvoicewogst,vougstpercent,voutdspercent,vouinusd,voucr,vouininr]);
//Contingency
useEffect(() => {
  
 const Conpercent = parseFloat(conpercent) || 0;
 const Coninvalue = parseFloat(invoiceValue) || 0;
 const Convalue = (Coninvalue*Conpercent ) / 100;
 setConvalue(Convalue);

}, [conpercent,invoiceValue]);
//Material
useEffect(() => {
  const matinvoiceWoGST1 = parseFloat(matinvoicewogst) || 0;
  const mattravelcharge = parseFloat(mattdsamt) || 0;
  const mattravelgst = parseFloat(matgstamount) || 0;
  const matoverallExp1 = (matinvoiceWoGST1  + mattravelgst - mattravelcharge);
  const mattraoexp = (matinvoiceWoGST1 + mattravelgst);
  setMatexpense(matoverallExp1);
  setMatgstamt(mattraoexp);
  setMatovalue(matinvoicewogst);
}, [matinvoicewogst,mattdsamt,matgstamount]);


useEffect(() => {
  
  const Congp = parseFloat(totalFinalExpense) || 0;
  const Coniv = parseFloat(invoiceValue) || 0;
  const Congpvalue = (Coniv -Congp )  ;
  const fgppercent = invoiceValue ? (Congpvalue / invoiceValue) * 100 : 0;
  
 //const fgppercent = ( Congpvalue/invoiceValue)*100 ;
  setOpegrosspercent(Congpvalue);
  setOpegppercent(fgppercent);
 }, [totalFinalExpense,invoiceValue]);

 const formattedExpense = Number(totalFinalExpense.toFixed(2)).toLocaleString();






  useEffect(() => {
    if (trainerinvdate && trainerpayterm) {
      const receiptDate = new Date(trainerinvdate);
      receiptDate.setDate(receiptDate.getDate() + parseInt(trainerpayterm, 10));
      setTrainerpaydue(receiptDate.toISOString().split("T")[0]);
    }
    if (travelinvdate && travelpayterm) {
      const receiptDate1 = new Date(travelinvdate);
      receiptDate1.setDate(receiptDate1.getDate() + parseInt(travelpayterm, 10));
      setTravelpaydue(receiptDate1.toISOString().split("T")[0]);
    }
    if (accinvdate && accpayterm) {
      const receiptDate2 = new Date(accinvdate);
      receiptDate2.setDate(receiptDate2.getDate() + parseInt(accpayterm, 10));
      setAccpaydue(receiptDate2.toISOString().split("T")[0]);
    }
    if (venueinvdate && venuepayterm) {
      const receiptDate3 = new Date(venueinvdate);
      receiptDate3.setDate(receiptDate3.getDate() + parseInt(venuepayterm, 10));
      setVenuepaydue(receiptDate3.toISOString().split("T")[0]);
    }
    if (labinvdate && labpayterm) {
      const receiptDate4 = new Date(labinvdate);
      receiptDate4.setDate(receiptDate4.getDate() + parseInt(labpayterm, 10));
      setLabpaydue(receiptDate4.toISOString().split("T")[0]);
    }
    if(matinvdate && matpayterm){
      const receiptDate6 = new Date(matinvdate);
      receiptDate6.setDate(receiptDate6.getDate() + parseInt(matpayterm, 10));
      setMatpaydue(receiptDate6.toISOString().split("T")[0]);

    }
    if (royaltyindate && royaltypayterm) {
      const receiptDate5 = new Date(royaltyindate);
      receiptDate5.setDate(receiptDate5.getDate() + parseInt(royaltypayterm, 10));
      setRoyaltypaydue(receiptDate5.toISOString().split("T")[0]);
    }
    if (remindate && rempayterm) {
      const receiptDate7 = new Date(remindate);
      receiptDate7.setDate(receiptDate7.getDate() + parseInt(rempayterm, 10));
      setRempaydue(receiptDate7.toISOString().split("T")[0]);
    }
    if (vouinvdate && voupayterm) {
      const receiptDate8 = new Date(vouinvdate);
      receiptDate8.setDate(receiptDate8.getDate() + parseInt(voupayterm, 10));
      setVoupaydue(receiptDate8.toISOString().split("T")[0]);
    }
  }, [trainerinvdate, trainerpayterm,travelinvdate,travelpayterm,accinvdate,accpayterm,venueinvdate,venuepayterm,labinvdate,labpayterm,royaltyindate,royaltypayterm,matinvdate,matpayterm,remindate,rempayterm,vouinvdate,voupayterm]);

  
  const onRowClicked = (event) => {
    setSelectedRowData(event.data);
    if(event?.data?.deliveryExpenseHead === "SME Cost"){
      setTrainerven("");
      setTrainerid("");
      setTrainercost("");
      setTrainerpodate("");
      setTrainerpovalue("");
      setTrainerponum("");
      setTrainerinvoicenum("");
      setTrainerinvoicedate("")
      setTrainerinvoicewogst("");
      setTrainerinvoicegst("");
      setTrainertdsamt("");
      setTrainergstamt("");
      setTrainergstpercent("");
      //setTrainertdspercent("");
      setTrainerlocal("");
      setTrainerperdiem("");
      setTrainerexpense("");
      setTrainerpay("")
      setTrainerinvdate("");
      setTrainerpayterm("");
      setTrainerpaydue("");
      setTrainerpaystatus("");
      setTrainerpayval("");
      setTrainercheno("");
      setTrainernot("");
      setTrainernotes("");
      setOpebutton(0);
      
    }
    if(event?.data?.deliveryExpenseHead === "Travel"){
      setTravelven("");
      setTravelid("");
      setTravelponum ("");
      setTravelpodate("");
      setTravelpovalue("");
      setTravelinvoicenum("");
      setTravelinvoicedate("");
      setTravelinvoicewogst("");
      setTravelgstamt("");
      setTraveltdsamt("");
      setTravelvisa("");
      setTravelcredit("");
      setTravelexpense("");
      setTravelsc("");
      setTravelsgst("");
      setTravelinvdate("");
      setTravelpayterm("");
      setTravelpaydue("");
      setTravelpaystatus("");
      setTravelpayval("");
      setTravelcheno("");
      setTravelovalue("");
      setTravelnotes("");
       setOpebutton(0);
    }
    if(event?.data?.deliveryExpenseHead === "Material"){
      setMatven("");
      setMatid("");
      setMatval ("");
      setMatponum("");
      setMatpodate("");
      setMatpovalue ("");
      setmatinvoicenum ("");
      setMatinvoicedate("");
      setMatinvoicewogst("");
      setMatgstamt ("");
      setMatgstamount("");
      setMattdsamt("");
      setMatexpense("");
      setMatpayterm("");
      setMatinvdate("");
      setMatpaydue("");
      setMatpaystatus ("");
      setMatpayval ("");
      setMatcheno("");
      setMatovalue("");
      setMatnotes("");
      setOpebutton(0);


    }
    if(event?.data?.deliveryExpenseHead === "Lab cost"){
      setLabid("");
      setLabven("");
      setLabponum("");
      setLabpodate("");
      setLabpousd("");
      setLabpoinr("");
      setLabinvoicenum("");
      setLabinvoicedate("");
      setlabinvoicewogst("");
      setLabgstamt("");
      setLabtdsamt("");
      setLabinusd("");
      setLabininr("");
      setlabexpense("");
      setLabinvdate("");
      setLabpayterm("");
      setLabpaydue("");
      setLabcheno("");
      setLabovalue("");
      setTLabnotes("");
      setOpebutton(0);
      
    }
    if(event?.data?.deliveryExpenseHead === "Vouchers"){
      setVouid("");
      setVouven("");
      setVouponum("");
      setVoupodate("");
      setVoupousd("");
      setVoupoinr("");
      setVouinvoicenum("");
      setVouinvoicedate("");
      setVouinvoicewogst("");
      setVougstamt("");
      setVoutdsamt("");
      setVougstpercent("");
      setVoutdspercent("");
      setVoucr("");
      setVouinusd("");
      setVouininr("");
      setVouexpense("");
      setVouinvdate("");
      setVoupayterm("");
      setVoupaydue("");
      setVoucheno("");
      setVouovalue("");
      setVounotes("");
      setOpebutton(0);
      
    }
    if(event?.data?.deliveryExpenseHead === "Venue"){
      setVenueid("");
      setVenueven("");
      setMachinehire("");
      setMachinecost("");
      setVenueponum("");
      setVenuepodate("");
      setVenuepovalue("");
      setVenueinvoicenum("");
      setVenueinvoicedate("");
      setVenueinvoicewogst("");
      setVenueinvoicegst("");
      setVenuegstamt("");
      setVenuetdsamt("");
      setVenueexpense("");
      setVenueinvdate("");
      setVenuepayterm("");
      setVenuepaydue("");
      setvenuefeb("");
      setvenuepaysts("");
      setVenuepayval("");
      setVenuecheno("");
      setVenueovalue("");
      setVenuenotes("");
      setOpebutton(0);
    }
    if(event?.data?.deliveryExpenseHead === "Accommodation"){
      setAccven("");
      setAccid("");
      setAcctarif("");
      setAccponum("");
      setAccpodate("");
      setAccpovalue("");
      setAccinvoicenum("");
      setAccinvoicedate("");
      setAccinvoicewogst("");
      setAccgstamt("");
      setAcctdsamt("");
      setAcccredit("");
      setAccexpense("");
      setAccinvdate("");
      setAccpayterm("");
      setAccpaydue("");
      setAccpaystatus("");
      setAccpayval("");
      setAcccheno("");
      setAccovalue("");
      setAccnotes("");
      setOpebutton(0);
      
    }
    if(event?.data?.deliveryExpenseHead === "Royalty"){
      setRoyaltyven("");
      setroyalid("");
      setRoyaltyval("");
      setRoyaltyponum("");
      setRoyaltypodate("");
      setRoyaltypovalue("");
      setRoyaltyinvoicenum("");
      setRoyaltyinvoicedate("");
      setRoyaltyinvoicewogst("");
      setRoyaltygstamt("");
      setRoyaltytdsamt("");
      setRoyaltyinusd("");
      setRoyaltyininr("");
      setRoyaltyexpense("");
      setRoyaltyindate("");
      setRoyaltypayterm("");
      setRoyaltypaydue("");
      setRoyaltypaystatus("");
      setRoyalovalue("");
      setRoyalovalue("");
      setOpebutton(0);
      
    }
    if(event?.data?.deliveryExpenseHead === "Contingency"){
      setConid("");
      setConven("");
      setConpercent("");
      setConvalue("");
      setOpebutton(0);
    }
    if(event?.data?.deliveryExpenseHead === "ReMarketer"){
      setRemven("");
      setRemid("");
      setRemval("");
      setRemponum("");
      setRempodate("");
      setRempovalue("");
      setReminvoicenum("");
      setReminvoicedate("");
      setReminvoicewogst("");
      setRemgstamt("");
      setRemtdsamt("");
      setReminusd("");
      setRemininr("");
      setRemcr("");
      setRemgstpercent("");
      setRemtdspercent("");
      setRemexpense("");
      setRemindate("");
      setRempayterm("");
      setRempaydue("");
      setRempaystatus("");
      setRemovalue("");
      setRemnotes("");
      setOpebutton(0);
      
    }
    };
    const onRowClicked1 = (event) => {
      setSelectedRowData(event.data);
      
      if(event?.data?.deliveryExpenseHead === "SME Cost"){
        setTrainerven(event.data.vendor);
        setTrainerid(event.data.id);
        setTrainercost(event.data.trainerCostPerDay);
        setTrainerpodate(event.data.poDate);
        setTrainerpovalue(event.data.poValue);
        setTrainerponum(event.data.poNumber);
        setTrainerinvoicenum(event.data.invoiceNumber);
        setTrainerinvoicedate(event.data.invoiceDate)
        setTrainerinvoicewogst(event.data.invoiceWithoutGST);
        setTrainerinvoicegst(event.data.invoiceWithGST);
        setTrainergstpercent(event.data.gstPercentage);
        setTrainertdspercent(event.data.tds10Percent);
        setTrainertdsamt(event.data.invoiceTDSAmount);
        setTrainergstamt(event.data.invoiceGSTAmount);
        setTrainerlocal(event.data.trainerLocalConveyance);
        setTrainerperdiem(event.data.trainerPerDiem);
        setTrainerexpense(event.data.trainerOtherExpenses);
        setTrainerpay(event.data.trainerFinalPayables)
        setTrainerinvdate(event.data.invoiceReceiptDate);
        setTrainerpayterm(event.data.paymentTerms);
        setTrainerpaydue(event.data.paymentDueDate);
        setTrainerpaystatus(event.data.paymentStatus);
        setTrainerpayval(event.data.paymentValue);
        setTrainercheno(event.data.chequeNumber);
        setTrainernot(event.data.overAllExpense);
        setTrainernotes(event.data.notes);
        setsmeFileName(event.data.fileName);
        setsmeFileName1(event.data.invFile);
       
      //   if(event.data.fileName){
      //   const files = event.data.fileName.split(',').map(file => file.trim());
      //   setsmeFileName(files[0]);
      //   setsmeFileName1(files[1]);
      //  }
        setOpebutton(1);
        console.log(selectedRowData);
        console.log("inside");
      }
      if(event?.data?.deliveryExpenseHead === "Travel"){
        setTravelven(event.data.vendor);
        setTravelid(event.data.id);
        setTravelponum (event.data.poNumber);
        setTravelpodate(event.data.poDate);
        setTravelpovalue(event.data.poValue);
        setTravelinvoicenum(event.data.invoiceNumber);
        setTravelinvoicedate(event.data.invoiceDate);
        setTravelinvoicewogst(event.data.invoiceWithoutGST);
        setTravelgstamt(event.data.invoiceGSTAmount);
        setTraveltdsamt(event.data.invoiceTDSAmount);
        setTravelsc(event.data.serviceCharge);
        setTravelsgst(event.data.serviceGst);
        setTravelvisa(event.data.travelVisaCharges);
        setTravelcredit(event.data.travelCreditNoteAmount);
        setTravelexpense(event.data.finalExpense);
        setTravelinvdate(event.data.invoiceReceiptDate);
        setTravelpayterm(event.data.paymentTerms);
        setTravelpaydue(event.data.paymentDueDate);
        setTravelpaystatus(event.data.paymentStatus);
        setTravelpayval(event.data.paymentValue);
        setTravelcheno(event.data.chequeNumber);
        setTravelovalue(event.data.overAllExpense);
        setTravelnotes(event.data.notes);
        settravelFileName(event.data.fileName);
        settravelFileName1(event.data.invFile);
         setOpebutton(1);
      }
      if(event?.data?.deliveryExpenseHead === "Material"){
        setMatven(event.data.vendor);
        setMatid(event.data.id);
        setMatval (event.data.quotationValue);
        setMatponum(event.data.poNumber);
        setMatpodate(event.data.poDate);
        setMatpovalue (event.data.poValue);
        setmatinvoicenum (event.data.invoiceNumber);
        setMatinvoicedate(event.data.invoiceDate);
        setMatinvoicewogst(event.data.invoiceWithoutGST);
        setMatgstamt (event.data.invoiceWithGST);
        setMatgstamount(event.data.invoiceGSTAmount);
        setMattdsamt(event.data.invoiceTDSAmount);
        setMatexpense(event.data.finalExpense);
        setMatpayterm(event.data.paymentTerms);
        setMatinvdate(event.data.invoiceReceiptDate);
        setMatpaydue(event.data.paymentDueDate);
        setMatpaystatus (event.data.paymentStatus);
        setMatpayval (event.data.paymentValue);
        setMatcheno(event.data.chequeNumber);
        setMatovalue(event.data.overAllExpense);
        setMatnotes(event.data.notes);
        setmatFileName(event.data.fileName);
        setmatFileName1(event.data.invFile);
         setOpebutton(1);
  

      }
      if(event?.data?.deliveryExpenseHead === "Lab cost"){
        setLabid(event.data.id);
        setLabven(event.data.vendor);
        setLabponum(event.data.poNumber);
        setLabpodate(event.data.poDate);
        setLabpousd(event.data.labPOInUSD);
        setLabpoinr(event.data.labPOInINR);
        setLabinvoicenum(event.data.invoiceNumber);
        setLabinvoicedate(event.data.invoiceDate);
        setlabinvoicewogst(event.data.invoiceWithoutGST);
        setLabgstamt(event.data.invoiceGSTAmount);
        setLabtdsamt(event.data.invoiceTDSAmount);
        setLabgstpercent(event.data.gstPercentage);
        setLabtdspercent(event.data.tds10Percent);
        setLabcr(event.data.convertionRate);
        setLabinusd(event.data.invoiceAmountUSD);
        setLabininr(event.data.invoiceAmountINR);
        setlabexpense(event.data.finalExpense);
        setLabinvdate(event.data.invoiceReceiptDate);
        setLabpayterm(event.data.paymentTerms);
        setLabpaydue(event.data.paymentDueDate);
        setLabcheno(event.data.chequeNumber);
        setLabovalue(event.data.overAllExpense);
        setTLabnotes(event.data.notes);
        setlabFileName(event.data.fileName);
        setlabFileName1(event.data.invFile);
         setOpebutton(1);
        
      }
      if(event?.data?.deliveryExpenseHead === "Vouchers"){
        setVouid(event.data.id);
        setVouven(event.data.vendor);
        setVouponum(event.data.poNumber);
        setVoupodate(event.data.poDate);
        setVoupousd(event.data.labPOInUSD);
        setVoupoinr(event.data.labPOInINR);
        setVouinvoicenum(event.data.invoiceNumber);
        setVouinvoicedate(event.data.invoiceDate);
        setVouinvoicewogst(event.data.invoiceWithoutGST);
        setVougstamt(event.data.invoiceGSTAmount);
        setVoutdsamt(event.data.invoiceTDSAmount);
        setVougstpercent(event.data.gstPercentage);
        setVoutdspercent(event.data.tds10Percent);
        setVoucr(event.data.convertionRate);
        setVouinusd(event.data.invoiceAmountUSD);
        setVouininr(event.data.invoiceAmountINR);
        setVouexpense(event.data.finalExpense);
        setVouinvdate(event.data.invoiceReceiptDate);
        setVoupayterm(event.data.paymentTerms);
        setVoupaydue(event.data.paymentDueDate);
        setVoucheno(event.data.chequeNumber);
        setVouovalue(event.data.overAllExpense);
        setVounotes(event.data.notes);
        setvouFileName(event.data.fileName);
        setvouFileName1(event.data.invFile);
        setOpebutton(1);
        
      }
      if(event?.data?.deliveryExpenseHead === "Venue"){
        setVenueid(event.data.id);
        setVenueven(event.data.vendor);
        setMachinehire(event.data.vendorOrMachineHiringCost);
        setMachinecost(event.data.venueOrMachineCostPerDayOrWeek);
        setVenueponum(event.data.poNumber);
        setVenuepodate(event.data.poDate);
        setVenuepovalue(event.data.poValue);
        setVenueinvoicenum(event.data.invoiceNumber);
        setVenueinvoicedate(event.data.invoiceDate);
        setVenueinvoicewogst(event.data.invoiceWithoutGST);
        setVenueinvoicegst(event.data.invoiceWithGST);
        setVenuegstpercent(event.data.gstPercentage);
        setVenuetdspercent(event.data.tds10Percent);
        setVenuegstamt(event.data.invoiceGSTAmount);
        setVenuetdsamt(event.data.invoiceTDSAmount);
        setVenueexpense(event.data.finalExpense);
        setVenueinvdate(event.data.invoiceReceiptDate);
        setVenuepayterm(event.data.paymentTerms);
        setVenuepaydue(event.data.paymentDueDate);
        setvenuefeb(event.data.venueFoodExpenseBill);
        setvenuepaysts(event.data.paymentStatus);
        setVenuepayval(event.data.paymentValue);
        setVenuecheno(event.data.chequeNumber);
        setVenueovalue(event.data.overAllExpense);
        setVenuenotes(event.data.notes);
        setvenueFileName(event.data.fileName);
        setvenueFileName1(event.data.invFile);
         setOpebutton(1);
      }
      if(event?.data?.deliveryExpenseHead === "Accommodation"){
        setAccven(event.data.vendor);
        setAccid(event.data.id);
        setAcctarif(event.data.accommodationTariff);
        setAccponum(event.data.poNumber);
        setAccpodate(event.data.poDate);
        setAccpovalue(event.data.poValue);
        setAccinvoicenum(event.data.invoiceNumber);
        setAccinvoicedate(event.data.invoiceDate);
        setAccinvoicewogst(event.data.invoiceWithoutGST);
        setAccgstamt(event.data.invoiceGSTAmount);
        setAcctdsamt(event.data.invoiceTDSAmount);
        setAcccredit(event.data.accommodationCreditNote);
        setAccexpense(event.data.finalExpense);
        setAccsc(event.data.serviceCharge);
        setAccsgst(event.data.serviceGst);
        setAccinvdate(event.data.invoiceReceiptDate);
        setAccpayterm(event.data.paymentTerms);
        setAccpaydue(event.data.paymentDueDate);
        setAccpaystatus(event.data.paymentStatus);
        setAccpayval(event.data.paymentValue);
        setAcccheno(event.data.chequeNumber);
        setAccovalue(event.data.overAllExpense);
        setAccnotes(event.data.notes);
        setaccFileName(event.data.fileName);
        setaccFileName1(event.data.invFile);
         setOpebutton(1);
        
      }
      if(event?.data?.deliveryExpenseHead === "Royalty"){
        setRoyaltyven(event.data.vendor);
        setroyalid(event.data.id);
        setRoyaltyval(event.data.quotationValue);
        setRoyaltyponum(event.data.poNumber);
        setRoyaltypodate(event.data.poDate);
        setRoyaltypovalue(event.data.poValue);
        setRoyaltyinvoicenum(event.data.invoiceNumber);
        setRoyaltyinvoicedate(event.data.invoiceDate);
        setRoyaltyinvoicewogst(event.data.invoiceWithoutGST);
        setRoyaltygstamt(event.data.invoiceGSTAmount);
        setRoyaltytdsamt(event.data.invoiceTDSAmount);
        setRoyaltyinusd(event.data.invoiceAmountUSD);
        setRoyaltyininr(event.data.invoiceAmountINR);
        setRoyalcr(event.data.convertionRate);
        setRoyalgstpercent(event.data.gstPercentage);
        setRoyaltdspercent(event.data.tds10Percent);
        setRoyaltyexpense(event.data.finalExpense);
        setRoyaltyindate(event.data.invoiceReceiptDate);
        setRoyaltypayterm(event.data.paymentTerms);
        setRoyaltypaydue(event.data.paymentDueDate);
        setRoyaltypaystatus(event.data. paymentStatus);
        setRoyalovalue(event.data.overAllExpense);
        setRoyalnotes(event.data.notes);
        setroyaltyFileName(event.data.fileName);
        setroyaltyFileName1(event.data.invFile);
        setOpebutton(1);
        
      }
      if(event?.data?.deliveryExpenseHead === "ReMarketer"){
        setRemven(event.data.vendor);
        setRemid(event.data.id);
        setRemval(event.data.quotationValue);
        setRemponum(event.data.poNumber);
        setRempodate(event.data.poDate);
        setRempovalue(event.data.poValue);
        setReminvoicenum(event.data.invoiceNumber);
        setReminvoicedate(event.data.invoiceDate);
        setReminvoicewogst(event.data.invoiceWithoutGST);
        setRemgstamt(event.data.invoiceGSTAmount);
        setRemtdsamt(event.data.invoiceTDSAmount);
        setReminusd(event.data.invoiceAmountUSD);
        setRemininr(event.data.invoiceAmountINR);
        setRemcr(event.data.convertionRate);
        setRemgstpercent(event.data.gstPercentage);
        setRemtdspercent(event.data.tds10Percent);
        setRemexpense(event.data.finalExpense);
        setRemindate(event.data.invoiceReceiptDate);
        setRempayterm(event.data.paymentTerms);
        setRempaydue(event.data.paymentDueDate);
        setRempaystatus(event.data. paymentStatus);
        setRemovalue(event.data.overAllExpense);
        setRemnotes(event.data.notes);
        setRemFileName(event.data.fileName);
        setRemFileName1(event.data.invFile);
        setOpebutton(1);
        
      }
      if(event?.data?.deliveryExpenseHead === "Contingency"){
        setConid(event.data.id);
        setConven(event.data.technology);
        setConpercent(event.data.contingency);
        setConvalue(event.data.overAllExpense);
        setOpebutton(1);
      }
    };
    

    

  // async function smeSubmit(e){
  //   e.preventDefault();
  //   let jsonData = {
  //     "reqId" :window.Id,
  //     "vendor": trainerven,
  //     "trainerCostPerDay" : trainercost,
  //     "poNumber":trainerponum,
  //     "poDate":trainerpodate,
  //     "poValue":trainerpovalue,
  //     "invoiceNumber":trainerinvoicenum,
  //     "invoiceDate": trainerinvoicedate,
  //     "invoiceWithGST":trainerinvoicegst,
  //     "invoiceWithoutGST":trainerinvoicewogst,
  //     "invoiceGSTAmount": trainergstamt,
  //     "invoiceTDSAmount": trainertdsamt,
  //     "trainerLocalConveyance": trainerlocal,
  //     "trainerPerDiem": trainerperdiem,
  //     "trainerOtherExpenses": trainerexpense,
  //     "finalExpense":trainerpay,
  //     "invoiceReceiptDate":trainerinvdate,
  //     "paymentTerms":trainerpayterm,
  //     "paymentDueDate":trainerpaydue,
  //     "paymentStatus":trainerpaystatus,
  //     "paymentValue":trainerpayval,
  //     "chequeNumber":trainercheno,
  //     "status":trainerstatus,
  //     "valueWithoutTax":trainervalwotax,
  //     "fileName":smeFileName,
  //     "deliveryExpenseHead":"SME Cost"
  // }

  //   const formData = new FormData();
  //   formData.append("operations",JSON.stringify(jsonData));
  //   formData.append("file",smefile_uploads);

  //   await axios.post(`${window.baseUrl}operations/storeDeliveryExpenseData`,formData,{headers:{
  //     'Authorization': `Bearer ${localStorage.getItem("token")}`,
  //     'Content-Type' : "multipart/form-data"
  //   }})
  //   .then(res => {
  //     toast.success("SME values saved sucessfully");

  //   })
  // }

  async function smeSubmit(e) {
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    // Validate input data here if necessary
    let jsonData = {
        "reqId": window.Id,
        "vendor": trainerven,
        "trainerCostPerDay": trainercost,
        "poNumber": trainerponum,
        "poDate": trainerpodate,
        "poValue": trainerpovalue,
        "invoiceNumber": trainerinvoicenum,
        "invoiceDate": trainerinvoicedate,
        "invoiceWithGST": trainerinvoicegst,
        "invoiceWithoutGST": trainerinvoicewogst,
        "gstPercentage" :trainergstpercent,
        "invoiceGSTAmount": trainergstamt,
        "tds10Percent":trainertdspercent,
        "invoiceTDSAmount": trainertdsamt,
        "trainerLocalConveyance": trainerlocal,
        "trainerPerDiem": trainerperdiem,
        "trainerOtherExpenses": trainerexpense,
        "trainerFinalPayables": trainerpay,
        "overAllExpense":trainernot,
        "notes" : trainernotes,
        "invoiceReceiptDate": trainerinvdate,
        "paymentTerms": trainerpayterm,
        "paymentDueDate": trainerpaydue,
        "paymentStatus": trainerpaystatus,
        "paymentValue": trainerpayval,
        "chequeNumber": trainercheno,
        "fileName": smeFileName,
        "deliveryExpenseHead": "SME Cost"
    };

    const formData = new FormData();
    formData.append("operations", JSON.stringify(jsonData));
    formData.append("file", smefile_uploads);

    try {
        // POST request
        await axios.post(`${window.baseUrl}operations/storeDeliveryExpenseData`, formData, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem("token")}`,
                'Content-Type': 'multipart/form-data'
            }
        });

        toast.update(id, { render: "Values Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        window.location.reload();
        const response = await axios.get(`${window.baseUrl}operations/getOperationsInfo`, {
          params: {
              reqId: window.Id
          },
          headers: {
              'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
      });
          console.log("GET response data:", response.data);
           setOpedata(response.data);
      
        
    } catch (error) {
        console.error("Error saving SME values:", error);
        toast.error("Failed to save SME values");
    }
}

  async function travelSubmit(e){
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    let jsonData = {
      "reqId": window.Id,
      "vendor": travelven,
      "poNumber":travelponum,
      "poDate":travelpodate,
      "poValue":travelpovalue,
      "invoiceNumber":travelinvoicenum,
      "invoiceDate": travelinvoicedate,
      "invoiceWithoutGST":travelinvoicewogst,
      "invoiceGSTAmount": travelgstamt,
      "gstPercentage":travelgstpercent,
      "tds10Percent":traveltdspercent,
      "invoiceTDSAmount": traveltdsamt,
      "serviceCharge" :travelsc,
      "serviceGst":travelsgst,
      "travelVisaCharges": travelvisa,
      "travelCreditNoteAmount": travelcredit,
      "finalExpense":travelexpense,
      "invoiceReceiptDate":travelinvdate,
      "paymentTerms":travelpayterm,
      "paymentDueDate":travelpaydue,
      "paymentStatus":travelpaystatus,
      "paymentValue":travelpayval,
      "chequeNumber":travelcheno,
      "overAllExpense":travelovalue,
      "notes" : travelnotes,
      "fileName":travelFileName,
      "deliveryExpenseHead":"Travel"
  }

  const formData = new FormData();
  formData.append("operations",JSON.stringify(jsonData));
  formData.append("file",travelfile_uploads);

  await axios.post(`${window.baseUrl}operations/storeDeliveryExpenseData`,formData,{headers:{
    'Authorization': `Bearer ${localStorage.getItem("token")}`,
    'Content-Type' : "multipart/form-data"
  }})
  .then(res => {
    toast.update(id, { render: "Values Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });

   
    window.location.reload();
  })
  }

  async function accSubmit(e){
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    let jsonData = {
      "reqId": window.Id,
      "vendor": accven,
      "accommodationTariff":acctarif,
      "poNumber":accponum,
      "poDate":accpodate,
      "poValue":accpovalue,
      "invoiceNumber":accinvoicenum,
      "invoiceDate": accinvoicedate,
      "invoiceWithoutGST":accinvoicewogst,
      "invoiceGSTAmount": accgstamt,
      "invoiceTDSAmount": acctdsamt,
      "serviceGst":accsgst,
      "serviceCharge":accsc,
      "travelVisaCharges": acccredit,
      "accommodationCreditNote": acccredit,
      "finalExpense":accexpense,
      "invoiceReceiptDate":accinvdate,
      "paymentTerms":accpayterm,
      "paymentDueDate":accpaydue,
      "paymentStatus":accpaystatus,
      "paymentValue":accpayval,
      "chequeNumber":acccheno,
      "overAllExpense":accovalue,
      "notes" : accnotes,
      "fileName":accFileName,
      "deliveryExpenseHead":"Accommodation"
  }

  const formData = new FormData();
  formData.append("operations",JSON.stringify(jsonData));
  formData.append("file",accfile_uploads);

  await axios.post(`${window.baseUrl}operations/storeDeliveryExpenseData`,formData,{headers:{
    'Authorization': `Bearer ${localStorage.getItem("token")}`,
    'Content-Type' : "multipart/form-data"
  }})
  .then(res => {
    toast.update(id, { render: "Values Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    window.location.reload();

  })
  }

  async function venueSubmit(e){
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    let jsonData = {
      "reqId": window.Id,
      "vendor": venueven,
      "vendorOrMachineHiringCost":machinehire,
      "venueOrMachineCostPerDayOrWeek":machinecost,
      "poNumber":venueponum,
      "poDate":venuepodate,
      "poValue":venuepovalue,
      "invoiceNumber":venueinvoicenum,
      "invoiceDate": venueinvoicedate,
      "invoiceWithoutGST":venueinvoicewogst,
      "invoiceWithGST":venueinvoicegst,
      "invoiceGSTAmount": venuegstamt,
      "invoiceTDSAmount": venuetdsamt,
      "gstPercentage":venuegstpercent,
      "tds10Percent":venuetdspercent,
      "travelVisaCharges": acccredit,
      "accommodationCreditNote": acccredit,
      "finalExpense":venueexpense,
      "invoiceReceiptDate":venueinvdate,
      "paymentTerms":venuepayterm,
      "paymentDueDate":venuepaydue,
      "venueFoodExpenseBill":venuefeb,
      "paymentStatus":venuepaysts,
      "paymentValue":venuepayval,
      "chequeNumber":venuecheno,
      "overAllExpense":venueovalue,
      "notes" : venuenotes,
      "fileName":venueFileName,
      "deliveryExpenseHead":"Venue"
  }

  const formData = new FormData();
  formData.append("operations",JSON.stringify(jsonData));
  formData.append("file",venuefile_uploads);

  await axios.post(`${window.baseUrl}operations/storeDeliveryExpenseData`,formData,{headers:{
    'Authorization': `Bearer ${localStorage.getItem("token")}`,
    'Content-Type' : "multipart/form-data"
  }})
  .then(res => {
    toast.update(id, { render: "Values Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    window.location.reload();

  })
  }

  async function matSubmit(e){
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    let jsonData = {
      "reqId": window.Id,
      "vendor": matven,
      "quotationValue": matval,
      "poNumber":matponum,
      "poDate":matpodate,
      "poValue":matpovalue,
      "invoiceNumber":matinvoicenum,
      "invoiceDate": matinvoicedate,
      "invoiceWithoutGST":matinvoicewogst,
      "invoiceWithGST": matgstamt,
      "invoiceGSTAmount":matgstamount,
      "invoiceTDSAmount": mattdsamt,
      "finalExpense":matexpense,
      "invoiceReceiptDate":matinvdate,
      "paymentTerms":matpayterm,
      "paymentDueDate":matpaydue,
      "paymentStatus":matpaystatus,
      "paymentValue":matpayval,
      "chequeNumber":matcheno,
      "overAllExpense":matovalue,
      "notes" : matnotes,
      "fileName":matFileName,
      "deliveryExpenseHead":"Material"
  }

  const formData = new FormData();
  formData.append("operations",JSON.stringify(jsonData));
  formData.append("file",matfile_uploads);

  await axios.post(`${window.baseUrl}operations/storeDeliveryExpenseData`,formData,{headers:{
    'Authorization': `Bearer ${localStorage.getItem("token")}`,
    'Content-Type' : "multipart/form-data"
  }})
  .then(res => {
    toast.update(id, { render: "Values Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    window.location.reload();

  })
  }

  async function labSubmit(e){
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    let jsonData = {
      "reqId": window.Id,
      "vendor": labven,
      "poNumber":labponum,
      "poDate":labpodate,
      "labPOInUSD":labpousd,
      "labPOInINR":labpoinr,
      "invoiceNumber":labinvoicenum,
      "invoiceDate": labinvoicedate,
      "invoiceWithoutGST":labinvoicewogst,
      "invoiceGSTAmount": labgstamt,
      "invoiceTDSAmount": labtdsamt,
      "invoiceAmountUSD":labinusd,
      "gstPercentage":labgstpercent,
      "tds10Percent":labtdspercent,
      "invoiceAmountINR":labininr,
      "convertionRate":labcr,
      "finalExpense":labexpense,
      "invoiceReceiptDate":labinvdate,
      "paymentTerms":labpayterm,
      "paymentDueDate":labpaydue,
      "chequeNumber":labcheno,
      "overAllExpense":labovalue,
      "notes" : labnotes,
      "fileName":labFileName,
      "deliveryExpenseHead":"Lab cost"
  }

  const formData = new FormData();
  formData.append("operations",JSON.stringify(jsonData));
  formData.append("file",labfile_uploads);

  await axios.post(`${window.baseUrl}operations/storeDeliveryExpenseData`,formData,{headers:{
    'Authorization': `Bearer ${localStorage.getItem("token")}`,
    'Content-Type' : "multipart/form-data"
  }})
  .then(res => {
    toast.update(id, { render: "Values Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    window.location.reload();

  })
  }

  async function vouSubmit(e){
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    let jsonData = {
      "reqId": window.Id,
      "vendor": vouven,
      "poNumber":vouponum,
      "poDate":voupodate,
      "labPOInUSD":voupousd,
      "labPOInINR":voupoinr,
      "invoiceNumber":vouinvoicenum,
      "invoiceDate": vouinvoicedate,
      "invoiceWithoutGST":vouinvoicewogst,
      "invoiceGSTAmount": vougstamt,
      "invoiceTDSAmount": voutdsamt,
      "invoiceAmountUSD":vouinusd,
      "gstPercentage":vougstpercent,
      "tds10Percent":voutdspercent,
      "invoiceAmountINR":vouininr,
      "convertionRate":voucr,
      "finalExpense":vouexpense,
      "invoiceReceiptDate":vouinvdate,
      "paymentTerms":voupayterm,
      "paymentDueDate":voupaydue,
      "chequeNumber":voucheno,
      "overAllExpense":vouovalue,
      "notes" : vounotes,
      "fileName":vouFileName,
      "deliveryExpenseHead":"Vouchers"
  }

  const formData = new FormData();
  formData.append("operations",JSON.stringify(jsonData));
  formData.append("file",voufile_uploads);

  await axios.post(`${window.baseUrl}operations/storeDeliveryExpenseData`,formData,{headers:{
    'Authorization': `Bearer ${localStorage.getItem("token")}`,
    'Content-Type' : "multipart/form-data"
  }})
  .then(res => {
    toast.update(id, { render: "Values Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    window.location.reload();

  })
  }

  async function roySubmit(e){
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    let jsonData = {
      "reqId": window.Id,
      "vendor": royaltyven,
      "quotationValue":royaltyval,
      "poNumber":royaltyponum,
      "poDate":royaltypodate,
      "poValue":royaltypovalue,
      "invoiceNumber":royaltyinvoicenum,
      "invoiceDate": royaltyinvoicedate,
      "invoiceWithoutGST":royaltyinvoicewogst,
      "invoiceGSTAmount": royaltygstamt,
      "invoiceTDSAmount": royaltytdsamt,
      "gstPercentage":royalgstpercent,
      "tds10Percent":royaltdspercent,
      "convertionRate":royalcr,
      "invoiceAmountUSD":royaltyinusd,
      "invoiceAmountINR":royaltyininr,
      "finalExpense":royaltyexpense,
      "invoiceReceiptDate":royaltyindate,
      "paymentTerms":royaltypayterm,
      "paymentDueDate":royaltypaydue,
      "paymentStatus":royaltypaystatus,
      "overAllExpense":royalovalue,
      "notes" : royalnotes,
      "fileName":royaltyFileName,
      "deliveryExpenseHead":"Royalty"
  }

  const formData = new FormData();
  formData.append("operations",JSON.stringify(jsonData));
  formData.append("file",royaltyfile_uploads);

  await axios.post(`${window.baseUrl}operations/storeDeliveryExpenseData`,formData,{headers:{
    'Authorization': `Bearer ${localStorage.getItem("token")}`,
    'Content-Type' : "multipart/form-data"
  }})
  .then(res => {
    toast.update(id, { render: "Values Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    window.location.reload();

  })
  }

  async function conSubmit(e){
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    
    let jsonData = {
      "reqId": window.Id,
      "technology":conven,
      "contingency": conpercent,
      "overAllExpense":convalue,
      "deliveryExpenseHead":"Contingency"
  }

  const formData = new FormData();
  formData.append("operations",JSON.stringify(jsonData));
 
  

  await axios.post(`${window.baseUrl}operations/storeDeliveryExpenseData`,formData,{headers:{
    'Authorization': `Bearer ${localStorage.getItem("token")}`,
    'Content-Type' : "multipart/form-data"
  }})
  .then(res => {
    toast.update(id, { render: "Values Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    //window.location.reload();

  })
  }

  async function remSubmit(e){
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    let jsonData = {
      "reqId": window.Id,
      "vendor": remven,
      "quotationValue":remval,
      "poNumber":remponum,
      "poDate":rempodate,
      "poValue":rempovalue,
      "invoiceNumber":reminvoicenum,
      "invoiceDate": reminvoicedate,
      "invoiceWithoutGST":reminvoicewogst,
      "invoiceGSTAmount": remgstamt,
      "invoiceTDSAmount": remtdsamt,
      "gstPercentage":remgstpercent,
      "tds10Percent":remtdspercent,
      "convertionRate":remcr,
      "invoiceAmountUSD":reminusd,
      "invoiceAmountINR":remininr,
      "finalExpense":remexpense,
      "invoiceReceiptDate":remindate,
      "paymentTerms":rempayterm,
      "paymentDueDate":rempaydue,
      "paymentStatus":rempaystatus,
      "overAllExpense":removalue,
      "notes" : remnotes,
      "fileName":remFileName,
      "deliveryExpenseHead":"ReMarketer"
  }

  const formData = new FormData();
  formData.append("operations",JSON.stringify(jsonData));
  formData.append("file",remfile_uploads);

  await axios.post(`${window.baseUrl}operations/storeDeliveryExpenseData`,formData,{headers:{
    'Authorization': `Bearer ${localStorage.getItem("token")}`,
    'Content-Type' : "multipart/form-data"
  }})
  .then(res => {
    toast.update(id, { render: "Values Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    window.location.reload();

  })
  }

  

  // async function smeupdate(e){
  //   e.preventDefault();
  //   let json = JSON.stringify({
  //      reqId : window.Id,
  //      id:trainerid,
  //     vendor :trainerven,
  //     poNumber : trainerponum,
  //     poDate : trainerpodate,
  //     invoiceNumber : trainerinvoicenum,
  //     invoiceDate : trainerinvoicedate,
  //     poValue : trainerpovalue,
  //     finalExpense : trainerexpense,
  //     invoiceWithoutGST : trainerinvoicewogst,
  //     invoiceWithGST : trainerinvoicegst,
  //     fileName: smeFileName,

  //   });
  //   let formData = new FormData();
  //   formData.append("operations",json);
  //   if(smefile_uploads){
  //   formData.append("file",smefile_uploads);
  //   }

  //   await axios.post(`${window.baseUrl}operations/updateDelvryExpData`,formData,{
  //     headers:{
  //       "Content-Type" : "multipart/form-data",
  //       'Authorization': `Bearer ${localStorage.getItem("token")}`
  //     }
  //   })
  //   toast.success("SME values saved successfully");
  //   window.location.reload();
  //   // .then(res =>{
  //   //   console.log(res);
  //   // })
  //   //window.location.reload();
  // }

  //operation update

  async function smeupdate(e) {
    const id = toast.loading("Please wait...", {
    })
    e.preventDefault();
    //let combinedFileName = [smeFileName, smeFileName1].filter(Boolean).join(", ");
    let json = JSON.stringify({
        reqId: window.Id,
        id: trainerid,
        vendor: trainerven,
        poNumber: trainerponum,
        poDate: trainerpodate,
        invoiceNumber: trainerinvoicenum,
        invoiceDate: trainerinvoicedate,
        poValue: trainerpovalue,
        finalExpense: trainerexpense,
        invoiceWithoutGST: trainerinvoicewogst,
        invoiceWithGST: trainerinvoicegst,
        paymentStatus: trainerpaystatus,
        trainerCostPerDay: trainercost,
        invoiceGSTAmount: trainergstamt,
        invoiceTDSAmount: trainertdsamt,
        gstPercentage :Number(trainergstpercent),
        tds10Percent :trainertdspercent,
        trainerLocalConveyance: trainerlocal,
        trainerPerDiem: trainerperdiem,
        trainerOtherExpenses: trainerexpense,
        trainerFinalPayables: trainerpay,
        invoiceReceiptDate: trainerinvdate,
        paymentTerms: trainerpayterm,
        paymentDueDate: trainerpaydue,
        paymentStatus: trainerpaystatus,
        paymentValue: trainerpayval,
        chequeNumber: trainercheno,
        overAllExpense:trainernot,
        notes : trainernotes,
        fileName:smeFileName,
        invFile:smeFileName1
        
            });

    let formData = new FormData();
    formData.append("operations", json);
    if (smefile_uploads) {
        formData.append("file", smefile_uploads);
    }
    if (smefile_uploads1) {
      formData.append("invFile", smefile_uploads1);
  }

    try {
        // POST request
        await axios.post(`${window.baseUrl}operations/updateDelvryExpData`, formData, {
            headers: {
                "Content-Type": "multipart/form-data",
                'Authorization': `Bearer ${localStorage.getItem("token")}`
            }
        });

        // Show toast notification
        toast.update(id, { render: "Values Updated Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });

      
       
        //Wait for toast to be visible, then reload
        setTimeout(() => {
            window.location.reload();
        }, 5000); // Adjust delay as needed (2000ms = 2 seconds)
        
    } catch (error) {
        console.error("Error updating SME values:", error.response ? error.response.data : error.message);
        toast.error("Failed to update SME values");
    }
}

//travel update function

async function travelupdate(e) {
  const id = toast.loading("Please wait...", {
  })
  e.preventDefault();
  //let combinedtravel = [travelFileName, travelFileName1].filter(Boolean).join(", ");
  
  let json = JSON.stringify({
   
      reqId: window.Id,
      id: travelid,
      vendor: travelven,
      poNumber: travelponum,
      poDate: travelpodate,
      invoiceNumber: travelinvoicenum,
      invoiceDate: travelinvoicedate,
      poValue: travelpovalue,
      finalExpense: travelexpense,
      invoiceWithoutGST: travelinvoicewogst,
      paymentStatus: travelpaystatus,
      invoiceGSTAmount: travelgstamt,
      invoiceTDSAmount: traveltdsamt,
      serviceCharge :travelsc,
      travelVisaCharges: travelvisa,
      travelCreditNoteAmount: travelcredit,
      finalExpense:travelexpense,
      invoiceReceiptDate:travelinvdate,
      paymentTerms:travelpayterm,
      paymentDueDate:travelpaydue,
      paymentStatus:travelpaystatus,
      paymentValue:travelpayval,
      chequeNumber:travelcheno,
      overAllExpense:travelovalue,
      notes : travelnotes,
      fileName:travelFileName,
      invFile:travelFileName1
  });

  let formData = new FormData();
  formData.append("operations", json);
  if (travelfile_uploads) {
      formData.append("file", travelfile_uploads);
  }
  if (travelfile_uploads1) {
    formData.append("invFile", travelfile_uploads1);
}

  try {
      // POST request
      await axios.post(`${window.baseUrl}operations/updateDelvryExpData`, formData, {
          headers: {
              "Content-Type": "multipart/form-data",
              'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
      });

      // Show toast notification
      toast.update(id, { render: "Values Updated Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });

    
     
      // Wait for toast to be visible, then reload
      setTimeout(() => {
          window.location.reload();
      }, 5000); // Adjust delay as needed (2000ms = 2 seconds)
      
  } catch (error) {
      console.error("Error updating SME values:", error.response ? error.response.data : error.message);
      toast.error("Failed to update SME values");
  }
}

//mat update function
async function matupdate(e) {
  const id = toast.loading("Please wait...", {
  })
  e.preventDefault();
  //let combinedmat = [matFileName, matFileName1].filter(Boolean).join(", ");
  let json = JSON.stringify({
      reqId: window.Id,
      id: matid,
      vendor: matid,
      poNumber: matponum,
      poDate: matpodate,
      invoiceNumber: matinvoicenum,
      invoiceDate: matinvoicedate,
      poValue: matpovalue,
      finalExpense: matexpense,
      invoiceWithoutGST: matinvoicewogst,
      paymentStatus: matpaystatus,
      quotationValue: matval,
      invoiceWithGST: matgstamt,
      invoiceGSTAmount:matgstamount,
      invoiceTDSAmount: mattdsamt,
      invoiceReceiptDate:matinvdate,
      paymentTerms:matpayterm,
      paymentDueDate:matpaydue,
      paymentValue:matpayval,
      chequeNumber:matcheno,
      overAllExpense:matovalue,
      notes : matnotes,
      fileName: matFileName,
      invFile:matFileName1
      
      
  });

  let formData = new FormData();
  formData.append("operations", json);
  if (matfile_uploads) {
      formData.append("file", matfile_uploads);
  }
  if (matfile_uploads1) {
    formData.append("invFile", matfile_uploads1);
}

  try {
      // POST request
      await axios.post(`${window.baseUrl}operations/updateDelvryExpData`, formData, {
          headers: {
              "Content-Type": "multipart/form-data",
              'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
      });

      // Show toast notification
      toast.update(id, { render: "Values Updated Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });

    
     
      // Wait for toast to be visible, then reload
      setTimeout(() => {
          window.location.reload();
      }, 5000); // Adjust delay as needed (2000ms = 2 seconds)
      
  } catch (error) {
      console.error("Error updating SME values:", error.response ? error.response.data : error.message);
      toast.error("Failed to update SME values");
  }
}

//acc update function
async function accupdate(e) {
  const id = toast.loading("Please wait...", {
  })
  e.preventDefault();
  //let combinedacc = [accFileName, accFileName1].filter(Boolean).join(", ");
  let json = JSON.stringify({
      reqId: window.Id,
      id: accid,
      vendor: accven,
      poNumber: accponum,
      poDate: accpodate,
      invoiceNumber: accinvoicenum,
      invoiceDate: accinvoicedate,
      poValue: accpovalue,
      finalExpense: accexpense,
      invoiceWithoutGST: accinvoicewogst,
      paymentStatus: accpaystatus,
      accommodationTariff:acctarif,
      invoiceGSTAmount: accgstamt,
      invoiceTDSAmount: acctdsamt,
      travelVisaCharges: acccredit,
      accommodationCreditNote: acccredit,
      invoiceReceiptDate:accinvdate,
      paymentTerms:accpayterm,
      paymentDueDate:accpaydue,
      paymentValue:accpayval,
      chequeNumber:acccheno,
      overAllExpense:accovalue,
      notes : accnotes,
      fileName: accFileName,
      invFile:accFileName1

  });

  let formData = new FormData();
  formData.append("operations", json);
  if (accfile_uploads) {
      formData.append("file", accfile_uploads);
  }
  if (accfile_uploads1) {
    formData.append("invFile", accfile_uploads1);
}

  try {
      // POST request
      await axios.post(`${window.baseUrl}operations/updateDelvryExpData`, formData, {
          headers: {
              "Content-Type": "multipart/form-data",
              'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
      });

      // Show toast notification
      toast.update(id, { render: "Values Updated Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });

    
     
      // Wait for toast to be visible, then reload
      setTimeout(() => {
          window.location.reload();
      }, 5000); // Adjust delay as needed (2000ms = 2 seconds)
      
  } catch (error) {
      console.error("Error updating SME values:", error.response ? error.response.data : error.message);
      toast.error("Failed to update SME values");
  }
}

//lab
async function labupdate(e) {
  const id = toast.loading("Please wait...", {
  })
  e.preventDefault();
  //let combinedlab = [labFileName, labFileName1].filter(Boolean).join(", ");
  let json = JSON.stringify({
      reqId: window.Id,
      id: labid,
      vendor: labven,
      poNumber: labponum,
      poDate: labpodate,
      invoiceNumber: labinvoicenum,
      invoiceDate: labinvoicedate,
      finalExpense: labexpense,
      invoiceWithoutGST: labinvoicewogst,
      labPOInUSD:labpousd,
      labPOInINR:labpoinr,
      invoiceGSTAmount: labgstamt,
      invoiceTDSAmount: labtdsamt,
      invoiceAmountUSD:labinusd,
      invoiceAmountINR:labininr,
      finalExpense:labexpense,
      invoiceReceiptDate:labinvdate,
      paymentTerms:labpayterm,
      paymentDueDate:labpaydue,
      chequeNumber:labcheno,
      overAllExpense:labovalue,
      notes : labnotes,
      fileName: labFileName,
      invFile:labFileName1
  });

  let formData = new FormData();
  formData.append("operations", json);
  if (labfile_uploads) {
      formData.append("file", labfile_uploads);
  }
  if (labfile_uploads1) {
    formData.append("invFile", labfile_uploads1);
}


  try {
      // POST request
      await axios.post(`${window.baseUrl}operations/updateDelvryExpData`, formData, {
          headers: {
              "Content-Type": "multipart/form-data",
              'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
      });

      // Show toast notification
      toast.update(id, { render: "Values Updated Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });

    
     
      // Wait for toast to be visible, then reload
      setTimeout(() => {
          // window.location.reload();
      }, 5000); // Adjust delay as needed (2000ms = 2 seconds)
      
  } catch (error) {
      console.error("Error updating SME values:", error.response ? error.response.data : error.message);
      toast.error("Failed to update SME values");
  }
}

//voucher
async function vouupdate(e) {
  const id = toast.loading("Please wait...", {
  })
  e.preventDefault();
  //let combinedlab = [labFileName, labFileName1].filter(Boolean).join(", ");
  let json = JSON.stringify({
      reqId: window.Id,
      id:vouid,
      vendor: vouven,
      poNumber:vouponum,
      poDate:voupodate,
      labPOInUSD:voupousd,
      labPOInINR:voupoinr,
      invoiceNumber:vouinvoicenum,
      invoiceDate: vouinvoicedate,
      invoiceWithoutGST:vouinvoicewogst,
      invoiceGSTAmount: vougstamt,
      invoiceTDSAmount: voutdsamt,
      invoiceAmountUSD:vouinusd,
      gstPercentage:vougstpercent,
      tds10Percent:voutdspercent,
      invoiceAmountINR:vouininr,
      convertionRate:voucr,
      finalExpense:vouexpense,
      invoiceReceiptDate:vouinvdate,
      paymentTerms:voupayterm,
      paymentDueDate:voupaydue,
      chequeNumber:voucheno,
      overAllExpense:vouovalue,
      notes : vounotes,
      fileName:vouFileName,
      invFile:vouFileName1
   });

  let formData = new FormData();
  formData.append("operations", json);
  if (voufile_uploads) {
      formData.append("file", voufile_uploads);
  }
  if (voufile_uploads1) {
    formData.append("invFile", voufile_uploads1);
}

  try {
      // POST request
      await axios.post(`${window.baseUrl}operations/updateDelvryExpData`, formData, {
          headers: {
              "Content-Type": "multipart/form-data",
              'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
      });

      // Show toast notification
      toast.update(id, { render: "Values Updated Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });

    
     
      // Wait for toast to be visible, then reload
      setTimeout(() => {
          window.location.reload();
      }, 5000); // Adjust delay as needed (2000ms = 2 seconds)
      
  } catch (error) {
      console.error("Error updating SME values:", error.response ? error.response.data : error.message);
      toast.error("Failed to update SME values");
  }
}

//venue

async function venueupdate(e) {
  const id = toast.loading("Please wait...", {
  })
  e.preventDefault();
  //let combinedvenue = [venueFileName, venueFileName1].filter(Boolean).join(", ");
  let json = JSON.stringify({
      reqId: window.Id,
      id: venueid,
      vendor: venueven,
      poNumber: venueponum,
      poDate: venuepodate,
      invoiceNumber: venueinvoicenum,
      invoiceDate: venueinvoicedate,
      poValue: venuepovalue,
      finalExpense: venueexpense,
      invoiceWithoutGST: venueinvoicewogst,
      paymentStatus: venuepaysts,
      vendorOrMachineHiringCost:machinehire,
      venueOrMachineCostPerDayOrWeek:machinecost,
      invoiceWithGST:venueinvoicegst,
      invoiceGSTAmount: venuegstamt,
      invoiceTDSAmount: venuetdsamt,
      travelVisaCharges: acccredit,
      accommodationCreditNote: acccredit,
      invoiceReceiptDate:venueinvdate,
      paymentTerms:venuepayterm,
      paymentDueDate:venuepaydue,
      venueFoodExpenseBill:venuefeb,
      paymentValue:venuepayval,
      chequeNumber:venuecheno,
      overAllExpense:venueovalue,
      notes : venuenotes,
      fileName: venueFileName,
      invFile:venueFileName1
  });

  let formData = new FormData();
  formData.append("operations", json);
  if (venuefile_uploads) {
      formData.append("file", venuefile_uploads);
  }
  if (venuefile_uploads1) {
    formData.append("invFile", venuefile_uploads1);
}

  try {
      // POST request
      await axios.post(`${window.baseUrl}operations/updateDelvryExpData`, formData, {
          headers: {
              "Content-Type": "multipart/form-data",
              'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
      });

      // Show toast notification
      toast.update(id, { render: "Values Updated Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });

    
     
      // Wait for toast to be visible, then reload
      setTimeout(() => {
          window.location.reload();
      }, 5000); // Adjust delay as needed (2000ms = 2 seconds)
      
  } catch (error) {
      console.error("Error updating SME values:", error.response ? error.response.data : error.message);
      toast.error("Failed to update SME values");
  }
}
//royalty update function
async function royaltyupdate(e) {
  const id = toast.loading("Please wait...", {
  })
  e.preventDefault();
  //let combinedroyal = [royaltyFileName, royaltyFileName1].filter(Boolean).join(", ");
  let json = JSON.stringify({
      reqId: window.Id,
      id:royalid,
      vendor: royaltyven,
      poNumber: royaltyponum,
      poDate: royaltypodate,
      invoiceNumber: royaltyinvoicenum,
      invoiceDate: royaltyinvoicedate,
      poValue: royaltypovalue,
      finalExpense: royaltyexpense,
      invoiceWithoutGST: royaltyinvoicewogst,
      paymentStatus:royaltypaystatus,
      quotationValue:royaltyval,
      invoiceGSTAmount: royaltygstamt,
      invoiceTDSAmount: royaltytdsamt,
      invoiceAmountUSD:royaltyinusd,
      invoiceAmountINR:royaltyininr,
      invoiceReceiptDate:royaltyindate,
      paymentTerms:royaltypayterm,
      paymentDueDate:royaltypaydue,
      overAllExpense:royalovalue,
      notes : royalnotes,
      fileName: royaltyFileName,
      invFile:royaltyFileName1
  });

  let formData = new FormData();
  formData.append("operations", json);
  if (royaltyfile_uploads) {
      formData.append("file", royaltyfile_uploads);
  }
  if (royaltyfile_uploads1) {
    formData.append("invFile", royaltyfile_uploads1);
}

  try {
      // POST request
      await axios.post(`${window.baseUrl}operations/updateDelvryExpData`, formData, {
          headers: {
              "Content-Type": "multipart/form-data",
              'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
      });

      // Show toast notification
      toast.update(id, { render: "Values Updated Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });

    
     
      // Wait for toast to be visible, then reload
      setTimeout(() => {
          window.location.reload();
      }, 5000); // Adjust delay as needed (2000ms = 2 seconds)
      
  } catch (error) {
      console.error("Error updating SME values:", error.response ? error.response.data : error.message);
      toast.error("Failed to update SME values");
  }
}

//conupdate
async function conupdate(e) {
  const id = toast.loading("Please wait...", {
  })
  e.preventDefault();
  //let combinedlab = [labFileName, labFileName1].filter(Boolean).join(", ");
  let json = JSON.stringify({
      reqId: window.Id,
      id:conid,
      technology:conven,
      contingency: conpercent,
      overAllExpense:convalue,
      
   });

  let formData = new FormData();
  formData.append("operations", json);

  try {
      // POST request
      await axios.post(`${window.baseUrl}operations/updateDelvryExpData`, formData, {
          headers: {
              "Content-Type": "multipart/form-data",
              'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
      });

      // Show toast notification
      toast.update(id, { render: "Values Updated Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });

    
     
      // Wait for toast to be visible, then reload
      setTimeout(() => {
          window.location.reload();
      }, 5000); // Adjust delay as needed (2000ms = 2 seconds)
      
  } catch (error) {
      console.error("Error updating SME values:", error.response ? error.response.data : error.message);
      toast.error("Failed to update SME values");
  }
}

//Remarketerupdate
async function remupdate(e) {
  const id = toast.loading("Please wait...", {
  })
  e.preventDefault();
  //let combinedroyal = [royaltyFileName, royaltyFileName1].filter(Boolean).join(", ");
  let json = JSON.stringify({
      reqId: window.Id,
      id:remid,
      vendor: remven,
      poNumber: remponum,
      poDate: rempodate,
      invoiceNumber: reminvoicenum,
      invoiceDate: reminvoicedate,
      poValue: rempovalue,
      finalExpense: remexpense,
      invoiceWithoutGST: reminvoicewogst,
      paymentStatus:rempaystatus,
      quotationValue:remval,
      invoiceGSTAmount: remgstamt,
      invoiceTDSAmount: remtdsamt,
      invoiceAmountUSD:reminusd,
      invoiceAmountINR:remininr,
      invoiceReceiptDate:remindate,
      paymentTerms:rempayterm,
      paymentDueDate:rempaydue,
      overAllExpense:removalue,
      notes : remnotes,
      fileName:remFileName,
      invFile:remFileName1
  });

  let formData = new FormData();
  formData.append("operations", json);
  if (remfile_uploads) {
      formData.append("file", remfile_uploads);
  }
  if (remfile_uploads1) {
    formData.append("invFile", remfile_uploads1);
}

  try {
      // POST request
      await axios.post(`${window.baseUrl}operations/updateDelvryExpData`, formData, {
          headers: {
              "Content-Type": "multipart/form-data",
              'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
      });

      // Show toast notification
      toast.update(id, { render: "Values Updated Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });

    
     
      // Wait for toast to be visible, then reload
      setTimeout(() => {
          window.location.reload();
      }, 5000); // Adjust delay as needed (2000ms = 2 seconds)
      
  } catch (error) {
      console.error("Error updating SME values:", error.response ? error.response.data : error.message);
      toast.error("Failed to update SME values");
  }
}

function smedownload() {
 window.open(
   
    `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${smeFileName}`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
    
  );
}
function smedownload1() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${smeFileName1}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function traveldownload() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${travelFileName}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function traveldownload1() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${travelFileName1}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function venuedownload() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${venueFileName}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function venuedownload1() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${venueFileName1}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function roydownload() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${royaltyFileName}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function roydownload1() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${royaltyFileName1}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function matdownload() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${matFileName}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function matdownload1() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${matFileName1}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function voudownload() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${vouFileName}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function voudownload1() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${vouFileName1}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function labdownload() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${labFileName}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function labdownload1() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${labFileName1}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function accdownload() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${accFileName}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function accdownload1() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${accFileName1}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function remdownload() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${remFileName}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}
function remdownload1() {
  window.open(
   
     `${window.baseUrl}operations/download/oneDrive/files?reqId=${window.Id}&fileName=${remFileName1}`,
     {
       headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
       },
     }
   );
}


  

  //(3-7-23) vendor settlements main grid
  const [vendorrowDefs, vendorsetrowDefs] = useState();
  const [rowData1, setRowData1] = useState()
  const [invcsetcolumnDefs, setinvcsetColumnDefs] = useState([
    // {field:'id',headerName:'id'},
    // {field:'reqId',headerName:'reqid'},
    { field: 'deliveryExpenseHead', filter: true, headerName: 'Expense Head', editable: false },
    { field: 'inrCost', filter: true, headerName: 'Expense Value', editable: false },
    { field: 'currencyType', filter: true, headerName: 'Conversion', editable: false },
    { field: 'days', filter: true, headerName: 'DAYS', editable: false },
    { field: 'vndStlGstPercentage', editable: true, filter: true, headerName: 'GST %' },
    { field: 'vndStlTdsPercentage', filter: true, headerName: 'TDS %' },
    { field: 'vndStlWht', filter: true, headerName: 'WHT %' },
    {
      field: 'vndStlGstValue', filter: true, headerName: 'GST Value', editable: false
      // let total = params.data.inrCost;
      // let gstper = params.data.vndStlGstPercentage; 
      // return (total*(gstper/100));
    },
    {
      field: 'vndStlTdsValue', filter: true, headerName: 'TDS Value'
      // let total = params.data.inrCost;
      // let tdsper = params.data.vedtds; 
      // return (total*(tdsper/100));
    },
    {
      field: 'vndStlWhtValue', filter: true, headerName: 'WHT Value', editble: false, valueGetter: 'data.inrCost * data.vedwht',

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

    {
      field: 'vndStlNetPayableAmount', filter: true, headerName: 'Net Payable', editable: false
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
    {
      field: 'vndStlInrCost', filter: true, headerName: 'INR Cost', editable: false

      //return ((params.data.inrCost + params.data.rr - params.data.ee));
    },
    { field: 'vndStlDescription', filter: true, headerName: 'Description' },
  ]);
  //     useEffect(()=>{
  //       axios.get(`${window.baseUrl}vendorexpensehead/copy-data`,{
  //       headers: {
  //         'Authorization': `Bearer ${localStorage.getItem("token")}`
  //       }
  //     }).then(res => res.json())
  //     .then(vendorrowDefs =>vendorsetrowDefs(vendorrowDefs));    
  //  },[]);
  useEffect(() => {
    axios.get(`${window.baseUrl}vendorexpensehead/get/${window.Id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    }).then((response) => {

      // response.data.pipe(fs.createWriteStream('ada_lovelace.jpg'))
      // let settlementGridData = [];
      // response.data.forEach(rowData1 => {settlementGridData.push(rowData1)});   
      setRowData1(response.data);

    });
    // }).then(res => res.json())



  }, []);


  // Invoice Update page

  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [invoiceDate, setInvoiceDate] = useState('');
  const [invoiceRemarks, setInvoiceRemarks] = useState('');
  const [invoiceFileUploads, setInvoiceFileUploads] = useState(null);
  const [invoiceFileUploadsName, setInvoiceFileUploadsName] = useState('');
  const Summary_po = [{ name: 'PO Number', value: po_numbers !== '' ? po_numbers : 'empty' },
  { name: 'PO Date', value: poDate !== '' ? poDate : 'empty' },
  { name: 'PO Value', value: po_values !== '' ? po_values : 'empty' }];
  const Summary_invoice = [
    { name: 'Invoice Number', value: invoiceNumber !== '' ? invoiceNumber : 'empty' },
    { name: 'Invoice Date', value: invoiceDate !== '' ? invoiceDate : 'empty' },
    { name: 'Invoice Value', value: invoiceValue !== '' ? invoiceValue : 'empty' },];
  const Summary_file = [{ name: 'Expense File', value: expFormName },
  { name: 'PO File', value: fileName !== '' ? fileName : null },
  { name: 'Invoice File', value: invoiceFileUploadsName !== '' ? invoiceFileUploadsName : null },];

  const summaryfiledownload = (fname) => {
    try {
      window.open((`${window.baseUrl}requirement/download/oneDrive/certs?id=${window.Id}&fileName=${fname}`), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch (e) {
      console.log(e);
    }
  }

  const [show, setShow] = useState(false);
  const [payshow, setpayshow] = useState(false);
  const [popup_content, setpopup_content] = useState([]);
  const [popup_heading, setpopup_heading] = useState();
  const [showModal1, setShowModal1] = useState(false);
  const [activeTab, setActiveTab] = useState('info'); // Tracks the active tab
  const emailContentRef = useRef(null);
  //const isScheduleAvailable = lead_generation === 'Closure' || 'Training Confirm';
  
  const stages = ['Opportunity', 'Qualified Lead','Negotiation','Training Confirm','PO Received','Invoice Generated','Closure'];
  const currentStage = lead_generation; // Example: Set the current stage dynamically
  const closureStageIndex = stages.indexOf('Negotiation');
  

  // Enable Schedule tab if the current stage is at or after "closure"
  const isScheduleAvailable = stages.indexOf(currentStage) >= closureStageIndex;

  const copyToClipboard = () => {

    const emailContent = emailContentRef.current.innerText;
    navigator.clipboard.writeText(emailContent)
      .then(() => toast.success('Email content copied to clipboard!'))
      .catch((err) => toast.error('Failed to copy: ', err));
  };


const openPopup = () => setShowModal1(true);
  const closePopup = () => setShowModal1(false);
  const renderContent = () => {
    switch (activeTab) {
      case 'info':
        return (
          <div>
            <p><strong>Subject:</strong> Welcome to Our Training Program</p>
            <p><strong>Message:</strong></p>
            <p>
              Dear {trainerName},<br /><br />
              Welcome aboard! We’re excited to have you as part of our training program. This program is designed to enhance your skills and provide valuable insights into your field of expertise.<br /><br />
              We’re confident that your experience and dedication will contribute greatly to the success of this initiative. Please feel free to reach out if you have any questions.<br /><br />
              Best regards,<br />
              Training Team
            </p>
          </div>
        );
      case 'schedule':
        return (
          <div>
            <p><strong>Subject:</strong> Training Schedule Details</p>
            <p><strong>Message:</strong></p>
            <p>
              Dear {trainerName},<br /><br />
              Here is the schedule for our upcoming training program:<br />
              - <strong>Day 1:</strong> Introduction and Orientation (9:00 AM - 5:00 PM)<br />
              - <strong>Day 2:</strong> Skill Development Workshops (9:00 AM - 5:00 PM)<br />
              - <strong>Day 3:</strong> Case Studies & Group Activities (9:00 AM - 5:00 PM)<br />
              - <strong>Day 4:</strong> Assessment & Feedback (9:00 AM - 3:00 PM)<br /><br />
              Please ensure you are available during these hours and prepare any required materials ahead of time.<br /><br />
              Best regards,<br />
              Training Coordination Team
            </p>
          </div>
        );
      case 'contact':
        return (
          <div >
            <p><strong>Subject:</strong> Contact Information for Assistance</p>
            <p><strong>Message:</strong></p>
            <p ref={emailContentRef}>
              Dear {trainerName},<br /><br />
              If you need any assistance during the training program, please reach out to us using the following contact details:<br /><br />
              - <strong>Email:</strong> support@trainingteam.com<br />
              - <strong>Phone:</strong> +1 (123) 456-7890<br />
              - <strong>Office Hours:</strong> Monday to Friday, 9:00 AM - 6:00 PM<br /><br />
              We’re here to help you have a seamless and enriching experience. Don’t hesitate to contact us!<br /><br />
              Best regards,<br />
              Support Team
            </p>
          </div>
        );
        case 'po':
        return(
          <div></div>
        );
      default:
        return null;
    }
  };

  
const handleClose = () => setShow(false);
  const openpopup = (content) => {
    setpopup_content(content === "invoice" ? Summary_invoice : content === "po" ? Summary_po : rowsData);
    setpopup_heading(content);
    setShow(true);
  }
  const openpaypopup = () => {
    setpayshow(true);
  }
  const handlepayclose = () => {
    setpayshow(false);
    setupdatepay(false);
    setpayment_numbers('');
    setpayment_amt('');
    setpaymentFileName('');
    settentativepayment('');
    setpayment_type('');
  }
  const summary_qlfiles_download = (fileName) => {
    try {
      window.open((`${window.baseUrl}download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch (e) {
      console.log(e);
    }
  }
  const summary_pofiles_download = (fileName) => {
    try {
      window.open((`${window.baseUrl}purchaseOrder/download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch (e) {
      console.log(e);
    }
  }
  const summary_ivfiles_download = (fileName) => {
    try {
      window.open((`${window.baseUrl}Invoice/download/oneDrive/certs?reqId=${window.Id}&fileName=${fileName}`), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch (e) {
      console.log(e);
    }
  }
  const summary_payfiles_download = (fileName) => {
    try {
      window.open((`${window.baseUrl}payment/download/oneDrive/docs?reqId=${window.Id}&fileName=${fileName}`), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
      });
    }
    catch (e) {
      console.log(e);
    }
  }
  function customerchange(e) {
    setconPerMob('');
    setCustomerName(e.target.value);
    fetch(`${window.baseUrl}customer/getContphoneConNameByCusName?customer_name=${e.target.value}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => res.json())
      .then(record => {
        let resetRecs = [];
        for (let i = 0; i < record.length; i++) {
          let contactPersonDetails = [];
          let obj = {};
          obj.conPerName = record[i].contactPersonName;
          obj.mobileNum = record[i].contactMobileNumber;
          contactPersonDetails.push(obj);
          let newRec = record[i];
          newRec.contactPersonDetails = contactPersonDetails;
          resetRecs.push(newRec);
        }
        setContactperson(resetRecs);
        // setContactperson(record);   
      });
  }
  function contactperson(e) {
    let mobno = e.target.options.selectedIndex - 1;
    let conpermobnum = conPerName[mobno].contactPersonDetails[0].mobileNum;
    setconPerMob(conpermobnum);
    console.log(conPerMob);
  }

  const CustomButtonComponent1 = (params) => {
    
    return <div onClick={() => {setTrainerName(params.data.name);handleClose1();handChange(params.data.id);}} style={{cursor : "pointer"}}>
    <PersonAddAltOutlinedIcon/>
  </div>
  };
//   const update = id => {
//     debugger;
//     console.log('hiiii');
//     settrainer_id(name)
   
// }

const [columndef1,setColumnDefs1] = useState([
  {field:'name',headerName: 'TrainerName'},
  {field:'technologies',headerName:"technology"},
  {field:'phone',headerName:'PHONE'},
  { field: 'ACTION', cellRenderer: CustomButtonComponent1, pinned:'right',maxWidth:58,editable:false}

])

  const paygridRef = useRef();
  const [buttonvisible, setbuttonvisible] = useState(false);
  const [payrowData, setpayRowData] = useState([]);
  const [paycolumnDefs, setpayColumnDefs] = useState([{ field: 'refNumber', filter: true, headerName: 'Ref #' }, { field: 'partialorFullPay', filter: true, headerName: 'Payment Type' },
  { field: String('amount').toLocaleString("en-IN"), filter: true, headerName: 'Amount' },
  {
    field: 'date', filter: true, headerName: 'Date', cellRenderer: (data) => {
      return moment(new Date(data.data.date)).format("DD/MM/YYYY");
    }
  },
  { field: 'paymentDoc', filter: true, headerName: 'File' },
  {
    field: 'ACTION', cellRendererFramework: (params) =>
      <div>
        <EditIcon onClick={() => updaterow(params.data)} />
      </div>
  }
  ]);
  const paydefaultColDef = useMemo(() => { return { flex: 1, minWidth: 150, editable: true, resizable: true, }; }, []);
  useEffect(() => {
    axios.get(`${window.baseUrl}payment/getPayment/reqId/${window.Id}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then((res) => {
        if (res.data != '') {
          setbuttonvisible(res.data[0].partialorFullPay);
          setCheckPaymentStatus(false);
          let dataamt = 0;
          const totpay = res.data.map((e) => {
            dataamt = e.amount + dataamt;
          });
          console.log(dataamt
          );
          settotpayamt(dataamt);
          const rows = res.data.map((e) => {
            e.partialorFullPay == true ? e.partialorFullPay = "fullPay" : e.partialorFullPay = "partial";
            e.amount = e.amount.toLocaleString("en-IN");
            return e
          });
          setpayRowData(rows);
          setpayment_numbers('');
          setpayment_amt('');
          setpaymentFileName('');
          settentativepayment('');
          setpayment_type('');
        }
      }
      )
  }, []);
  let updaterow = (datas) => {
    setupdatepay(true);
    console.log(datas)
    setpayshow(true);
    setpayment_numbers(datas.refNumber);
    setpayment_amt(datas.amount);
    setpaymentFileName(datas.paymentDoc);
    setpayment_ID(datas.payment_id);
    settentativepayment(datas.date);
    setpayment_type(datas.partialorFullPay == 'partial' ? "false" : "true");
  }
  function handleTentativePayment(invDate, e) {
    setTentativePayment(e);
    setTentativePaymentDate(new Date(new Date(invDate).getFullYear(), new Date(invDate).getMonth(), new Date(invDate).getDate() + Number(e)).toLocaleDateString());
  }



  // Post Training Page

  const [attendanceFile, setAttendanceFile] = useState(null);
  const [attendanceFileName, setAttendanceFileName] = useState(null);
  const [reportsFile, setReportsfile] = useState(null);
  const [reportsFileName, setReportsFileName] = useState(null);
  const [certificatesFile, setCertificatesFile] = useState(null);
  const [certificatesFileName, setCertificatesFileName] = useState(null);
  const [client, setClient] = useState("");
  const [trainingCourseName, setTrainingCourseName] = useState("");
  const [trainingStartDate, setTrainingStartDate] = useState("");
  const [trainingEndDate, setTrainingEndDate] = useState("");
  const [trainingTotalParticipants, setTrainingTotalParticipants] = useState();
  const [checkStatus, setCheckStatus] = useState(false);
  const [checkAttendance, setCheckAttendance] = useState(true);

  function PostTrainingFileDownload(fileName) {
    window.open((`${window.baseUrl}postTraining/download/oneDrive/docs?reqId=${window.Id}&fileName=${fileName}`), {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    });
  }
  function PostTrainingFileDelete(fileName, fileType) {
    const id = toast.loading("Please wait...", {})
    let formData = new FormData();
    formData.append("reqId", window.Id);
    formData.append("fileName", fileName);
    axios({
      method: 'Post',
      url: `${window.baseUrl}postTraining/deleteData/oneDrive/docs`,
      data: formData,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`,
        'Content-Type': 'multipart/form-data'
      }
    })
      .then(res => {
        if (res.status === 200) {
          toast.update(id, { render: "File deleted successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          if (fileType === "Attendance") {
            setAttendanceFileName(null);
          }
          else if (fileType === "Reports") {
            setReportsFileName(null);
          }
          else if (fileType === "Certificates") {
            setCertificatesFileName(null);
          }
        }
        else {
          toast.update(id, { render: "Error while deleting file", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
        }
      })
      .catch((err) => {
        toast.update(id, { render: "Error while deleting file", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      })
  }
  function handleAttendanceSubmit(file) {
    const id = toast.loading("Please wait...", {})
    let attendanceData = new FormData();
    attendanceData.append("attendanceFile", file);
    attendanceData.append("reqSqnNumber", seqNumber);
    if (file) {
      if (file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
        axios({
          method: 'Post',
          url: `${window.baseUrl}postTraining/storeAttendanceData`,
          data: attendanceData,
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`,
            'Content-Type': 'multipart/form-data'
          }
        })
          .then((res) => {
            if (res.status === 200) {
              toast.update(id, { render: "Attendance Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
              axios({
                method: 'Post',
                url: `${window.baseUrl}postTraining/trainingDetails?reqSqnNumber=${seqNumber}`,
                headers: {
                  'Authorization': `Bearer ${localStorage.getItem("token")}`,
                  'Content-Type': 'multipart/form-data'
                }
              })
                .then((res) => {
                  setCheckAttendance(false);
                  setClient(res.data.client);
                  setTrainingCourseName(res.data.coursename);
                  setTrainingTotalParticipants(res.data.participantscount);
                  setTrainingStartDate(res.data.fromdate);
                  setTrainingEndDate(res.data.enddate);
                  if (res.data.attendanceFile !== null) {
                    setCheckStatus(true);
                  }
                  setAttendanceFileName(res.data.attendancefile);
                })
            }
            else {
              toast.update(id, { render: "Error while uploading attendance", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
            }
          })
          .catch((err) => {
            toast.update(id, { render: "Error while uploading attendance", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          })
      }
      else {
        toast.update(id, { render: "Please select an excel file", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
    }
    else {
      toast.update(id, { render: "Please select an excel file", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  }
  function handleReportSubmit(file) {
    const id = toast.loading("Please wait...", {})
    let reportData = new FormData();
    reportData.append("reportFile", file);
    reportData.append("reqSqnNumber", seqNumber);
    if (file) {
      if (file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
        axios({
          method: 'Post',
          url: `${window.baseUrl}postTraining/storeReport`,
          data: reportData,
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`,
            'Content-Type': 'multipart/form-data'
          }
        })
          .then((res) => {
            if (res.status === 200) {
              const config = {
                headers: {
                  'Authorization': `Bearer ${localStorage.getItem("token")}`,
                  'Content-Type': 'multipart/form-data'
                }
              }
              toast.update(id, { render: "Reports Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
              axios({
                method: 'Post',
                url: `${window.baseUrl}postTraining/trainingDetails?reqSqnNumber=${seqNumber}`,
                headers: {
                  'Authorization': `Bearer ${localStorage.getItem("token")}`,
                  'Content-Type': 'multipart/form-data'
                }
              })
                .then((res) => {
                  setReportsFileName(res.data.postTrainingReport);
                })
            }
            else {
              toast.update(id, { render: "Error while uploading reports", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
            }
          })
          .catch((err) => {
            toast.update(id, { render: "Error while uploading reports", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          })
      }
      else {
        toast.update(id, { render: "Please select an excel file", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
    }
    else {
      toast.update(id, { render: "Please select a file", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  }

//operation functionalities

const [visible, setVisible] = useState(false);


  function handleCertificateSubmit(file) {
    const id = toast.loading("Please wait...", {})
    let certificateData = new FormData();
    certificateData.append("certitificateFile", file);
    certificateData.append("reqSqnNumber", seqNumber);
    if (file) {
      if (file.type === "application/pdf") {
        axios({
          method: 'Post',
          url: `${window.baseUrl}postTraining/storeCertificate`,
          data: certificateData,
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`,
            'Content-Type': 'multipart/form-data'
          }
        })
          .then((res) => {
            if (res.status === 200) {
              const config = {
                headers: {
                  'Authorization': `Bearer ${localStorage.getItem("token")}`,
                  'Content-Type': 'multipart/form-data'
                }
              }
              toast.update(id, { render: "Certificate Uploaded Successfully", type: "success", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
              axios({
                method: 'Post',
                url: `${window.baseUrl}postTraining/trainingDetails?reqSqnNumber=${seqNumber}`,
                headers: {
                  'Authorization': `Bearer ${localStorage.getItem("token")}`,
                  'Content-Type': 'multipart/form-data'
                }
              })
                .then((res) => {
                  setCertificatesFileName(res.data.certificate);
                })
            }
            else {
              toast.update(id, { render: "Error while uploading certificate", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
            }
          })
          .catch((err) => {
            toast.update(id, { render: "Error while uploading certificate", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
          })
      }
      else {
        toast.update(id, { render: "Please select PDF file", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
      }
    }
    else {
      toast.update(id, { render: "Please select a file", type: "error", isLoading: false, autoClose: true, closeButton: true, theme: 'colored' });
    }
  }


  
  return (
    <div className="scroll">
      <Modal size="md"
        aria-labelledby="contained-modal-title-vcenter"
        centered show={show} onHide={handleClose} animation={true}>
        <Modal.Header closeButton>
          <Modal.Title style={{ color: "#2d62ed" }}>{popup_heading === "invoice" ? "Invoice Update" : popup_heading === "po" ? "Requirement Closure" : "Delivery Expenses"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="container">
            <div className="row">
              {popup_content.map(det => (
                <div className="row m-1 ">
                  <p className=" col-md-6 mt-1 d-flex justify-content-start">
                    {popup_heading === "invoice" ? det.name : popup_heading === "po" ? det.name : det.deliveryExpenseHead}
                  </p>
                  <p className="col-md-6 mt-1 d-flex justify-content-end">{popup_heading === "invoice" ? det.value : popup_heading === "po" ? det.value : det.inrCost}</p>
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
      <Modal size="md"
        aria-labelledby="contained-modal-title-vcenter"
        centered show={payshow} onHide={handlepayclose} animation={true}>
        <Modal.Header closeButton>
          <Modal.Title style={{ color: "#2d62ed" }}>ADD PAYMENT</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="container">
            <div className="row">
              <div className="row  p-1">
                <p>payment Choice</p>
                <div className="col-md-4 shadow-sm bg-body rounded-4">
                  <div class="btn-group btn-group-toggle " data-toggle="buttons" onChange={e => { setpayment_type(e.target.value); console.log(payment_type) }}>
                    <label class="btn btn-light  fs1">
                      <input type="radio" name="options" checked={payment_type === 'false' ? true : false} value={false} />Partial
                    </label>
                    <label class="btn btn-light  fs1">
                      <input type="radio" name="options" checked={payment_type === 'true' ? true : false} value={true} /> Full
                    </label>
                  </div>
                </div>
              </div>
              <div className="row mt-3">
                <div className="col">
                  <div className="input-group">
                    <span className="col col-md-4  input-group-text">Transaction<br /> Number</span>
                    <input className="col-md-4 form-control" value={payment_numbers} required onChange={(e) => setpayment_numbers(e.target.value)}></input>
                  </div>
                </div>
              </div>
              <div className="row mt-2">
                <div className="col">
                  <div className="input-group">
                    <span className="col col-md-4 col-sm-1 input-group-text">Amount </span>
                    <input className="col-md-4 form-control" type={"number"} value={payment_amt} style={{ textAlign: "right" }} required onChange={(e) => setpayment_amt(e.target.value)}></input>
                  </div>
                </div>
              </div>
              <div className="row mt-3">
                <div className="col">
                  {checkDeliveryExpense === "Update" && updatepay ?
                    <div className='row heightaln'>
                      <div className='col-12 col-md-5 '>
                        <DownloadIcon className='profileicon' onClick={e => PaymentfileDownload(paymentfileName)} />
                        {(user_authority.includes(5) || user_authority.includes(3)) && (salesSpocId === localStorage.getItem("user_id")) && window.Id != null ? <DeleteOutlineIcon className='profileicon' onClick={e => PaymentfileDelete(paymentfileName, "PaymentForm")} /> : null}
                        <label>
                          <input style={{ display: "none" }} type={"file"} onChange={e => { uploadpaymentFile(e) }} ></input>
                          <FaRegPlusSquare className='addfile' />
                        </label>
                      </div>
                      <div>
                        <input className='inptTxtWdth' type={"text"} value={paymentfileName} readOnly></input>
                      </div>
                    </div>
                    :
                    <div>
                      <input class="form-control fs2 " type="file" aria-label="Default select example" required onChange={(e) => { uploadpaymentFile(e) }} multiple></input>
                    </div>
                  }
                </div>
                <div className="col">
                  <div className="input-group">
                    <span className="col col-md-4 col-sm-1 input-group-text">Date</span>
                    <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={tentativepayment} onChange={e => { settentativepayment(e.target.value) }}></input>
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

            <button type="button" class="btn btn-primary" onClick={e => { updatepay ? handlePaymentupdate(e) : handlePaymentSubmit(e) }}>{updatepay ? 'Update' : 'Submit'}</button> : null}
        </Modal.Footer>
      </Modal>
      {/* <SageMenu/> */}
      <Box>
        <div className="toptab">
          <Tabs className="toptabs" value={value} onChange={handleChange} variant="scrollable"
            scrollButtons="auto" >
            {window.Id != null ? <Tab className="Summarytab" label="Summary" {...a11yProps(0)} /> : null}
            <Tab className="requirementtab" label="Prospect" {...a11yProps(window.Id != null ? 1 : 0)} />
            {user_authority.includes(5) ? <Tab className="preconfirmationtab" disabled label="Qualified Lead" {...a11yProps(window.Id != null ? 2 : 1)} /> : <Tab className="preconfirmationtab" label="Qualified Lead" {...a11yProps(window.Id != null ? 2 : 1)} />}
            <Tab className="proposaltab" label="Proposal" {...a11yProps(window.Id != null ? 3 : 2)} />
            <Tab className="preclosure" label="Pre-Closure" {...a11yProps(window.Id != null ? 4 : 3)} />
            {user_authority.includes(10) || user_authority.includes(4) ||user_authority.includes(3) ? <Tab className="preclosure"  label="OPERATIONS" {...a11yProps(window.Id != null ? 5 : 4)} /> :<Tab className="preclosure" disabled label="OPERATION" {...a11yProps(window.Id != null ? 5 : 4)}/>}
            <Tab className="invoicetab " label="Closure" {...a11yProps(window.Id != null ? 6 : 5)} />
             {lead_generation==="Closure" &&(user_authority.includes(4) || user_authority.includes(6)) ?<Tab className="postTrainingTab " label="Training Closure" {...a11yProps(window.Id != null?7:6)} /> :null}
          {/* {lead_generation==="Training Confirm" && user_authority.includes(10) ?<Tab className="postinvoice " label="Vendor Settlements" {...a11yProps(window.Id != null?7:6)} /> :null} */}


          </Tabs>
        </div>
        {window.Id != null ? <TabPanel value={value} index={0}>

          <div style={{ marginTop: 20 + 'px' }}>
            <div className="container-fluid mt-5" /*ref={pdfRef}*/ style={{ fontSize: 14 + 'px', borderRadius: 15 + 'px', overflow: 'scroll', height: 90 + 'vh' }}>
              <div className="row">
                <div className="col col-md-1"></div>
                <div className="col col-md-6">
                  <div className="row  " >
                    <div className="col col-md p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(0, 0, 0, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }} >
                      <div className="col    bg-body  rounded-3 p-0  m-1" style={{ height: 100 + '%' }}>

                        <div className="d-flex p-2 border-bottom ">
                          <p className=" col col-sm-10" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>Training</p>
                          <TrainingIcon className="col col-sm-2" style={{ width: 30 + 'px', height: 30 + 'px' }} />
                        </div>

                        <div className="row m-1 ">

                          <p className=" col-md-6 mt-1 d-flex justify-content-start" >Customer Name</p>
                          <p className="col-md-6 mt-1 font-weight-bold" style={{ fontWeight: 'bold' }} >{customerName}</p>
                          <p className=" col-md-6 mt-1 d-flex justify-content-start" >Company</p>
                          <p className="col-md-6 mt-1" style={{ fontWeight: 'bold' }} >{company}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row mt-1">
                    <div className="col col-md p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }}>
                      <div className="col    bg-body  rounded-3 p-0  m-1" style={{ height: 100 + '%' }}>

                        <div className="d-flex p-2  ">
                          <p className=" col col-sm-12 border-bottom" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>Course code</p>
                        </div>
                        <div className="d-flex p-2  ">

                          <p className=" col col-sm-12" style={{ fontWeight: "bolder", fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>{course_code}</p>
                        </div>
                      </div>
                    </div>
                    <div className="col col-md p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }}>
                      <div className="col    bg-body  rounded-3 p-0  m-1" style={{ height: 100 + '%' }}>

                        <div className="d-flex p-2  ">
                          <p className=" col col-sm-12 border-bottom" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>Course Name</p>
                        </div>
                        <div className="d-flex p-2  ">

                          <p className=" col col-sm-12" style={{ fontWeight: "bolder", fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>{course_name}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row mt-1">
                    <div className="col col-md p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }}>
                      <div className="col    bg-body  rounded-3 p-0  m-1" style={{ height: 100 + '%' }}>

                        <div className="d-flex p-2  ">
                          <p className=" col col-sm-10" style={{ fontWeight: "bolder", fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>{stringmonth}</p>
                          <MonthIcon className="col col-sm-2" style={{ width: 25 + 'px', height: 25 + 'px' }} />
                        </div>
                        <div className="d-flex p-2  ">

                          <p className=" col col-sm-10" style={{ fontWeight: "bolder", fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>{reqLocation}</p>
                          <LocationIcon className="col col-sm-2" style={{ width: 25 + 'px', height: 25 + 'px' }} />
                        </div>
                      </div>
                    </div>
                    <div className="col col-md p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }}>
                      <div className="col    bg-body  rounded-3 p-0  m-1" style={{ height: 100 + '%' }}>

                        <div className="d-flex p-2  ">
                          <p className=" col col-sm-10" style={{ fontWeight: "bolder", fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>{total_participant}</p>
                          <ParticipantIcon className="col col-sm-2" style={{ width: 35 + 'px', height: 35 + 'px' }} />
                        </div>
                        <div className="d-flex p-2  ">
                          <p className=" col col-sm-10" style={{ fontWeight: "bolder", fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>{technology}</p>
                          <TechnologyIcon className="col col-sm-2" style={{ width: 25 + 'px', height: 25 + 'px' }} />
                        </div>
                      </div>
                    </div>
                    <div className="col col-md p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }}>
                      <div className="col    bg-body  rounded-3 p-0  m-1" style={{ height: 100 + '%' }}>

                        <div className="d-flex p-2  ">
                          <p className=" col col-sm-10" style={{ fontWeight: "bolder", fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>{mode_of_delivery}</p>
                          <ModeOfDeliveryIcon className="col col-sm-2" style={{ width: 35 + 'px', height: 35 + 'px' }} />
                        </div>
                        <div className="d-flex p-2  ">
                          <p className=" col col-sm-10" style={{ fontWeight: "bolder", fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>{contact_person_name}</p>
                          <ContactPersonIcon className="col col-sm-2" style={{ width: 35 + 'px', height: 25 + 'px' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row mt-1">
                    <div className="col col-md p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }}>
                      <div className="col    bg-body  rounded-3 p-0  m-1" style={{ height: 100 + '%' }}>

                        <div className="d-flex p-2 border-bottom ">
                          <p className=" col col-sm-10" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>Trainer</p>
                          <TrainerIcon className="col col-sm-2" style={{ width: 25 + 'px', height: 25 + 'px' }} />
                        </div>

                        <div className="row m-1 ">
                        <p className=" col-md-6 mt-1 d-flex justify-content-start" >Trainer Name</p>
                          <p className="col-md-6 mt-1 font-weight-bold" style={{ fontWeight: 'bold' }} >{trainerName ? trainerName : 'None'}</p>
                          <p className=" col-md-6 mt-1 d-flex justify-content-start" >Contact</p>
                          <p className="col-md-6 mt-1" style={{ fontWeight: 'bold' }} >{trainerMobileNo ? trainerMobileNo : 'None'}</p>
                          {/* <div className=" col-md-12 mt-3  " style={{ fontWeight: 'bold', fontSize: 1 + 'rem', alignSelf: 'center' }}>{trainerName ? trainerName : 'None'}</div> */}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row mt-1">
                    <div className="col col-md p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }}>
                      <div className="col    bg-body  rounded-3 p-0  m-1" style={{ height: 100 + '%' }}>

                        <div className="d-flex p-2 border-bottom ">
                          <p className=" col col-sm-10" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>SPOC</p>
                          <SpocIcon1 className="col col-sm-2" style={{ width: 25 + 'px', height: 25 + 'px' }} />
                        </div>

                        <div className="row m-1 ">
                          <p className=" col-md-6 mt-1" style={{ fontWeight: 'bold', justifyContent: 'center' }} ><SalesSpocIcon style={{ width: 25 + 'px', height: 25 + 'px' }} />{user}</p>
                          <p className="col-md-6 mt-1 " style={{ fontWeight: 'bold' }} ><DeliverySpocIcon style={{ width: 25 + 'px', height: 25 + 'px' }} />{delivery_spoc}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col col-md-4">
                  <div className="row">
                    <div className="col  col-md p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }}>
                      <div className="col   bg-body  rounded-3 p-0 m-1 "  >

                        <div className="d-flex p-2 border-bottom ">
                          <p className=" col col-sm-10" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>Requirement Number</p>
                          <ReqnoIcon className="col col-sm-2" style={{ width: 25 + 'px', height: 25 + 'px' }} />
                        </div>
                        <div className="row m-1  ">
                          <p className=" col-md-6 mt-1 d-flex  mt-2" style={{ fontWeight: 'bold', fontSize: 1.2 + 'rem' }}>{seqNumber}</p>
                        </div>
                      </div>


                    </div>

                  </div>
                  <div className="row mt">
                    <div className="col  col-md p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }} >
                      <div className="col   bg-body  rounded-3 p-0 m-1 "  >

                        <div className="d-flex p-2 border-bottom ">
                          <p className=" col col-sm-10" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>Delivery Expenses         <InfoIcon style={{ marginLeft: 20 + 'px', width: 20 + 'px',cursor:"pointer" }} onClick={(e) => { openpopup('deliverexp') }} />
                          </p>

                          <DeliveryExpensesIcon className="col col-sm-2" style={{ width: 25 + 'px', height: 25 + 'px' }} />
                        </div>
                        <div className="row m-1 ">
                          <p className=" col-md-6 mt-1 d-flex  mt-2" style={{ fontWeight: 'bold', fontSize: 1.2 + 'rem' }}>₹&nbsp;&nbsp;{reqTotalExpense}</p>
                        </div>
                      </div>


                    </div>
                  </div>
                  {(user_authority.includes(4) || user_authority.includes(6)) &&
                  <div className="row mt">
                    <div className="col  col-md-6 p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }} >
                      <div className="col   bg-body  rounded-3 p-0 m-1 "  >
                      <div className="d-flex p-2 border-bottom ">
                      <p className=" col col-sm-10" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>Trainer Email         <InfoIcon style={{ marginLeft: 20 + 'px', width: 20 + 'px',cursor:"pointer" }} onClick={openPopup} />
                      </p> 
                        </div>
                      </div>
                      </div>
                     
                      <Modal  onHide={closePopup} disabled>
                      <Modal.Header closeButton>
                        <Modal.Title>Trainer Information</Modal.Title>
                      </Modal.Header>
                      <Modal.Body>
                        <div className="d-flex justify-content-around mb-3">
                          <Button
                            variant={activeTab === 'info' ? 'primary' : 'outline-primary'}
                            onClick={() => setActiveTab('info')}
                          >
                            Info
                          </Button>
                          <Button
                            variant={activeTab === 'schedule' ? 'primary' : 'outline-primary'}
                            onClick={() => isScheduleAvailable && setActiveTab('schedule')}
                            disabled={!isScheduleAvailable}
                          >
                            Schedule
                          </Button>
                          <Button
                            variant={activeTab === 'contact' ? 'primary' : 'outline-primary'}
                            onClick={() => setActiveTab('contact')}
                          >
                            Contact
                          </Button>
                          <Button
                            variant={activeTab === 'po' ? 'primary' : 'outline-primary'}
                            onClick={() => setActiveTab('po')}
                          >
                            Contact
                          </Button>
                        </div>
                        <div>{renderContent()}</div>
                      </Modal.Body>
                      <Modal.Footer>
                        <Button variant="secondary" onClick={closePopup}>
                          Close
                        </Button>
                        <Button variant="primary" onClick={copyToClipboard}>
            Copy Content
          </Button>
                      </Modal.Footer>
                    </Modal>
                    <div className="col  col-md-6 p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }} >
                      <div className="col   bg-body  rounded-3 p-0 m-1 "  >
                      <div className="d-flex p-2 border-bottom ">
                      <p className=" col col-sm-10" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>Client Email         <InfoIcon style={{ marginLeft: 20 + 'px', width: 20 + 'px',cursor:"pointer" }} onClick={openPopup} />
                      </p>
                        </div>
                      </div>
                      </div>
                  </div>}
                 
                  <div className="row mt">
                    <div className="col  col-md-6 p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }}>
                      <div className="col   bg-body  rounded-3 p-0 m-1 "  >

                        <div className="d-flex p-2 border-bottom ">
                          <p className=" col col-sm-10" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>PO Value  <InfoIcon style={{ marginLeft: 20 + 'px', width: 20 + 'px',cursor:"pointer" }} onClick={(e) => { openpopup('po') }} /></p>
                          <PoIcon className="col col-sm-2" style={{ width: 25 + 'px', height: 25 + 'px' }} />
                        </div>
                        <div className="row m-1  ">
                          <p className=" col-md-6 mt-1 d-flex  mt-2" style={{ fontWeight: 'bold', fontSize: 1.2 + 'rem' }}>₹&nbsp;&nbsp;{po_values ? po_values.toLocaleString("en-IN") : 0}</p>
                        </div>
                      </div>


                    </div>
                    <div className="col  col-md-6 p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }}>
                      <div className="col   bg-body  rounded-3 p-0 m-1 "  >

                        <div className="d-flex p-2 border-bottom ">
                          <p className=" col col-sm-10" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start' }}>Invoice Value  <InfoIcon style={{ marginLeft: 10 + 'px', width: 20 + 'px',cursor:"pointer" }} onClick={(e) => { openpopup('invoice') }} /></p>
                          <PoIcon className="col col-sm-2" style={{ width: 25 + 'px', height: 25 + 'px' }} />
                        </div>
                        <div className="row m-1  ">
                          <p className=" col-md-6 mt-1 d-flex  mt-2" style={{ fontWeight: 'bold', fontSize: 1.2 + 'rem' }}>₹&nbsp;&nbsp;{invoiceValue ? invoiceValue.toLocaleString("en-IN") : 0}</p>
                        </div>
                      </div>


                    </div>
                  </div>
                  <div className="row mt-">
                    <div className="col  col-md p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }}>
                      <div className="col   bg-body  rounded-3 p-0 m-1 "  >

                        <div className="d-flex p-2 border-bottom ">
                          <p className=" col col-sm-6" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>Payment Details
                          </p>
                          <p className="col col-sm-6 " style={{ backgroundColor: "#2d62ed", color: 'white', fontWeight: 'bold', borderRadius: 30, margin: 0, fontSize: 22 + 'px' }}>
                            <div className="row">
                              <p className="col col-md-4" style={{ textAlign: 'center', margin: 0 }}>₹</p>
                              <p className="col col-md-8" style={{ textAlign: 'center', margin: 0 }}>{totalpayamt ? totalpayamt.toLocaleString("en-IN") : 0}</p>
                            </div>
                          </p>
                          {/* <PaymentIcon className="col col-sm-2" style={{width:35+'px',height:35+'px'}}/> */}

                        </div>
                        <div className="row" >
                          <div className="Card">
                            <div className="card-head">
                              <div className="row m-1 border-bottom " style={{ fontWeight: 'bold' }}>
                                <p className=" col-md-4 mt-1 d-flex  mt-2" style={{ justifyContent: 'center' }}>Reference No</p>
                                <p className=" col-md-4 mt-1 d-flex  mt-2" style={{ justifyContent: 'center' }}>Date</p>
                                <p className=" col-md-4 mt-1 d-flex  mt-2" style={{ justifyContent: 'center' }}>Amount</p>

                              </div>
                            </div>
                            {/* <Scrollbar style={{height:50+'px'}}> */}
                            <div className="card-body" style={{ height: 175 + 'px' }}>
                              <div className="row " style={{ overflowY: 'auto', height: 100 + "%", position: 'relative' }}>

                                {payrowData.map(lead => (
                                  <div className="row m-1 border-bottom " >
                                    <p className=" col-md-4 mt-1 d-flex  mt-2" style={{ justifyContent: 'center' }}>{lead.refNumber}</p>
                                    <p className=" col-md-4 mt-1 d-flex  mt-2" style={{ justifyContent: 'center' }}>{lead.date}</p>
                                    <p className=" col-md-4 mt-1 d-flex  mt-2" style={{ justifyContent: 'center' }}>₹{lead.amount.toLocaleString("en-IN")}</p>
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
                <div className="col col-md p-0" style={{ WebkitFilter: ' drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))', filter: 'drop-shadow(0px 3px 6px rgba(2, 1, 2, 0.10))' }} >
                  <div className="col  border  bg-body  rounded-3 p-0  m-1" style={{ height: 100 + '%' }}>

                    <div className="d-flex p-2 border-bottom ">
                      <p className=" col col-sm-11" style={{ fontSize: 1 + 'rem', margin: 0, textAlign: 'start', paddingLeft: 8 + 'px' }}>Files</p>
                      <FileIcon className="col col-sm-1" style={{ width: 25 + 'px', height: 25 + 'px' }} />
                    </div>

                    <div className="row m-1 " >


                      <div className="col col-md-3" style={{ borderRight: 1 + 'px solid black' }}>
                        <p style={{ fontWeight: 'bold' }}>Prospect</p>
                        <br />
                        <div className="row d-flex" >
                          <p className={prospectFileUploadName ? "col col-md-10 p-0" : "col col-md-12 p-0"}>{prospectFileUploadName ? prospectFileUploadName : <img className="nofile" style={{ height: 35 + 'px', width: 35 + 'px' }} src={nofile}></img>}</p>
                          {prospectFileUploadName ? <p className="col col-md-2"> {/*<a href={`${window.baseUrl}requirement/download/oneDrive/docs?id=${window.Id}&fileName=${prospectFileUploadName}`} download> </a> */}  <DownloadIcon1 style={{ width: 20 + 'px', height: 20 + 'px', marginLeft: 15 + 'px', cursor: "pointer" }} onClick={e => ProspectFileDownload(prospectFileUploadName)} />
                          </p> : null}
                        </div>
                      </div>

                      <div className="col col-md-3" style={{ borderRight: 1 + 'px solid black' }}>
                        <p style={{ fontWeight: 'bold' }}>Qualified Lead</p>
                        <br />
                        <div className="row d-flex" >
                          <p className={expFormName ? "col col-md-10 p-0" : "col col-md-12 p-0"}>{expFormName ? expFormName : <img className="nofile" style={{ height: 35 + 'px', width: 35 + 'px' }} src={nofile}></img>}</p>
                          {expFormName ? <p className="col col-md-2"> <DownloadIcon1 style={{ width: 20 + 'px', height: 20 + 'px', marginLeft: 15 + 'px', cursor: "pointer" }} onClick={e => summary_qlfiles_download(expFormName)} />
                          </p> : null}
                        </div>
                      </div>

                      <div className="col col-md-3" style={{ borderRight: 1 + 'px solid black' }}>
                        <p style={{ fontWeight: 'bold' }}>PO</p>
                        <br />
                        <div className="row d-flex" >
                          <p className={fileName ? "col col-md-10 p-0" : "col col-md-12 p-0"}>{fileName ? fileName : <img className="nofile" style={{ height: 35 + 'px', width: 35 + 'px' }} src={nofile}></img>}</p>
                          {fileName ? <p className="col col-md-2"> <DownloadIcon1 style={{ width: 20 + 'px', height: 20 + 'px', marginLeft: 15 + 'px', cursor: "pointer" }} onClick={e => summary_pofiles_download(fileName)} />
                          </p> : null}
                        </div>    </div>

                      <div className="col col-md-3" style={{ borderRight: 1 + 'px solid black' }}>
                        <p style={{ fontWeight: 'bold' }}>Invoice</p>
                        <br />
                        <div className="row d-flex" >
                          <p className={invoiceFileUploadsName ? "col col-md-10 p-0" : "col col-md-12 p-0"} style={{ textAlign: 'center' }}>{invoiceFileUploadsName ? invoiceFileUploadsName : <img className="nofile" style={{ height: 35 + 'px', width: 35 + 'px' }} src={nofile}></img>}</p>
                          {invoiceFileUploadsName ? <p className="col col-md-2 p-0"><DownloadIcon1 style={{ width: 20 + 'px', height: 20 + 'px', marginLeft: 15 + 'px', cursor: "pointer" }} onClick={e => summary_ivfiles_download(invoiceFileUploadsName)} />
                          </p> : null}
                        </div>

                      </div>
                      <div className="col col-md-3" style={{ height: 100 + 'px', overflow: 'scroll' }} >
                        <p style={{ fontWeight: 'bold' }}>Payment</p>
                        <br />
                        <div className="row d-flex"  >
                          {payrowData.map(lead => (
                            <>
                              <p className="col col-md-10 p-0" style={{ textAlign: 'center' }}>  {lead.paymentDoc != 'empty' ? lead.paymentDoc : <img className="nofile" style={{ height: 35 + 'px', width: 35 + 'px' }} src={nofile}></img>}</p>
                              <p className="col col-md-2 p-0">{lead.paymentDoc != 'empty' ? <DownloadIcon1 style={{ width: 20 + 'px', height: 20 + 'px', marginLeft: 25 + 'px', cursor: "pointer" }} onClick={e => summary_payfiles_download(lead.paymentDoc)} /> : null}</p>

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
        </TabPanel> : null}
        <TabPanel value={value} index={window.Id != null ? 1 : 0}>
          <div>
            <div className="container-fluid">
              <div className="row mt-5 shadow-lg p-2 rounded-4 ">
                <div className="col col-sm-6 col-md-2 mt-1">
                  <div className="card shadow-lg ">
                    <div className="card-body">
                      <div className><BsFileEarmarkBinaryFill style={{ fontSize: 20, color: "#2d62ed" }} /></div>
                      <h6 className="card-title">Requirement number</h6>
                      <h7>{seqNumber}</h7>
                    </div>
                  </div>
                </div>
                <div className="col col-sm-6 col-md-2 mt-1">
                  <div className="card shadow-lg">
                    <div className="card-body">
                      <div><BsPersonCircle style={{ fontSize: 20, color: "#2d62ed" }} /></div>
                      <h6>Sales Spoc</h6>
                      <h7>{user}</h7>
                    </div>
                  </div>
                </div>
                <div className="col col-sm-6 col-md-2 mt-1">
                  <div className="card shadow-lg">
                    <div className="card-body">
                      <div><BsPersonPlusFill style={{ fontSize: 20, color: "#2d62ed" }} /></div>
                      <h6>Delivery Spoc</h6>
                      <h7>{delivery_spoc}</h7>
                    </div>
                  </div>
                </div>
                <div className="col col-sm-6 col-md-2 mt-1">
                  <div className="card shadow-lg">
                    <div className="card-body">
                      <div><BiRupee style={{ fontSize: 20, color: "#2d62ed" }} /></div>
                      <h6>Estimated Cost</h6>
                      <h7>{reqTotalExpense}</h7>
                    </div>
                  </div>
                </div>
                <div className="col col-sm-6 col-md-2 mt-1">
                  <div className="card shadow-lg">
                    <div className="card-body">
                      <div><BsFileEarmarkDiffFill style={{ fontSize: 20, color: "#2d62ed" }} /></div>
                      <h6>PO Value</h6>
                      <h7>{requirementPoValue}</h7>
                    </div>
                  </div>
                </div>
                <div className="col col-sm-6 col-md-2 mt-1">
                  <div className="card shadow-lg">
                    <div className="card-body">
                      <div><BsCalendarEvent style={{ fontSize: 20, color: "#2d62ed" }} /></div>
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
                      <input class="form-control" aria-label="Default select example" value={lead_generation} readOnly={true}>
                      </input>
                    </div>
                  </div>
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                      <span className="col col-sm-2 col-md-5  input-group-text">Customer Name <span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span></span>
                      {(user_authority.includes(5) || user_authority.includes(3)) ?
                        <select class="form-select" aria-label="Default select example" required value={customerName} onChange={(e) => { customerchange(e) }}>
                          <option value=''></option>  
                          {customer.map(lead => (
                            <option value={lead}> {lead}</option>
                          ))}
                        </select> : <input class="form-control" aria-label="Default select example" value={customerName} readOnly={true}>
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
                      <span className="col col-sm-2 col-md-5 input-group-text">Contact Person <span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span></span>
                      {(user_authority.includes(5) || user_authority.includes(3)) ?
                        <select class="form-select" aria-label="Default select example" required value={contact_person_name} onChange={(e) => { contactperson(e); setContact_person_name(e.target.value) }}  >
                          <option value=''></option>
                          {conPerName.map(lead => (
                            <option value={lead.contactPersonDetails[0].conPerName} > {lead.contactPersonDetails[0].conPerName}</option>
                          ))}
                        </select> : <input class="form-control" aria-label="Default select example" value={contact_person_name} readOnly={true}>
                        </input>}
                    </div>
                  </div>
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                      <span className="col col-sm-2 col-md-5 input-group-text">Mobile <span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span></span>
                      <input class="form-control" type="number" aria-label="Default select example" value={conPerMob} readOnly={true} required>
                      </input>
                    </div>
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                      <span className=" col col-sm-2 col-md-5  input-group-text">Mode of Delivery</span>
                      <select class="form-select" aria-label="Default select example" value={mode_of_delivery} onChange={(e) => setMode_of_delivery(e.target.value)}>
                        <option value=''></option>
                        {modl.map(lead => (
                          <option value={lead.value} > {lead.value}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                      <span className="col col-sm-2 col-md-5  input-group-text">Company<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span></span>
                      <select class="form-select" aria-label="Default select example" value={company} onChange={(e) => setCompany(e.target.value)}>
                        <option value=''></option>
                        {comp.map(lead => (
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
                        {tech.map(lead => (
                          <option value={lead.value}> {lead.value}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                      <span className="col col-sm-2 col-md-5  input-group-text">Other Tech</span>
                      <input class="form-control" aria-label="Default select example" readOnly={flag_check} value={altTech} onChange={(e) => setAltTech(e.target.value)}>
                      </input>
                    </div>
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                      <div className="col-md-5">
                        <span className="input-group-text">Training Month<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span></span>
                      </div>
                      <div className="col-md-7">
                        <DatePicker
                          className="form-control" aria-label="Default select example"
                          selected={reqMonth}
                          minDate={new Date(new Date().getFullYear(), new Date().getMonth())}
                          maxDate={addDays(new Date(), 365)}
                          onChange={(date) => setReqMonth(date)}
                          dateFormat="MM/yyyy"
                          showPreviousMonths="false"
                          showMonthYearPicker
                          popperPlacement="top"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                      <span className="col col-sm-2 col-md-5  input-group-text">Days</span>
                      <input class="form-control" type="number" aria-label="Default select example" style={{ textAlign: "left" }} value={training_duration} onChange={(e) => setTraining_duration(e.target.value)}>
                      </input>
                    </div>
                  </div>
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                      <span className="col col-sm-2 col-md-5  input-group-text">Course Code</span>
                      <input class="form-control" aria-label="Default select example" value={course_code} onChange={(e) => setCourse_code(e.target.value)}>
                      </input>
                    </div>
                  </div>
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                      <span className="col col-sm-2 col-md-5  input-group-text">Course Name</span>
                      <input class="form-control" aria-label="Default select example" value={course_name} onChange={(e) => setCourse_name(e.target.value)}>
                      </input>
                    </div>
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                      <span className="col col-sm-2 col-md-5  input-group-text">Total Participants</span>
                      <input class="form-control" aria-label="Default select example" type={"number"} style={{ textAlign: "left" }} value={total_participant} onChange={(e) => setTotal_participant(e.target.value)}>
                      </input>
                    </div>
                  </div>
                  <div className=" col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                      <span className="col col-sm-2 col-md-5  input-group-text">Location</span>
                      <input class="form-control" aria-label="Default select example" value={reqLocation} onChange={e => { setReqLocation(e.target.value) }}>
                      </input>
                    </div>
                  </div>
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className=" input-group">
                      <span className="col col-sm-2 col-md-5  input-group-text">Delivery Spoc</span>

                      <select className="form-select" value={delivery_spoc} onChange={(e) => setDelivery_spoc(e.target.value)}>
                        <option value=''></option>
                        {del_spc.map(lead => (
                          <option value={lead}> {lead}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className=" col-sm-12  col-md-3 mt-1">
                    <div className=" input-group">
                      <span className="col col-sm-2 col-md-5  input-group-text">Sales spoc <br /> ReAssign</span>
                      <select className="form-select" value={sales_spoc} onChange={(e) => setSales_spoc(e.target.value)}>
                        <option value=''></option>
                        {sale_spc.map(lead => (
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
                      <textarea class="form-control" style={{ resize: "none" }} aria-label="Default select example" value={reqRemarks} onChange={(e) => setReqRemarks(e.target.value)}>
                      </textarea>
                    </div>
                    {/* </div> */}
                  </div>
                  <div className="col-sm-12 col-md-3 mt-1"></div>
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div class="col savendsubmit">
                      {(user_authority.includes(5) || user_authority.includes(3)) && window.Id == null ? <button class="btn btn-primary btn-sm" onClick={handleSubmit()}>SAVE</button> : null}
                      {(user_authority.includes(5) || user_authority.includes(3)) && (lead_generation === "Opportunity" && (salesSpocId === localStorage.getItem("user_id"))) && window.Id != null ? <button class="btn btn-primary btn-sm" onClick={updateHandleSubmit()}>Update</button> : null}
                    </div>
                  </div>
                  <div className="col-sm-12 col-md-3 mt-1">
                    <div className="col">
                      {window.Id != null && prospectFileUploadName != ""
                        ?
                        <div className='row heightaln'>

                          <div className='col-12 col-md-5 '>
                            <DownloadIcon className='profileicon' style={{ cursor: "pointer" }} onClick={e => ProspectFileDownload(prospectFileUploadName)} />
                            {(user_authority.includes(5) || user_authority.includes(3)) && (salesSpocId === localStorage.getItem("user_id")) ?
                              <DeleteOutlineIcon className='profileicon' style={{ cursor: "pointer" }} onClick={e => prospectFileDelete(prospectFileUploadName)} /> : null}
                            {(user_authority.includes(5) || user_authority.includes(3)) && (salesSpocId === localStorage.getItem("user_id")) ?
                              <label>
                                <input style={{ display: "none" }} type={"file"} accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" onChange={e => { uploadProspectFile(e) }} ></input>
                                <FaRegPlusSquare style={{ cursor: "pointer" }} className='addfile' />
                              </label> : null}
                          </div>
                          <div>
                            <input className='inptTxtWdth' type={"text"} value={prospectFileUploadName} readOnly></input>
                          </div>
                        </div>
                        :
                        <div>
                          <input class="form-control fs2 " type="file" aria-label="Default select example" accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" multiple onChange={e => { uploadProspectFile(e) }}></input>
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
          <TabPanel value={value} index={window.Id != null ? 2 : 1}>
            <div className="container-fluid">
            {loading ? ( <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
              }}
            >
              <ClipLoader color="#36d7b7" size={50} />
              </div>
            ) : (
              <div className="row mt-5 p-1 col-gap shadow  bg-body  rounded">
                <div className="col-md-3 mt-2 ">
                  <h5>Training Confirmation</h5>
                  <div className="row p-1 shadow border  bg-body  rounded-3">
                   {/* <div className=" input-group mt-1">
                      <span className="col-md-5 input-group-text">Trainer</span>

                      <select class=" col-md-7 form-select" aria-label="Default select example" value={trainer_id} onChange={handChange}>
                        <option></option>
                        {trainerdata.map((data) => (
                          <option value={data.id + "," + data.name}>{data.name}</option>
                        ))}
                      </select>
                    </div>*/}
                    <div className=" input-group mt-1">
                      <span className="col-md-5 input-group-text">Trainer</span>
                      <input class=" col-md-7 form-control" aria-label="Default select example" onClick={handleInputClick} value={trainerName} onChange={handChange} readOnly></input>
                      <Modal show={showModal} onHide={handleClose1}>
        <Modal.Header closeButton>
          <Modal.Title>Trainer Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <div className="ag-theme-alpine" style={{ height: 250 }}>
        <AgGridReact
          ref={gridRef}
          rowData={trainerdata}
          columnDefs={columndef1}
          defaultColDef={defaultColDef}
          
        />
      </div>
        </Modal.Body>
        
      </Modal>

                    </div>
                    <div className=" input-group mt-1">
                      <span className="col-md-5 input-group-text">Company</span>
                      <input class=" col-md-7 form-control" aria-label="Default select example" readOnly value={trainerCompany}></input>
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
                    {/* <div className="row "> */}
                      <div className="input-group mt-1">
                        <span className=" input-group-text col-md-4">Tech Call</span>
                        <Stack className="form-control col-md-7" direction={"row"} spacing={1} alignItems={"center"}>
                          <Switch inputProps={{ "aria-label": "ant design" }} checked={checktechcall} onChange={(e) => { { setChecktechcall(e.target.checked) } }}>
                          </Switch>
                          <input class="form-control" type="date" disabled={!checktechcall} value={techCallDate} style={{ width: 65 + "%" }} onChange={(e) => { { setTechCallDate(e.target.value) } }} />
                        </Stack>
                      </div>
                    {/* </div> */}
                    <div className=" input-group mt-1 ">
                      <span className="col-md-5 input-group-text">Available Dates</span>
                      <input class=" col-md-8 form-control" aria-label="Default select example" placeholder="DD-MM-YYYY,..." value={trainerAvalibalDates} onChange={e => setTrainerAvalilableDates(e.target.value)}></input>
                    </div>
                  </div>
                  <div className="row p-1 mt-3 shadow border  bg-body  rounded-3">
                    <div className=" input-group">
                      <span className="col-md-5 input-group-text" >Course Code</span>
                      <input class="form-control" aria-label="Default select example" value={precourseCode} onChange={e => { setPrecourseCode(e.target.value) }}  ></input>
                    </div>
                    <div className=" input-group mt-1">
                      <span className="col-md-5 input-group-text">Course Name</span>
                      <input class="form-control" aria-label="Default select example" value={precourseName} required onChange={e => { setPrecourseName(e.target.value) }}></input>
                    </div>
                    <div className=" input-group mt-1">
                      <span className="col-md-5 input-group-text">Location</span>
                      <input class="form-control" aria-label="Default select example" value={prelocation} required onChange={e => { setPrelocation(e.target.value) }}></input>
                    </div>
                    <div className=" input-group mt-1">
                      <span className="col-md-4 input-group-text">Days</span>
                      <input class="form-control" aria-label="Default select example" type="number" style={{ textAlign: "right" }} value={days} onChange={e => { setDays(e.target.value) }}></input>
                      <span className="col-md-2 input-group-text">Pax</span>
                      <input class="form-control" aria-label="Default select example" type="number" style={{ textAlign: "right" }} value={preTotalParticipants}
                        onChange={e => { setPreTotalParticipants(e.target.value) }}></input>
                    </div>
                    <div className=" input-group mt-1" >
                      
                          <span className="input-group-text col-md-5">Month</span>
                        
                        <div className="col-md-7">
                          <DatePicker
                            className="form-control date-picker" aria-label="Default select example"
                            selected={pre_month}
                            minDate={new Date(new Date().getFullYear(), new Date().getMonth())}
                            maxDate={addDays(new Date(), 365)}
                            onChange={(date) => setPre_month(date)}
                            dateFormat="MM/yyyy"
                            showPreviousMonths="false"
                            showMonthYearPicker
                            popperPlacement="top" />
                          
                        </div>
                      
                    </div>
                    
                  </div>
                  <div className="row p-1 mt-3 shadow border  bg-body  rounded-3">
                  <div className=" input-group mt-1">
                      <span className="col-md-5 input-group-text">Delivery Spoc <br /> ReAssign</span>
                      <select class=" col-md-7 form-select" aria-label="Default select example" value={deliverySpoc} onChange={e => { setDeliverySpoc(e.target.value) }}>
                        <option></option>
                        {deliverySpocList.map((data) => (
                          <option value={data}>{data}</option>
                        ))}
                      </select>
                    </div>
                    {(user_authority.includes(4) || user_authority.includes(6)) && (localStorage.getItem("user_id") === loggedInDeliverySpocId) ?
                    <div style={{textAlign:"center"}}>
                    <button  type="button" className=" col-md-6 mt-1 btn btn-primary" onClick={e => {deliverySpocReassign(deliverySpoc)}} >Reassign</button>
                    </div>:null}
                    </div>
                </div>
                <div className="col-md-8 mt-2 shadow border  bg-body  rounded-3">
                  <h6><span style={{ float: "left", marginLeft: 20 + "px" }}>Forex Last updated@: {forexLastUpdatedDate}</span>Expense Heads</h6>
                  <div className="row">
                  </div>
                  <div className="row mt-1 col-gap">
                    <div className="col-md-7 p-1 shadow-lg  bg-body  rounded-3">
                      <div className=" input-group">
                        <span className="col-md input-group-text">Forex</span>
                        <span className="col-md input-group-text">USD -<FaDollarSign fa-lg /></span>
                        <span className="col-md input-group-text">SGD -<FaDollarSign fa-lg /></span>
                        <span className="col-md input-group-text">EUR -<FaEuroSign fa-lg /></span>
                      </div>
                      <div className="input-group mt-1">
                        <div className="row">
                          <div className="input-group">
                            <span className="col-md input-group-text">Today Rate</span>
                            <input className="col form-control" value={usd} style={{ textAlign: "right" }} readOnly type={"number"}></input>
                            <input className="col form-control" value={sgd} style={{ textAlign: "right" }} readOnly type={"number"}></input>
                            <input className="col form-control" value={eur} style={{ textAlign: "right" }} readOnly type={"number"}></input>
                          </div>
                          <div className="input-group">
                            <span className="col-md input-group-text">Buffer</span>
                            <input className="col form-control" value={bufferUsd.toLocaleString()} style={{ textAlign: "right" }} id="bufferUSD" type={"number"} onChange={(e) => { setBufferUsd(e.target.value) }}></input>
                            <input className="col form-control" value={bufferSgd.toLocaleString()} style={{ textAlign: "right" }} id="bufferSGD" type={"number"} onChange={(e) => { setBufferSgd(e.target.value) }}></input>
                            <input className="col form-control" value={bufferEur.toLocaleString()} style={{ textAlign: "right" }} id="bufferEUR" type={"number"} onChange={(e) => { setBufferEur(e.target.value) }}></input>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4 shadow border  bg-body  rounded-3 ">
                      <div className=" input-group mt-2">
                        <span className="col-md-5 input-group-text">Total Expense</span>
                        <input class=" col-md-7 form-control" aria-label="Default select example" style={{ textAlign: "right" }} readOnly={true} id="totalExpense" value={totalSum}></input>
                      </div>
                      <div className=" input-group mt-2">

                        {checkDeliveryExpense === "Update" && expFormName != null
                          ?
                          <div className='row heightaln'>

                            <div className='col-12 col-md-5 '>
                              <DownloadIcon className='profileicon' style={{ cursor: "pointer" }} onClick={e => fileDownload(expFormName)} />
                              {(user_authority.includes(4) || user_authority.includes(6)) && (localStorage.getItem("user_id") === loggedInDeliverySpocId) ? <DeleteOutlineIcon className='profileicon' style={{ cursor: "pointer" }} onClick={e => fileDelete(expFormName, "expForm")} /> : null}
                              {(user_authority.includes(4) || user_authority.includes(6)) && (localStorage.getItem("user_id") === loggedInDeliverySpocId) ? <label>
                                <input style={{ display: "none" }} type={"file"} accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" onChange={e => { setexpForm(e.target.files[0]); setexpFormName(e.target.files[0].name) }} ></input>
                                <FaRegPlusSquare style={{ cursor: "pointer" }} className='addfile' />
                              </label> : null
                              }
                            </div>
                            <div>
                              <input className='inptTxtWdth' type={"text"} value={expFormName} readOnly></input>
                            </div>
                          </div>
                          :
                          <div style={{overflow:"auto"}}>
                            <input type="file" name="reg_form" id="file-upload-reg" accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" onChange={e => { setexpForm(e.target.files[0]); setexpFormName(e.target.files[0].name) }}></input>
                          </div>
                        }
                      </div>
                    </div>
                  </div>
                  <div className="row-lg mt-2  shadow bg-body rounded">
                    <div className="row">
                      <div className="col-md-2"><span className="col-md">Travel</span></div>
                      <div class="col  form-check form-switch">
                        <input class="form-check-input" type="checkbox" name="Travel" checked={checkTravel} onChange={(e) => { { setCheckTravel(e.target.checked) }; acTableRows(e); }} />
                      </div>

                      <div className="col-md-3"><span className="col-md">Accomodation</span></div>
                      <div class="col  form-check form-switch">
                        <input class="form-check-input" type="checkbox" name="Accommodation" checked={checkAccom} onChange={(e) => { { setCheckAccom(e.target.checked) }; acTableRows(e); }} />
                      </div>
                      <div className="col-md-3"><span className="col-md">Per-Diem</span></div>
                      <div class="col  form-check form-switch">
                        <input class="form-check-input" type="checkbox" name="Perdiem" checked={checkPerDiem} onChange={(e) => { { setCheckPerDiem(e.target.checked) }; acTableRows(e); }} />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-2"><span className="col-md">visa</span></div>
                      <div class="col  form-check form-switch">
                        <input class="form-check-input" type="checkbox" name="visa" checked={checkVisa} onChange={(e) => { { setCheckVisa(e.target.checked) }; acTableRows(e); }} />
                      </div>
                      <div className="col-md-3"><span className="col-md">Local Charges</span></div>
                      <div class="col  form-check form-switch">
                        <input class="form-check-input" type="checkbox" name="Local Conve" checked={checkLocalCharges} onChange={(e) => { { setChecklocalCharges(e.target.checked) }; acTableRows(e); }} />
                      </div>

                      <div className="col-md-3"><span className="col-md">Venue</span></div>
                      <div class="col  form-check form-switch">
                        <input class="form-check-input" type="checkbox" name="Venue" checked={checkVenue} onChange={(e) => { { setCheckVenue(e.target.checked) }; acTableRows(e); }} />
                      </div>
                    </div></div>
                  <div className="row-lg p-2 mt-2 shadow  bg-body  rounded-3">
                    <div className="row mt-2">
                      {/* <PreComTable/> */}
                      <div>
                        {(user_authority.includes(4) || user_authority.includes(6)) && checkInvoiceSubmit ? <div className="row">
                          <div className="col-md-4 ms-auto">
                            Add New Expense &nbsp;
                            <AddToPhotosIcon style={{ cursor: "pointer" }} onClick={(e) => { addTableRows() }} />
                          </div>
                        </div> : null}
                        <div className="ag-theme-alpine" style={{ height: 250 }}>
                          <AgGridReact
                            ref={gridRef}
                            rowData={rowsData}
                            editType={'fullRow'}
                            columnDefs={columnDefs}
                            singleClickEdit={true}
                            defaultColDef={defaultColDef}
                            rowSelection={'multiple'}
                            alwaysShowHorizontalScroll={true}
                            rowHeight={rowHeight}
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
                          <textarea class="form-control" id="exampleFormControlTextarea1" style={{ resize: "none" }} value={preConRemarks} onChange={e => { setPreConRemarks(e.target.value) }} rows="2"></textarea>
                        </div>
                        <div className="col-md-2 mt-3">
                          {(user_authority.includes(4) || user_authority.includes(6)) && (checkInvoiceSubmit && checkProspectSubmit && (localStorage.getItem("user_id") === loggedInDeliverySpocId)) ? <button class="btn btn-primary btn-sm" onClick={(e) => { submitPreConfirmation() }}>SAVE</button> : null}
                        </div></div>
                    </div></div>
                </div>
              </div>
                        )}
                        
            </div>
          </TabPanel>}
        <TabPanel value={value} index={window.Id != null ? 3 : 2}>
          <div className="container-fluid">
            <div className="row p-2 mt-5  col-gap shadow-lg  bg-body rounded">
              <div className="col-md-6  shadow-s border p-3 mt-1 bg-body rounded">
                <div className="row">
                  <div className="col">
                    <div className="row">
                      <div className="col-md-4 mt-1">
                        <div className="input-group">
                          <span className="col col-md-4 col-sm-1 input-group-text">Days</span>
                          <input className="col-md-4 form-control" style={{ textAlign: "right", background: "#f1f1f1" }} readOnly value={propTotalDays}></input>
                        </div>
                      </div>
                      <div className=" col-md-4 mt-1">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-4 input-group-text">Pax</span>
                          <input className="col-md-4 form-control" style={{ textAlign: "right", background: "#f1f1f1" }} readOnly value={propTotalParticipants}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-1">
                        <div className="input-group">
                          <span className="col col-sm-2 col-md-5 input-group-text">Quote/Day</span>
                          <input className="col-md-4 form-control" type={"number"} value={costPerDay} readOnly={hide} style={{ textAlign: "right" }} onChange={e => { setCost(e) }}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-3">
                        <div className="input-group ">
                          <h6>ReMarketer : {remarketPercent}%</h6>
                          <input className="col-md-4 form-range" type="range" min={0} max={15} step={1} value={remarketPercent} readOnly={hide} onChange={e => { setremarket(e) }}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-3">
                        <div className="input-group ">
                          <h6>Contingency : {contingencyPercent}%</h6>
                          <input className="col-md-4 form-range" type="range" min={5} max={15} step={1} value={contingencyPercent} readOnly={hide} onChange={e => { setContin(e) }}></input>
                        </div>
                      </div>
                    </div>
                    <div className="row mt-2">
                    <div className="col-md-5">
                        <div className="input-group">
                          <span className="input-group-text col-md-6">Trainer Name</span>
                          <input className="col-md-2 form-control" style={{  background: "#f1f1f1" }} readOnly value={trainerName}></input>
                        </div>
                      </div>
                      <div className=" col-md-7">
                        <div className="input-group col-md-8">
                          <span className="input-group-text col-md-4">Curriculum</span>
                          <input className="col-md-6 form-control" style={{  background: "#f1f1f1" }} readOnly value={expFormName}></input>
                          <div className="col-md-2 mt-3">    
                          <DownloadIcon className='profileicon1' style={{ cursor: "pointer" }} onClick={e => fileDownload(expFormName)} />
                          </div> 
                          </div>
                      </div>
                      </div>

                      <div className="row mt-3">
                      <div className="col-md-8">
                        <div className="input-group">
                          <span className="input-group-text col-md-4">Trainer Profile</span>
                          <input className="col-md-2 form-control" style={{  background: "#f1f1f1" }}  value={viewtrainer} readOnly></input>
                          <div className="col-md-2 mt-3"><DownloadIcon
                          className="profileicon2" style={{ cursor: "pointer" }} onClick={e => {
                            
                            profiledownload(downId,viewtrainer);
                          }}
                      />
      </div>
                          </div>
                        
                      </div>
                    </div>
                    <div className="row mt-3">
                    <div className=" col-md-7">
                        <div className="input-group">
                          <span className="input-group-text col-md-4">Available Dates</span>
                          <input className="col-md-2 form-control" style={{  background: "#f1f1f1" }} readOnly value={trainerAvalibalDates}></input>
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
                          <input className="col-md-4 form-control" style={{ textAlign: "right", background: "#f1f1f1" }} value={reqTotalExpense} readOnly></input>
                        </div>
                      </div>
                      <div className="col-md-12 mt-3">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">ReMarketer</span>
                          <input className="col-md-4 form-control" style={{ textAlign: "right", background: "#f1f1f1" }} readOnly value={remarketer.toLocaleString("en-IN")}></input>
                        </div>
                      </div>
                      <div className="col-md-12 mt-3">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Contingency</span>
                          <input className="col-md-4 form-control" style={{ textAlign: "right", background: "#f1f1f1" }} readOnly value={contingency.toLocaleString("en-IN")}></input>
                        </div>
                      </div>
                      <div className="col-md-12 mt-3 ms-auto">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 font-weight-bold input-group-text">Total Expenses</span>
                          <input className="col-md-4 form-control font-weight-bold" style={{ textAlign: "right", background: "#f1f1f1" }} readOnly value={salesExpenses.toLocaleString("en-IN")} /*value={(Number(reqTotalExpense.replace(/,/g, '')) + contingency).toLocaleString("en-IN")}*/ ></input>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="row">
                      <div className="col-md-12 mt-1">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Total Quote Value</span>
                          <input className="col-md-4 form-control" readOnly style={{ textAlign: "right", background: "#f1f1f1" }} value={totalOrderValue.toLocaleString("en-IN")}></input>
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-12 mt-1">
                        {checkCostPerDay ? <div>Please save the form before proceeding to next step.</div> : null}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6 ags ag-theme-alpine shadow-s border  p-3 mt-1  bg-body rounded ">
                <div className="ag-theme-alpine" style={{ height: 250 }}>
                  <AgGridReact ref={gridRef} rowData={propRowsData} editType={'fullRow'} columnDefs={propColumnDefs} singleClickEdit={true} defaultColDef={defaultColDef} />
                </div>
              </div>
              <div className="col-md-5  shadow-s border  mt-1  bg-body rounded ">
                <div className="row">
                  <div className="col-md-6">
                    <div className="row">
                      <div className="input-group mt-4">
                        <span className="col col-sm-1 col-md-5 input-group-text">Gross Profit</span>
                        <input className="col-md-6 form-control" style={{ textAlign: "right", background: "#f1f1f1" }} readOnly value={isNaN(revenue) ? 0 : revenue.toLocaleString("en-IN")}></input>
                      </div>
                      <div className="input-group mt-2">
                        <span className="col col-sm-1 col-md-5 input-group-text">Profit %</span>
                        <input className="col-md-6 form-control" style={{ textAlign: "right", background: grossProfitPercent < 15 ? "red" : grossProfitPercent >= 15 && grossProfitPercent <= 30 ? "yellow" : "lightGreen" }} value={grossProfitPercent < -1000 ? -1000 : grossProfitPercent.toFixed(2)}></input>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <GaugeChart
                      nrOfLevels={15}
                      colors={["red", "yellow", "lightGreen"]}
                      textColor={"black"}
                      arcWidth={0.3}
                      percent={grossProfitPercent > 0 ? grossProfitPercent / 100 : 0}
                    />
                  </div>
                  <div className="col-md">
                    <div className="row">
                      <div className="input-group mt-2">
                        <span className="col col-sm-1 col-md-4 input-group-text">Remarks</span>
                        <textarea className="col-md-8 form-control" style={{ resize: "none" }} rows="1" value={propRemarks} readOnly={read} onChange={e => { setPropRemarks(e.target.value) }}></textarea>
                      </div>
                    </div>
                    {user_authority.includes(5) && grossProfitPercent < 15 ? <div>
                      <span style={{ color: "red", fontSize: "small" }}> *Gross Profit &lt; 15%, request will be submitted for Manager's Approval.</span>
                    </div> : null}
                    {(user_authority.includes(3) && salesSpocId !== localStorage.getItem("user_id")) ? <div className="row">
                      <div className="input-group mt-2">
                        <span className="col col-sm-1 col-md-4 input-group-text">Manager Remarks</span>
                        <textarea className="col-md-6 form-control" style={{ resize: "none" }} rows="1" value={propManagerRemarks} onChange={e => { setPropManagerRemarks(e.target.value) }}></textarea>
                      </div>
                    </div> : null}
                    {(user_authority.includes(5) && (propManagerRemarks !== null && propManagerRemarks.trim() !== "")) ? <div className="row">
                      <div className="input-group mt-2">
                        <span className="col col-sm-1 col-md-4 input-group-text">Manager Remarks</span>
                        <textarea className="col-md-6 form-control" style={{ resize: "none" }} rows="1" value={propManagerRemarks} onChange={e => { setPropManagerRemarks(e.target.value) }}></textarea>
                      </div>
                    </div> : null}
                  </div>
                </div>
                <div className="row">
                  {(user_authority.includes(5) || user_authority.includes(3)) && (checkInvoiceSubmit && checkQualifiedSubmit && (salesSpocId === localStorage.getItem("user_id"))) ?


                    <div className="col-md-8 mt-2">
                      <div className="row">
                        {/* <div className="col-md-3">
                     <Stack>
                      <Switch value={managermail}  onChange={(e) => {{setManagermail(e.target.checked)}}}>
                      </Switch></Stack>  </div>  */}
                        <div className="col">
                          <button type="button" class="btn btn-primary btn-sm" disabled={user_authority.includes(3) && grossProfitPercent < 15 ? true : false} onClick={e => { propHandleSubmit(e, "save") }}>save</button></div></div> </div> : null}
                  {(user_authority.includes(5) || user_authority.includes(3)) && grossProfitPercent < 15 && (checkInvoiceSubmit && checkQualifiedSubmit && (salesSpocId === localStorage.getItem("user_id"))) ?
                    <div className="col-md-2 mt-2">
                      <button type="button" class="btn btn-primary btn-sm" style={{ marginLeft: 10 }} onClick={e => { propHandleSubmit(e, 'rework'); }} >Re-Work</button>
                    </div>
                    : null}

                </div>


                {user_authority.includes(3) && checkManagerConsent == true ? <div className="row mt-2 p-1">
                  <div className="col">
                    <button type="button" className="btn btn-primary btn-sm" onClick={e => { handleApproveReject(e, 'Approved') }}>Approve</button>
                  </div>
                  <div className="col">
                    <button type="button" className="btn btn-primary btn-sm" onClick={e => { handleApproveReject(e, 'Rejected') }}>Reject</button>
                  </div>
                </div> : null}
              </div>
            </div>
          </div>
        </TabPanel>

        {/* /preclosure page */}
        <TabPanel value={value} index={window.Id != null ? 4 : 3}>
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
                        From Date<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span>
                      </span>
                      <input
                        className="col form-control"
                        type="date"
                        id="fromdate1"
                        value={fromdate}
                        required={true}
                        onChange={(e) => setFromdate(e.target.value)}
                      ></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2">
                    <div className="input-group">
                      <span className="col col-md-5 col-sm-4 input-group-text">
                        To Date<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span>
                      </span>
                      <input
                        className="col-md-4 form-control"
                        type="date"
                        id="todate1"
                        min={fromdate}
                        value={todate}
                        required={true}
                        onChange={(e) => setTodate(e.target.value)}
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
                        required={true}
                        onChange={(e) => setZone(e.target.value)}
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
                        required={true}
                        onChange={(e) => setDays(e.target.value)}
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
                        required={true}
                        onChange={(e) => setHours(e.target.value)}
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
                        required={true}
                        onChange={(e) => setTimings(e.target.value)}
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
                        required={true}
                        onChange={(e) => setName(e.target.value)}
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
                        required={true}
                        onChange={(e) => setNumber(e.target.value)}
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
                        required={true}
                        onChange={(e) => setVenue(e.target.value)}
                      ></input>
                    </div>
                  </div>
                </div>

                <div className="row mt-4">
                  <div className="col-md-4">
                    <div className="input-group">
                      <span className="col-md-5 input-group-text">Po Delay<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span></span>
                      <select class=" col-md-8 form-select" required={true} value={podelay} onChange={(e) => setPodelay(e.target.value)}>
                        <option></option>
                        <option value={true}>Yes</option>
                        <option value={false}>No</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="input-group">
                      <span className="col-md-5 input-group-text">Total Order Value<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span></span>
                      <input className="col-md-4 form-control" style={{ textAlign: "right" }} type={"number"} readOnly value={totalOrderValue} required={true} onChange={(e) => setTov(e.target.value)}></input>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="row">
                      {updatebtn === 1 && preClosureDocName != "" ? (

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

                            <DownloadIcon style={{ cursor: "pointer" }} className="col profileicon" onClick={(e) => PreclosurefileDownload(doc)} />
                            <label className="col-md-1">
                              <input style={{ display: "none" }} type="file" accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" onChange={(e) => {
                                setPreClosureDocName(e.target.files[0].name);
                                setDoc(e.target.files[0]);
                              }}
                              />

                              <AddCircleOutlineIcon
                                style={{ cursor: "pointer" }}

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
                              accept=".pdf, .xlsx, .csv, .docx, .doc, .txt"

                              onChange={(e) => {

                                setPreClosureDocName(e.target.files[0].name);

                                setDoc(e.target.files[0]);

                              }}

                            />

                          </div>

                          {/* <div className="col-md mt-2">

          <DownloadIcon

            className="col profileicon"

            onClick={(e) => PreclosurefileDownload(doc)}

          />

        </div> */}

                        </>

                      )}
                    </div>
                  </div>
                  <div className="col-md-4 mt-4">
                    <div className=" input-group">
                      <span className="col-md-5 input-group-text">Remarks<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span></span>
                      <textarea class="form-control " style={{ resize: "none" }} value={preclosremarks} onChange={(e) => setRemarks(e.target.value)}>
                      </textarea>
                    </div>

                  </div>


                  <div className="col-md-4 mt-4">
                    {(user_authority.includes(3)) ?
                      <div className=" input-group">
                        <span className="col-md-5 input-group-text">Manager Remarks</span>
                        <textarea class="form-control " style={{ resize: "none" }} value={premanagerremarks} onChange={(e) => setpremanagerremarks(e.target.value)}>
                        </textarea>
                      </div> : null}
                    {(user_authority.includes(5) && (premanagerremarks !== null || premanagerremarks === "")) ?
                      <div className="input-group">
                        <span className="col  col-md-5 input-group-text">Manager Remarks</span>
                        <textarea className="form-control" style={{ resize: "none" }} readOnly value={premanagerremarks} onChange={e => { setpremanagerremarks(e.target.value) }}></textarea>
                      </div> : null}
                  </div>


                  <div className="col-md-12 mt-4">
                    {user_authority.includes(5) && podelay === "true" ? <div>
                      <span style={{ color: "red", fontSize: "small" }}>upon saving, request will be submitted for Manager's Approval.</span>
                    </div> : null}
                  </div>
                </div>
                <div className='row mt-4'>
                  <div className='col col-md-12 ms-auto'>
                    {(lead_generation === 'Negotiation' || lead_generation === 'Training Confirm') ?
                      <div className="row">
                        <div className="col-md-6" style={{ textAlign: "end" }}>
                          <div>
                            {(user_authority.includes(5) || user_authority.includes(3)) && (checkInvoiceSubmit && (checkProposalSubmit || lead_generation === "Negotiation")) && (updatebtn === 0) && (salesSpocId === localStorage.getItem("user_id")) ?
                              <button className="btn btn-primary" disabled={user_authority.includes(3) && podelay === "true" ? true : false} style={{ marginLeft: 10 }} onClick={e => { handlepreclosuresubmit(e) }} >Save</button> : null}</div>
                          <div>{(user_authority.includes(5) || user_authority.includes(3)) && (checkInvoiceSubmit && checkProposalSubmit) && (updatebtn === 1) && (salesSpocId === localStorage.getItem("user_id")) ?
                            <button class="btn btn-primary " disabled={user_authority.includes(3) && podelay === "true" ? true : false} style={{ marginLeft: 10 }} onClick={e => handlepreclosureupdate(e)}>Update</button> : null}</div>
                          {(user_authority.includes(3) && podelay === true) ? <div className="row mt-2 p-1">
                            <div className="col-md-6">
                              <button type="button" className="btn btn-primary btn-sm" onClick={e => { handleprecloseApproveReject(e, 'Approved') }}>Approve</button>
                            </div>
                            <div className="col-md-6">
                              <button type="button" className="btn btn-primary btn-sm" onClick={e => { handleprecloseApproveReject(e, 'Rejected') }}>Reject</button>
                            </div>
                          </div> : null}</div>
                      </div> :
                      <div className="row">
                        <div className="col-md-12" style={{ textAlign: "center" }}>
                          {checkCostPerDay && lead_generation === 'Qualified Lead' ? "Gross profit updated as per re-work, Please save Proposal data to proceed further." : null}
                        </div>
                      </div>
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabPanel>
        {/* /operation page */}
        <TabPanel value={value} index={window.Id != null ? 5 : 4}>
        
        <div className="container-fluid mt-5">
           <div className="row" style={{gap:"5px",justifyContent:'center'}} >
              <div className="col col-md-5">
                 <div className="row  border rounded-3 pb-2">
                    <div className="col-6 mt-2">
                    <div className="input-group">
                    <span className="col col-sm-1 col-md-5 input-group-text">Client name</span>
                    <input className="col-md-4 form-control" value={customerName} readOnly ></input>
                  </div>

                    </div>

                    <div className=" col-md-6 mt-2">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-5 input-group-text">Start Date</span>
                      <input className="col-md-4 form-control" value={formatDate(fromdate)} readOnly ></input>
                    </div>
                  </div>
                  <div className="col-md-6 mt-2">
                    <div className="input-group">
                      <span className="col col-sm-2 col-md-5 input-group-text">End Date</span>
                      <input className="col-md-4 form-control" value={formatDate(todate)}  readOnly style={{ textAlign: "right" }} ></input>
                    </div>
                  </div>
                  <div className="col-md-6 mt-2">
                  <div className="input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">Course Name</span>
                  <input className="col-md-4 form-control"   value={course_name} readOnly ></input>
                </div>
                  </div>
                  <div className="col-md-6 mt-2">
                  <div className="input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">Course Code</span>
                  <input className="col-md-4 form-control" type  value={course_code} readOnly  ></input>
                </div>
                  </div>
                  <div className="col-md-6 mt-2">
                  <div className="input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">Req Number</span>
                  <input className="col-md-4 form-control" type  readOnly style={{ textAlign: "right" }} value={seqNumber}></input>
                </div>
                  </div>
                  <div className="col-md-6 mt-2">
                  <div className="input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">Trainer Name</span>
                  <input className="col-md-4 form-control" type  readOnly  value={trainerName}></input>
                </div>
                  </div>
                  <div className="col-md-6 mt-2">
                  <div className="input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">TOV</span>
                  <input className="col-md-4 form-control" type  readOnly value={totalOrderValue} style={{ textAlign: "right" }}></input>
                </div>
                  </div>
                 </div>
              </div>  
             
              
                 <div className="col-6 border rounded-3 pb-2">
                 <div className="ag-theme-alpine" style={{ height: 163 }}>
              <AgGridReact ref={gridRef} rowData={propRowsData1}  columnDefs={propColumnDefs}  defaultColDef={defaultColDef}  rowSelection="single" onRowClicked={onRowClicked}/>
            </div></div>

              <div className="col-11" >
              <div className="row">{selectedRowData?.deliveryExpenseHead}</div>
              {selectedRowData?.deliveryExpenseHead === "SME Cost" && (   
              <div className="row  border rounded-3 pb-2 " style={{height:"77%",overflowY:"scroll",scrollbarWidth:"thin"}}>
            <div className="col-md-4 mt-2">
            <div className="input-group">
              <span className="col col-sm-1 col-md-6 input-group-text">Trainer Vendor</span>
              <input className="col-md-4 form-control" value={trainerven} onChange={e => { setTrainerven(e.target.value) }}></input>
            </div>
          </div>
          <div className="col-md-4 mt-2">
          <div className="input-group">
            <span className="col col-sm-1 col-md-6 input-group-text">Trainer Cost Day</span>
            <input className="col-md-4 form-control" value={trainercost} onChange={e => { setTrainercost(e.target.value) }}></input>
          </div>
        </div>
        <div className="col-md-4 mt-2">
        <div className="input-group">
          <span className="col col-sm-1 col-md-6 input-group-text">PO Number</span>
          <input className="col-md-4 form-control" value={trainerponum} onChange={e => { setTrainerponum(e.target.value) }}></input>
        </div>
      </div>
      <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">PO Date</span>
                <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={trainerpodate} onChange={e => { setTrainerpodate(e.target.value) }}></input>
              </div>
            </div>
           
            <div className="col-md-4 mt-2">
            <div className="input-group">
              <span className="col col-sm-1 col-md-6 input-group-text">PO value</span>
              <input className="col-md-4 form-control" value={trainerpovalue} onChange={e => { setTrainerpovalue(e.target.value) }}></input>
            </div>
          </div>
          <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice Number</span>
                <input className="col-md-4 form-control" value={trainerinvoicenum} onChange={e => { setTrainerinvoicenum(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice Date</span>
                <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={trainerinvoicedate} onChange={e => { setTrainerinvoicedate(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice Without GST</span>
                <input className="col-md-4 form-control" value={trainerinvoicewogst} onChange={e => { setTrainerinvoicewogst(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice With GST</span>
                <input className="col-md-4 form-control" value={trainerinvoicegst} readOnly></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice GST Percentage</span>
                <select
                      className="col-md-5 form-select"
                      id="type"
                      value={trainergstpercent}
                      onChange={e => setTrainergstpercent(e.target.value)}
                    >
                      <option value=""></option>
                      <option value="18">18%</option>
                      <option value="0">Nil</option>
                      
                    </select>
                </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice GST Value</span>
                <input className="col-md-4 form-control" value={trainergstamt} readOnly></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice TDS Percentage</span>
                <input className="col-md-4 form-control" value={`${trainertdspercent}%`} onChange={e => { setTrainertdspercent(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice TDS Value</span>
                <input className="col-md-4 form-control" value={trainertdsamt} onChange={e => { setTrainertdsamt(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Local Conveyance</span>
                <input className="col-md-4 form-control" value={trainerlocal} onChange={e => { setTrainerlocal(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Per Diem</span>
                <input className="col-md-4 form-control" value={trainerperdiem} onChange={e => { setTrainerperdiem(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Other Expenses</span>
                <input className="col-md-4 form-control" value={trainerexpense} onChange={e => { setTrainerexpense(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Final Payables</span>
                <input className="col-md-4 form-control" value={trainerpay} onChange={e => { setTrainerpay(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice Receipt Date</span>
                <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={trainerinvdate} onChange={e => { setTrainerinvdate(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Payment Terms</span>
                
                <select class=" col-md-8 form-select" aria-label="Default select example" value={trainerpayterm} onChange={e => { setTrainerpayterm(e.target.value) }}>
                        <option></option>
                        <option value={0}>Advance</option>
                        <option value={15}>15 days</option>
                        <option value={30}>30 days</option>
                        <option value={45}>45 days</option>
                        <option value={60}>60 days</option>
                        
                        
                      </select>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Payment Due Date</span>
                <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={trainerpaydue} readOnly></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Payment Status</span>
                
                  <select class=" col-md-8 form-select" aria-label="Default select example" value={trainerpaystatus} onChange={e => { setTrainerpaystatus(e.target.value) }}>
                        <option></option>
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                  </select>
                </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Payment Value</span>
                <input className="col-md-4 form-control" value={trainerpayval} onChange={e => { setTrainerpayval(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Cheque NO</span>
                <input className="col-md-4 form-control" value={trainercheno} onChange={e => { setTrainercheno(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Overall Expense</span>
                <input className="col-md-4 form-control" value={trainernot} readOnly></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                     Notes
                    </span>
                    <textarea
                      className="col-md-4 form-control"
                      rows={1}
                      id="vendor-address"
                      value={trainernotes}
                      cols="25"
                      onChange={e => setTrainernotes(e.target.value)}
                    ></textarea>
                  </div>
                </div>
            {opebutton ===0 ?  (
            <div className="col-md-4 mt-2">
  <input 
    className="form-control fs2" 
    type="file" 
    accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" 
 
    onChange={e => smeupload(e)}
  />
</div>
                  ):<div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={smeFileName}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => smedownload(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setsmefile_uploads(e.target.files[0]);
                          setsmeFileName(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>}
              {opebutton ===1 ?  (
            <div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={smeFileName1}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}}  onClick={e => smedownload1(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setsmefile_uploads1(e.target.files[0]);
                          setsmeFileName1(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>
                  ):null}
              
            {user_authority.includes(10) &&
            <div className='col-md-2 mt-2' >
            {opebutton === 0 ?(
              <button className='btn btn-primary' onClick={e => smeSubmit(e)}>Save</button>):null} 
              {opebutton === 1 ?(
              <button className='btn btn-primary' onClick={e => smeupdate(e)} >Update</button>):null} 
              </div>}
            </div>
              )}
              {selectedRowData?.deliveryExpenseHead === "Travel" && (   
                <div className="row border rounded-3 pb-2" style={{height :'96%',overflowY:"scroll",scrollbarWidth:"thin"}}>
            <div className="col-md-4 mt-2">
            <div className="input-group">
              <span className="col col-sm-1 col-md-6 input-group-text">Travel Vendor</span>
              <input className="col-md-4 form-control" value={travelven} onChange={e => { setTravelven(e.target.value) }}></input>
            </div>
          </div>
          <div className="col-md-4 mt-2">
          <div className="input-group">
            <span className="col col-sm-1 col-md-6 input-group-text">PO Number</span>
            <input className="col-md-4 form-control" value={travelponum} onChange={e => { setTravelponum(e.target.value) }}></input>
          </div>
        </div>
        <div className="col-md-4 mt-2">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">PO Date</span>
                  <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={travelpodate} onChange={e => { setTravelpodate(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">PO Value</span>
                <input className="col-md-4 form-control" value={travelpovalue} onChange={e => { setTravelpovalue(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice Number</span>
                <input className="col-md-4 form-control" value={travelinvoicenum} onChange={e => { setTravelinvoicenum(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice date</span>
                <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={travelinvoicedate} onChange={e => { setTravelinvoicedate(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice Without GST</span>
                <input className="col-md-4 form-control" value={travelinvoicewogst} onChange={e => { setTravelinvoicewogst(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">GST Value</span>
                <input className="col-md-4 form-control" value={travelgstamt} onChange={e => { setTravelgstamt(e.target.value) }}></input>
              </div>
            </div>

            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">TDS Value</span>
                <input className="col-md-4 form-control" value={traveltdsamt} onChange={e => { setTraveltdsamt(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Service Charge</span>
                <input className="col-md-4 form-control" value={travelsc} onChange={e => { setTravelsc(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Service GST</span>
                <input className="col-md-4 form-control" value={travelsgst} onChange={e => { setTravelsgst(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Visa Charge</span>
                <input className="col-md-4 form-control" value={travelvisa} onChange={e => { setTravelvisa(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Credit Note Amount</span>
                <input className="col-md-4 form-control" value={travelcredit} onChange={e => { setTravelcredit(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Final Expenses</span>
                <input className="col-md-4 form-control" value={travelexpense} onChange={e => { setTravelexpense(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Invoice Receipt Date</span>
                <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={travelinvdate} onChange={e => { setTravelinvdate(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Payment Terms</span>
                <select class=" col-md-8 form-select" aria-label="Default select example" value={travelpayterm} onChange={e => { setTravelpayterm(e.target.value) }}>
                        <option></option>
                        <option value={0}>Advance</option>
                        <option value={15}>15 days</option>
                        <option value={30}>30 days</option>
                        <option value={45}>45 days</option>
                        <option value={60}>60 days</option>
                   </select>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Payment Due Date</span>
                <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={travelpaydue} readOnly></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Payment Status</span>
                <select class=" col-md-8 form-select" aria-label="Default select example" value={travelpaystatus} onChange={e => { setTravelpaystatus(e.target.value) }}>
                        <option></option>
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                  </select>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Payment Value</span>
                <input className="col-md-4 form-control" value={travelpayval} onChange={e => { setTravelpayval(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2 ">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Cheque NO</span>
                <input className="col-md-4 form-control" value={travelcheno} onChange={e => { setTravelcheno(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Overall Expense</span>
                <input className="col-md-4 form-control" value={travelovalue} readOnly></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                     Notes
                    </span>
                    <textarea
                      className="col-md-4 form-control"
                      rows={1}
                      value={travelnotes}
                      id="vendor-address"
                      cols="25"
                      onChange={e => setTravelnotes(e.target.value)}
                    ></textarea>
                  </div>
                </div>
            {opebutton ===0 ?  (
            <div className="col-md-4 mt-2">
              <input class="form-control fs2 " type="file" accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" aria-label="Default select example" onChange={e => { travelupload(e) }}></input>
           </div>
                  ):<div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={travelFileName}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => traveldownload(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          settravelfile_uploads(e.target.files[0]);
                          settravelFileName(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>}
              {opebutton ===1 ?  (
            <div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={travelFileName1}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => traveldownload1(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          settravelfile_uploads1(e.target.files[0]);
                          settravelFileName1(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>
                  ):null}

            {user_authority.includes(10) &&
            <div className='col-md-4 mt-2' >
            {opebutton === 0 ?(
              <button className='btn btn-primary' onClick={e => travelSubmit(e)}>Save</button>):null} 
              {opebutton === 1 ?(
              <button className='btn btn-primary' onClick={e => travelupdate(e)} >Update</button>):null} 
              </div>}
</div>
                )}
                {selectedRowData?.deliveryExpenseHead === "Accommodation" && (   
                  <div className="row border rounded-3 pb-2" style={{height :'96%',overflowY:"scroll",scrollbarWidth:"thin"}}>
              <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Accomodation Vendor</span>
                <input className="col-md-4 form-control" value={accven} onChange={e => { setAccven(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
            <div className="input-group">
              <span className="col col-sm-1 col-md-6 input-group-text">Accomodation Tariff</span>
              <input className="col-md-4 form-control" value={acctarif} onChange={e => { setAcctarif(e.target.value) }}></input>
            </div>
          </div>
          <div className="col-md-4 mt-2">
            <div className="input-group">
              <span className="col col-sm-1 col-md-6 input-group-text">PO Number</span>
              <input className="col-md-4 form-control" value={accponum} onChange={e => { setAccponum(e.target.value) }}></input>
            </div>
          </div>
          <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">PO Date</span>
                    <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={accpodate} onChange={e => { setAccpodate(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">PO Value</span>
                  <input className="col-md-4 form-control" value={accpovalue} onChange={e => { setAccpovalue(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Invoice Number</span>
                  <input className="col-md-4 form-control" value={accinvoicenum} onChange={e => { setAccinvoicenum(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Invoice date</span>
                  <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={accinvoicedate} onChange={e => { setAccinvoicedate(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Invoice Without GST</span>
                  <input className="col-md-4 form-control" value={accinvoicewogst} onChange={e => { setAccinvoicewogst(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">GST Amount</span>
                  <input className="col-md-4 form-control" value={accgstamt} onChange={e => { setAccgstamt(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">TDS Amount</span>
                  <input className="col-md-4 form-control" value={acctdsamt} onChange={e => { setAcctdsamt(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Service Charge</span>
                  <input className="col-md-4 form-control" value={accsc} onChange={e => { setAccsc(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Service GST</span>
                  <input className="col-md-4 form-control" value={accsgst} onChange={e => { setAccsgst(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Credit Note Amount</span>
                  <input className="col-md-4 form-control" value={acccredit} onChange={e => { setAcccredit(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Final Expenses</span>
                  <input className="col-md-4 form-control" value={accexpense} onChange={e => { setAccexpense(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Invoice Received Date</span>
                  <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={accinvdate} onChange={e => { setAccinvdate(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Payment Terms</span>
                  
                  <select class=" col-md-8 form-select" aria-label="Default select example" value={accpayterm} onChange={e => { setAccpayterm(e.target.value) }}>
                        <option></option>
                        <option value={0}>Advance</option>
                        <option value={15}>15 days</option>
                        <option value={30}>30 days</option>
                        <option value={45}>45 days</option>
                        <option value={60}>60 days</option>
                   </select>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Payment Due Date</span>
                  <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={accpaydue} readOnly></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Payment Status</span>
                  <select class=" col-md-8 form-select" aria-label="Default select example" value={accpaystatus} onChange={e => { setAccpaystatus(e.target.value) }}>
                        <option></option>
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                  </select>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Value Paid</span>
                  <input className="col-md-4 form-control" value={accpayval} onChange={e => { setAccpayval(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Cheque NO</span>
                  <input className="col-md-4 form-control" value={acccheno} onChange={e => { setAcccheno(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Overall Expense</span>
                <input className="col-md-4 form-control" value={accovalue} readOnly></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                     Notes
                    </span>
                    <textarea
                      className="col-md-4 form-control"
                      rows={1}
                      id="vendor-address"
                      value={accnotes}
                      cols="25"
                      onChange={e => setAccnotes(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              {opebutton ===0 ?  (
            <div className="col-md-4 mt-2">
              <input class="form-control fs2 " type="file" accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" aria-label="Default select example" onChange={e => { accupload(e) }}></input>
           </div>
                  ):<div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={accFileName}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => accdownload(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setaccfile_uploads(e.target.files[0]);
                          setaccFileName(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>}
              {opebutton ===1 ?  (
            <div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={accFileName1}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => accdownload1(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setaccfile_uploads1(e.target.files[0]);
                          setaccFileName1(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>
                  ):null}

              {user_authority.includes(10) &&
            <div className='col-md-4 mt-2' >
            {opebutton === 0 ?(
              <button className='btn btn-primary' onClick={e => accSubmit(e)}>Save</button>):null} 
              {opebutton === 1 ?(
              <button className='btn btn-primary' onClick={e => accupdate(e)} >Update</button>):null} 
              </div>}
    </div>
                  )}
                  {selectedRowData?.deliveryExpenseHead === "Lab cost" && (   
                    <div className="row border rounded-3 pb-2" style={{height :'96%',overflowY:"scroll",scrollbarWidth:"thin"}}>
                    <div className="col-md-4 mt-2">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Lab Vendor</span>
                  <input className="col-md-4 form-control"  value={labven} onChange={e => { setLabven(e.target.value) }}></input>
                </div>
              </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">PO Number</span>
                <input className="col-md-4 form-control" value={labponum} onChange={e => { setLabponum(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">PO Date</span>
                      <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={labpodate} onChange={e => { setLabpodate(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">PO In USD</span>
                    <input className="col-md-4 form-control" value={labpousd} onChange={e => { setLabpousd(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">PO IN INR</span>
                    <input className="col-md-4 form-control" value={labpoinr} onChange={e => { setLabpoinr(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Invoice Number</span>
                    <input className="col-md-4 form-control" value={labinvoicenum} onChange={e => { setLabinvoicenum(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Invoice date</span>
                    <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={labinvoicedate} onChange={e => { setLabinvoicedate(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Invoice Without GST</span>
                    <input className="col-md-4 form-control" value={labinvoicewogst} onChange={e => { setlabinvoicewogst(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">GST Percent</span>
                    <input className="col-md-4 form-control" value={labgstpercent} onChange={e => { setLabgstpercent(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">GST Amount</span>
                    <input className="col-md-4 form-control" value={labgstamt} onChange={e => { setLabgstamt(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">TDS Percent</span>
                    <input className="col-md-4 form-control" value={labtdspercent} onChange={e => { setLabtdspercent(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">TDS Amount</span>
                    <input className="col-md-4 form-control" value={labtdsamt} onChange={e => { setLabtdsamt(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Invoice in USD</span>
                    <input className="col-md-4 form-control" value={labinusd} onChange={e => { setLabinusd(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Invoice in INR</span>
                    <input className="col-md-4 form-control" value={labininr} onChange={e => { setLabininr(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Conversion Rate</span>
                    <input className="col-md-4 form-control" value={labcr} onChange={e => { setLabcr(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Final Expenses</span>
                    <input className="col-md-4 form-control" value={labexpense} onChange={e => { setlabexpense(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Receipt Date</span>
                    <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={labinvdate} onChange={e => { setLabinvdate(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Payment Terms</span>
                    <select class=" col-md-8 form-select" aria-label="Default select example" value={labpayterm} onChange={e => { setLabpayterm(e.target.value) }}>
                        <option></option>
                        <option value={0}>Advance</option>
                        <option value={15}>15 days</option>
                        <option value={30}>30 days</option>
                        <option value={45}>45 days</option>
                        <option value={60}>60 days</option>
                   </select>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Due Date</span>
                    <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={labpaydue} readOnly></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Cheque NO</span>
                    <input className="col-md-4 form-control" value={labcheno} onChange={e => { setLabcheno(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Overall Expense</span>
                <input className="col-md-4 form-control" value={labovalue} readOnly></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                     Notes
                    </span>
                    <textarea
                      className="col-md-4 form-control"
                      rows={1}
                      value={labnotes}
                      id="vendor-address"
                      cols="25"
                      onChange={e => setTLabnotes(e.target.value)}
                    ></textarea>
                  </div>
                </div>
               {opebutton ===0 ?  (
            <div className="col-md-4 mt-2">
              <input class="form-control fs2 " type="file" accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" aria-label="Default select example" onChange={e => { labupload(e) }}></input>
           </div>
                  ):<div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={labFileName}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}}  onClick={e => labdownload(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setlabfile_uploads(e.target.files[0]);
                          setlabFileName(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>}
              {opebutton ===1 ?  (
            <div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={labFileName1}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => labdownload1(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setlabfile_uploads1(e.target.files[0]);
                          setlabFileName1(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>
                  ):null}

                {user_authority.includes(10) &&
            <div className='col-md-4 mt-2' >
            {opebutton === 0 ?(
              <button className='btn btn-primary' onClick={e => labSubmit(e)}>Save</button>):null} 
              {opebutton === 1 ?(
              <button className='btn btn-primary' onClick={e => labupdate(e)} >Update</button>):null} 
              </div>}
      </div>
                    )}
      {selectedRowData?.deliveryExpenseHead === "Vouchers" && (   
                    <div className="row border rounded-3 pb-2" style={{height :'96%',overflowY:"scroll",scrollbarWidth:"thin"}}>
                    <div className="col-md-4 mt-2">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Voucher Vendor</span>
                  <input className="col-md-4 form-control"  value={vouven} onChange={e => { setVouven(e.target.value) }}></input>
                </div>
              </div>
            <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">PO Number</span>
                <input className="col-md-4 form-control" value={vouponum} onChange={e => { setVouponum(e.target.value) }}></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">PO Date</span>
                      <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={voupodate} onChange={e => { setVoupodate(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">PO In USD</span>
                    <input className="col-md-4 form-control" value={voupousd} onChange={e => { setVoupousd(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">PO IN INR</span>
                    <input className="col-md-4 form-control" value={voupoinr} onChange={e => { setVoupoinr(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Invoice Number</span>
                    <input className="col-md-4 form-control" value={vouinvoicenum} onChange={e => { setVouinvoicenum(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Invoice date</span>
                    <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={vouinvoicedate} onChange={e => { setVouinvoicedate(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Invoice Without GST</span>
                    <input className="col-md-4 form-control" value={vouinvoicewogst} onChange={e => { setVouinvoicewogst(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">GST Percent</span>
                    <input className="col-md-4 form-control" value={vougstpercent} onChange={e => { setVougstpercent(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">GST Amount</span>
                    <input className="col-md-4 form-control" value={vougstamt} onChange={e => { setVougstamt(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">TDS Percent</span>
                    <input className="col-md-4 form-control" value={voutdspercent} onChange={e => { setVoutdspercent(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">TDS Amount</span>
                    <input className="col-md-4 form-control" value={voutdsamt} onChange={e => { setVoutdsamt(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Invoice in USD</span>
                    <input className="col-md-4 form-control" value={vouinusd} onChange={e => { setVouinusd(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Invoice in INR</span>
                    <input className="col-md-4 form-control" value={vouininr} onChange={e => { setVouininr(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Conversion Rate</span>
                    <input className="col-md-4 form-control" value={voucr} onChange={e => { setVoucr(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Final Expenses</span>
                    <input className="col-md-4 form-control" value={vouexpense} onChange={e => { setVouexpense(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Receipt Date</span>
                    <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={vouinvdate} onChange={e => { setVouinvdate(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Payment Terms</span>
                    <select class=" col-md-8 form-select" aria-label="Default select example" value={voupayterm} onChange={e => { setVoupayterm(e.target.value) }}>
                        <option></option>
                        <option value={0}>Advance</option>
                        <option value={15}>15 days</option>
                        <option value={30}>30 days</option>
                        <option value={45}>45 days</option>
                        <option value={60}>60 days</option>
                   </select>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Due Date</span>
                    <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={voupaydue} readOnly></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Cheque NO</span>
                    <input className="col-md-4 form-control" value={voucheno} onChange={e => { setVoucheno(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Overall Expense</span>
                <input className="col-md-4 form-control" value={vouovalue} readOnly></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                     Notes
                    </span>
                    <textarea
                      className="col-md-4 form-control"
                      rows={1}
                      value={vounotes}
                      id="vendor-address"
                      cols="25"
                      onChange={e => setVounotes(e.target.value)}
                    ></textarea>
                  </div>
                </div>
               {opebutton ===0 ?  (
            <div className="col-md-4 mt-2">
              <input class="form-control fs2 " type="file" accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" aria-label="Default select example" onChange={e => { vouupload(e) }}></input>
           </div>
                  ):<div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={vouFileName}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => voudownload(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setvoufile_uploads(e.target.files[0]);
                          setvouFileName(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>}
              {opebutton ===1 ?  (
            <div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={vouFileName1}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => voudownload1(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setvoufile_uploads1(e.target.files[0]);
                          setvouFileName1(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>
                  ):null}

                {user_authority.includes(10) &&
            <div className='col-md-4 mt-2' >
            {opebutton === 0 ?(
              <button className='btn btn-primary' onClick={e => vouSubmit(e)}>Save</button>):null} 
              {opebutton === 1 ?(
              <button className='btn btn-primary' onClick={e => vouupdate(e)} >Update</button>):null} 
              </div>}
      </div>
                    )}
                    {selectedRowData?.deliveryExpenseHead === "Venue" && (   
                      <div className="row border rounded-3 pb-2" style={{height :'84%',overflowY:"scroll",scrollbarWidth:"thin"}}>
                      <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Venue</span>
                    <input className="col-md-4 form-control" value={venueven} onChange={e => { setVenueven(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Machine Hiring</span>
                    <input className="col-md-4 form-control" value={machinehire} onChange={e => { setMachinehire(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Machine Cost</span>
                    <input className="col-md-4 form-control" value={machinecost} onChange={e => { setMachinecost(e.target.value) }}></input>
                  </div>
                </div>
              <div className="col-md-4 mt-2">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">PO Number</span>
                  <input className="col-md-4 form-control" value={venueponum} onChange={e => { setVenueponum(e.target.value) }}></input>
                </div>
              </div>
              <div className="col-md-4 mt-2">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">PO Date</span>
                        <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={venuepodate} onChange={e => { setVenuepodate(e.target.value) }}></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">PO Value</span>
                      <input className="col-md-4 form-control" value={venuepovalue} onChange={e => { setVenuepovalue(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Invoice Number</span>
                      <input className="col-md-4 form-control" value={venueinvoicenum} onChange={e => { setVenueinvoicenum(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Invoice date</span>
                      <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={venueinvoicedate} onChange={e => { setVenueinvoicedate(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Invoice Without GST</span>
                      <input className="col-md-4 form-control" value={venueinvoicewogst} onChange={e => { setVenueinvoicewogst(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">GST Percentage</span>
                      <input className="col-md-4 form-control" value={venuegstpercent} onChange={e => { setVenuegstpercent(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">GST Amount</span>
                      <input className="col-md-4 form-control" value={venuegstamt} onChange={e => { setVenuegstamt(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">TDS Percentage</span>
                      <input className="col-md-4 form-control" value={venuetdspercent} onChange={e => { setVenuetdspercent(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">TDS Amount</span>
                      <input className="col-md-4 form-control" value={venuetdsamt} onChange={e => { setVenuetdsamt(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Invoice With GST</span>
                      <input className="col-md-4 form-control" value={venueinvoicegst}  onChange={e => { setVenueinvoicegst(e.target.value) }}></input>
                    </div>
                  </div>
                  
                 
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Final Expenses</span>
                      <input className="col-md-4 form-control" value={venueexpense} onChange={e => { setVenueexpense(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Receipt Date</span>
                      <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={venueinvdate} onChange={e => { setVenueinvdate(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Payment Terms</span>
                      <select class=" col-md-8 form-select" aria-label="Default select example" value={venuepayterm} onChange={e => {setVenuepayterm(e.target.value) }}>
                        <option></option>
                        <option value={0}>Advance</option>
                        <option value={15}>15 days</option>
                        <option value={30}>30 days</option>
                        <option value={45}>45 days</option>
                        <option value={60}>60 days</option>
                   </select>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Due Date</span>
                      <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={venuepaydue} readOnly></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Food Expense Bill</span>
                    <input className="col-md-4 form-control" value={venuefeb} onChange={e => { setvenuefeb(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Payment Status</span>
                  <select class=" col-md-8 form-select" aria-label="Default select example" value={venuepaysts} onChange={e => {setvenuepaysts(e.target.value) }}>
                        <option></option>
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                  </select>
                </div>
              </div>
              <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Payment Value</span>
                  <input className="col-md-4 form-control" value={venuepayval} onChange={e => { setVenuepayval(e.target.value) }}></input>
                </div>
              </div>
                  <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Cheque NO</span>
                      <input className="col-md-4 form-control" value={venuecheno} onChange={e => { setVenuecheno(e.target.value) }}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Overall Expense</span>
                <input className="col-md-4 form-control" value={venueovalue} readOnly></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                     Notes
                    </span>
                    <textarea
                      className="col-md-4 form-control"
                      rows={1}
                      value={venuenotes}
                      id="vendor-address"
                      cols="25"
                      onChange={e => setVenuenotes(e.target.value)}
                    ></textarea>
                  </div>
                </div>
                  {opebutton ===0 ?  (
            <div className="col-md-4 mt-2">
              <input class="form-control fs2 " type="file" accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" aria-label="Default select example" onChange={e => { venueupload(e) }}></input>
           </div>
                  ):<div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={venueFileName}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => venuedownload(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setvenuefile_uploads(e.target.files[0]);
                          setvenueFileName(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>}
              {opebutton ===1 ?  (
            <div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={venueFileName1}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => venuedownload1(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setvenuefile_uploads1(e.target.files[0]);
                          setvenueFileName1(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>
                  ):null}
                  {user_authority.includes(10) &&
            <div className='col-md-4 mt-2' >
            {opebutton === 0 ?(
              <button className='btn btn-primary' onClick={e => venueSubmit(e)}>Save</button>):null} 
              {opebutton === 1 ?(
              <button className='btn btn-primary' onClick={e => venueupdate(e)} >Update</button>):null} 
              </div>}
        </div>
                      )}
                      {selectedRowData?.deliveryExpenseHead === "Material" && (   
                        <div className="row border rounded-3 pb-2" style={{height :'96%',overflowY:"scroll",scrollbarWidth:"thin"}}>
                    <div className="col-md-4 mt-2">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Material Vendor</span>
                      <input className="col-md-4 form-control" value={matven} onChange={e => {setMatven(e.target.value)}}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Quotation Value</span>
                      <input className="col-md-4 form-control" value={matval} onChange={e =>{setMatval(e.target.value)}}></input>
                    </div>
                  </div>

                <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">PO Number</span>
                    <input className="col-md-4 form-control" value={matponum} onChange={e =>{setMatponum(e.target.value)}}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">PO Date</span>
                          <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={matpodate} onChange={e=>{setMatpodate(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">PO Value</span>
                        <input className="col-md-4 form-control" value={matpovalue} onChange={e=>{setMatpovalue(e.target.value)}}></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Invoice Number</span>
                        <input className="col-md-4 form-control" value={matinvoicenum} onChange={e=>{setmatinvoicenum(e.target.value)}}></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Invoice date</span>
                        <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={matinvoicedate} onChange={e=>{setMatinvoicedate(e.target.value)}}></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Invoice Without GST</span>
                        <input className="col-md-4 form-control" value={matinvoicewogst} onChange={e=>{setMatinvoicewogst(e.target.value)}}></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Invoice With GST</span>
                        <input className="col-md-4 form-control" value={matgstamt} ></input>
                      </div>
                    </div>
                     <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">GST Amount</span>
                        <input className="col-md-4 form-control" value={matgstamount} onChange={e=>{setMatgstamount(e.target.value)}}></input>
                      </div>
                    </div>
                   <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">TDS Amount</span>
                        <input className="col-md-4 form-control" value={mattdsamt} onChange={e=>{setMattdsamt(e.target.value)}}></input>
                      </div>
                    </div>
                   
                    <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Final Expenses</span>
                        <input className="col-md-4 form-control" value={matexpense} onChange={e=>{setMatexpense(e.target.value)}}></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2 ">
                <div className="input-group">
                  <span className="col col-sm-1 col-md-6 input-group-text">Invoice Received Date</span>
                  <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={matinvdate} onChange={e => { setMatinvdate(e.target.value) }}></input>
                </div>
              </div>
                    <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Payment Terms</span>
                        <select class=" col-md-8 form-select" aria-label="Default select example" value={matpayterm} onChange={e=>{setMatpayterm(e.target.value)}}>
                        <option></option>
                        <option value={0}>Advance</option>
                        <option value={15}>15 days</option>
                        <option value={30}>30 days</option>
                        <option value={45}>45 days</option>
                        <option value={60}>60 days</option>
                   </select>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Due Date</span>
                        <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={matpaydue} readOnly></input>
                      </div>
                    </div>
                  <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Payment Status</span>
                    <select class=" col-md-8 form-select" aria-label="Default select example" value={matpaystatus} onChange={e=>{setMatpaystatus(e.target.value)}}>
                        <option></option>
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                  </select>
                  </div>
                </div>
                <div className="col-md-4 mt-2 ">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Payment Value</span>
                    <input className="col-md-4 form-control" value={matpayval} onChange={e=>{setMatpayval(e.target.value)}}></input>
                  </div>
                </div>
                    <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Cheque NO</span>
                        <input className="col-md-4 form-control" value={matcheno} onChange={e=>{setMatcheno(e.target.value)}}></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Overall Expense</span>
                <input className="col-md-4 form-control" value={matovalue} readOnly></input>
              </div>
            </div>
            <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                     Notes
                    </span>
                    <textarea
                      className="col-md-4 form-control"
                      rows={1}
                      value={matnotes}
                      id="vendor-address"
                      cols="25"
                      onChange={e => setMatnotes(e.target.value)}
                    ></textarea>
                  </div>
                </div>
                    {opebutton ===0 ?  (
            <div className="col-md-4 mt-2">
              <input class="form-control fs2 " type="file" accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" aria-label="Default select example" onChange={e => { matupload(e) }}></input>
           </div>
                  ):<div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={matFileName}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => matdownload(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setmatfile_uploads(e.target.files[0]);
                          setmatFileName(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>}
              {opebutton ===1 ?  (
            <div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={matFileName1}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => matdownload1(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setmatfile_uploads1(e.target.files[0]);
                          setmatFileName1(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>
                  ):null}

                    {user_authority.includes(10) &&
            <div className='col-md-4 mt-2' >
            {opebutton === 0 ?(
              <button className='btn btn-primary' onClick={e => matSubmit(e)}>Save</button>):null} 
              {opebutton === 1 ?(
              <button className='btn btn-primary' onClick={e => matupdate(e)} >Update</button>):null} 
              </div>}
          </div>
                        )}
                        {selectedRowData?.deliveryExpenseHead === "Royalty" && (   
                          <div className="row border rounded-3 pb-2" style={{height :'96%',overflowY:"scroll",scrollbarWidth:"thin"}}>
                      <div className="col-md-4 mt-2">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Royalty Vendor</span>
                        <input className="col-md-4 form-control" value={royaltyven} onChange={e=>{setRoyaltyven(e.target.value)}}></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Quotation Value</span>
                        <input className="col-md-4 form-control" value={royaltyval} onChange={e=>{setRoyaltyval(e.target.value)}}></input>
                      </div>
                    </div>
  
                  <div className="col-md-4 mt-2">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">PO Number</span>
                      <input className="col-md-4 form-control" value={royaltyponum} onChange={e=>{setRoyaltyponum(e.target.value)}}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2">
                          <div className="input-group">
                            <span className="col col-sm-1 col-md-6 input-group-text">PO Date</span>
                            <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={royaltypodate} onChange={e=>{setRoyaltypodate(e.target.value)}}></input>
                          </div>
                        </div>
                        <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">PO Value</span>
                          <input className="col-md-4 form-control" value={royaltypovalue} onChange={e=>{setRoyaltypovalue(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice Number</span>
                          <input className="col-md-4 form-control" value={royaltyinvoicenum} onChange={e=>{setRoyaltyinvoicenum(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice date</span>
                          <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={royaltyinvoicedate} onChange={e=>{setRoyaltyinvoicedate(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice Without GST</span>
                          <input className="col-md-4 form-control" value={royaltyinvoicewogst} onChange={e=>{setRoyaltyinvoicewogst(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice GST Percent</span>
                          <input className="col-md-4 form-control" value={royalgstpercent} onChange={e=>{setRoyalgstpercent(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice GST Value</span>
                          <input className="col-md-4 form-control" value={royaltygstamt} onChange={e=>{setRoyaltygstamt(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice TDS Percent</span>
                          <input className="col-md-4 form-control" value={royaltdspercent} onChange={e=>{setRoyaltdspercent(e.target.value)}}></input>
                        </div>
                      </div>
                     <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice TDS Amount</span>
                          <input className="col-md-4 form-control" value={royaltytdsamt} onChange={e=>{setRoyaltytdsamt(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Invoice Amount USD</span>
                        <input className="col-md-4 form-control" value={royaltyinusd} onChange={e=>{setRoyaltyinusd(e.target.value)}}></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Invoice Amount INR</span>
                        <input className="col-md-4 form-control" value={royaltyininr} readOnly></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Conversion Rate</span>
                        <input className="col-md-4 form-control" value={royalcr} onChange={e=>{setRoyalcr(e.target.value)}}></input>
                      </div>
                    </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Final Expenses</span>
                          <input className="col-md-4 form-control" value={royaltyexpense} readOnly></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Receipt Date</span>
                          <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={royaltyindate} onChange={e=>setRoyaltyindate(e.target.value)}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Payment Terms</span>
                          <select class=" col-md-8 form-select" aria-label="Default select example" value={royaltypayterm} onChange={e=>setRoyaltypayterm(e.target.value)}>
                        <option></option>
                        <option value={0}>Advance</option>
                        <option value={15}>15 days</option>
                        <option value={30}>30 days</option>
                        <option value={45}>45 days</option>
                        <option value={60}>60 days</option>
                   </select>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Due Date</span>
                          <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={royaltypaydue} readOnly></input>
                        </div>
                      </div>
                    <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Payment Status</span>
                      <select class=" col-md-8 form-select" aria-label="Default select example" value={royaltypaystatus} onChange={e=>setRoyaltypaystatus(e.target.value)}>
                        <option></option>
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                  </select>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Overall Expense</span>
                <input className="col-md-4 form-control" value={royalovalue} readOnly></input>
              </div>
            </div>
                  <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                     Notes
                    </span>
                    <textarea
                      className="col-md-4 form-control"
                      rows={1}
                      value={royalnotes}
                      id="vendor-address"
                      cols="25"
                      onChange={e => setRoyalnotes(e.target.value)}
                    ></textarea>
                  </div>
                </div>
                      {opebutton ===0 ?  (
            <div className="col-md-4 mt-2">
              <input class="form-control fs2 " type="file" accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" aria-label="Default select example" onChange={e => { royaltyupload(e) }}></input>
           </div>
                  ):<div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={royaltyFileName}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => roydownload(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setroyaltyfile_uploads(e.target.files[0]);
                          setroyaltyFileName(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>}
              {opebutton ===1 ?  (
            <div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={royaltyFileName1}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => roydownload1(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setroyaltyfile_uploads1(e.target.files[0]);
                          setroyaltyFileName1(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>
                  ):null}

                      {user_authority.includes(10) &&
            <div className='col-md-4 mt-2' >
            {opebutton === 0 ?(
              <button className='btn btn-primary' onClick={e => roySubmit(e)}>Save</button>):null} 
              {opebutton === 1 ?(
              <button className='btn btn-primary' onClick={e => royaltyupdate(e)} >Update</button>):null} 
              </div>}
            </div>
                          )}
            {selectedRowData?.deliveryExpenseHead === "Contingency" && (   
                      <div className="row border rounded-3 pb-2" style={{height :'84%',overflowY:"scroll",scrollbarWidth:"thin"}}>
                      <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Contingency</span>
                    <input className="col-md-4 form-control" value={conven} onChange={e => { setConven(e.target.value) }}></input>
                  </div>
                </div>
                <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Contingency Percent</span>
                <select
                      className="col-md-5 form-select"
                      id="type"
                      value={conpercent}
                      onChange={e => setConpercent(e.target.value)}
                    >
                      <option value=""></option>
                      <option value="5">5%</option>
                      <option value="10">10%</option>
                      <option value="15">15%</option>
                    </select>
                </div>
            </div>
                <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-sm-1 col-md-6 input-group-text">Contingency Value</span>
                    <input className="col-md-4 form-control" value={convalue} onChange={e => { setConvalue(e.target.value) }}></input>
                  </div>
                </div>
                {user_authority.includes(10) &&
            <div className='col-md-4 mt-2' >
            {opebutton === 0 ?(
              <button className='btn btn-primary' onClick={e => conSubmit(e)}>Save</button>):null} 
              {opebutton === 1 ?(
              <button className='btn btn-primary' onClick={e => conupdate(e)} >Update</button>):null} 
              </div>}
            
                        
                
              
        </div>
                      )}
            {selectedRowData?.deliveryExpenseHead === "ReMarketer" && (   
                          <div className="row border rounded-3 pb-2" style={{height :'96%',overflowY:"scroll",scrollbarWidth:"thin"}}>
                      <div className="col-md-4 mt-2">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Royalty Vendor</span>
                        <input className="col-md-4 form-control" value={remven} onChange={e=>{setRemven(e.target.value)}}></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Quotation Value</span>
                        <input className="col-md-4 form-control" value={remval} onChange={e=>{setRemval(e.target.value)}}></input>
                      </div>
                    </div>
  
                  <div className="col-md-4 mt-2">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">PO Number</span>
                      <input className="col-md-4 form-control" value={remponum} onChange={e=>{setRemponum(e.target.value)}}></input>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2">
                          <div className="input-group">
                            <span className="col col-sm-1 col-md-6 input-group-text">PO Date</span>
                            <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={rempodate} onChange={e=>{setRempodate(e.target.value)}}></input>
                          </div>
                        </div>
                        <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">PO Value</span>
                          <input className="col-md-4 form-control" value={rempovalue} onChange={e=>{setRempovalue(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice Number</span>
                          <input className="col-md-4 form-control" value={reminvoicenum} onChange={e=>{setReminvoicenum(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice date</span>
                          <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={reminvoicedate} onChange={e=>{setReminvoicedate(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice Without GST</span>
                          <input className="col-md-4 form-control" value={reminvoicewogst} onChange={e=>{setReminvoicewogst(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice GST Percent</span>
                          <input className="col-md-4 form-control" value={remgstpercent} onChange={e=>{setRemgstpercent(e.target.value)}}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice GST Value</span>
                          <input className="col-md-4 form-control" value={remgstamt} readOnly></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice TDS Percent</span>
                          <input className="col-md-4 form-control" value={remtdspercent} onChange={e=>{setRemtdspercent(e.target.value)}}></input>
                        </div>
                      </div>
                     <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Invoice TDS Amount</span>
                          <input className="col-md-4 form-control" value={remtdsamt} readOnly></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Invoice Amount USD</span>
                        <input className="col-md-4 form-control" value={reminusd} onChange={e=>{setReminusd(e.target.value)}}></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Invoice Amount INR</span>
                        <input className="col-md-4 form-control" value={remininr} readOnly></input>
                      </div>
                    </div>
                    <div className="col-md-4 mt-2 ">
                      <div className="input-group">
                        <span className="col col-sm-1 col-md-6 input-group-text">Conversion Rate</span>
                        <input className="col-md-4 form-control" value={remcr} onChange={e=>{setRemcr(e.target.value)}}></input>
                      </div>
                    </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Final Expenses</span>
                          <input className="col-md-4 form-control" value={remexpense} readOnly></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Receipt Date</span>
                          <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={remindate} onChange={e=>setRemindate(e.target.value)}></input>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Payment Terms</span>
                          <select class=" col-md-8 form-select" aria-label="Default select example" value={rempayterm} onChange={e=>setRempayterm(e.target.value)}>
                        <option></option>
                        <option value={0}>Advance</option>
                        <option value={15}>15 days</option>
                        <option value={30}>30 days</option>
                        <option value={45}>45 days</option>
                        <option value={60}>60 days</option>
                   </select>
                        </div>
                      </div>
                      <div className="col-md-4 mt-2 ">
                        <div className="input-group">
                          <span className="col col-sm-1 col-md-6 input-group-text">Due Date</span>
                          <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={rempaydue} readOnly></input>
                        </div>
                      </div>
                    <div className="col-md-4 mt-2 ">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-6 input-group-text">Payment Status</span>
                      <select class=" col-md-8 form-select" aria-label="Default select example" value={rempaystatus} onChange={e=>setRempaystatus(e.target.value)}>
                        <option></option>
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                  </select>
                    </div>
                  </div>
                  <div className="col-md-4 mt-2">
              <div className="input-group">
                <span className="col col-sm-1 col-md-6 input-group-text">Overall Expense</span>
                <input className="col-md-4 form-control" value={removalue} readOnly></input>
              </div>
            </div>
                  <div className="col-md-4 mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                     Notes
                    </span>
                    <textarea
                      className="col-md-4 form-control"
                      rows={1}
                      value={remnotes}
                      id="vendor-address"
                      cols="25"
                      onChange={e => setRemnotes(e.target.value)}
                    ></textarea>
                  </div>
                </div>
                      {opebutton ===0 ?  (
            <div className="col-md-4 mt-2">
              <input class="form-control fs2 " type="file" accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" aria-label="Default select example" onChange={e => { remupload(e) }}></input>
           </div>
                  ):<div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={remFileName}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => remdownload(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setRemfile_uploads(e.target.files[0]);
                          setRemFileName(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>}
              {opebutton ===1 ?  (
            <div className="col-md-4 mt-2">
                  <div className="row">
                   <div className="col-md-8 mt-2">
                  <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={remFileName1}
                      readOnly
                    ></input>
                    </div>
                   <div className="col-md-4 mt-2"> 
                  
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}} onClick={e => remdownload1(e)}
                      
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                     
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setRemfile_uploads1(e.target.files[0]);
                          setRemFileName1(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  
                  </div>
                  </div>
              </div>
                  ):null}

                      {user_authority.includes(10) &&
            <div className='col-md-4 mt-2' >
            {opebutton === 0 ?(
              <button className='btn btn-primary' onClick={e => remSubmit(e)}>Save</button>):null} 
              {opebutton === 1 ?(
              <button className='btn btn-primary' onClick={e => remupdate(e)} >Update</button>):null} 
              </div>}
            </div>
                          )}
              </div>   
              
                 <div className="col-11 border rounded-3 pb-2 mt-3">
                 <div className="ag-theme-alpine" style={{ height: 280 }}>
              <AgGridReact ref={gridRef}  rowData={opedata} columnDefs={delColumnDefs}  defaultColDef={defaultColDef}  rowSelection="single" onRowClicked={onRowClicked1}/>
            </div>
            <div className="row">
            <div className="col-md-4" style={{ marginTop: "10px", fontSize: "18px", fontWeight: "bold" }}>
        Total Final Expense: {formattedExpense}
      </div>
      <div className="col-md-4" style={{ marginTop: "10px", fontSize: "18px", fontWeight: "bold" }}>
        Gross Profit: {opegrosspercent.toLocaleString('en-IN')}
      </div>
      <div className="col-md-4" style={{ marginTop: "10px", fontSize: "18px", fontWeight: "bold" }}>
        Gross Profit Percentage: {opegppercent.toFixed(2)}
      </div>
      </div>

            </div>

                      
           </div>
      </div>
        
        </TabPanel>
        <TabPanel value={value} index={window.Id != null ? 6 : 5}>
          <div className="container-fluid mt-5 ">
            <div className="row col-gap p-1 shadow-lg bg-body rounded-3 ">
              <div className="col-md-4 mt-1 p-1 shadow-sm border bg-body rounded-3">
                <div className="row mt-3"><h6>Requirement Closure</h6></div>
                <div className="row mt-3">
                  <div className="col">
                    <div className="input-group">
                      <span className="col col-md-4  input-group-text">PO Number<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span></span>
                      <input className="col-md-4 form-control" value={po_numbers} required onChange={(e) => setpo_numbers(e.target.value)}></input>
                    </div>
                  </div>
                </div>
                <div className="row mt-3">
                  <div className="col">
                    <div className="input-group">
                      <span className="col col-md-4 col-sm-1 input-group-text">PO Date</span>
                      <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={poDate} onChange={e => setPoDate(e.target.value)}></input>
                    </div>
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="col">
                    <div className="input-group">
                      <span className="col col-md-4 col-sm-1 input-group-text">PO Value</span>
                      <input className="col-md-4 form-control" type={"number"} value={po_values} style={{ textAlign: "right" }} required onChange={(e) => setpo_values(e.target.value)}></input>
                    </div>
                  </div>
                </div>
                <div className="row mt-3">
                  <div className="col">
                    {checkPo === "Update" && fileName !== ""
                      ?
                      <div className='row heightaln'>
                        <div className='col-12 col-md-5 '>
                          <DownloadIcon className='profileicon' onClick={e => POfileDownload(fileName)} style={{cursor:"pointer"}} />
                          {(user_authority.includes(5) || user_authority.includes(3) || user_authority.includes(10)) && window.Id != null ? <DeleteOutlineIcon className='profileicon' onClick={e => POfileDelete(fileName, "POForm")} style={{cursor:"pointer"}} /> : null}
                          {(user_authority.includes(5) || user_authority.includes(3) || user_authority.includes(10)) ?
                            <label>
                              <input style={{ display: "none" }} accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" type={"file"} onChange={e => { uploadFile(e) }} ></input>
                              <FaRegPlusSquare className='addfile' style={{cursor:"pointer"}} />
                            </label> : null}
                        </div>
                        <div>
                          <input className='inptTxtWdth'  type={"text"} value={fileName} readOnly></input>
                        </div>
                      </div>
                      :
                      <div>
                        <input class="form-control fs2 " accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" type="file" aria-label="Default select example" required onChange={(e) => { uploadFile(e) }} multiple></input>
                      </div>
                    }
                  </div>
                </div>
                <div className="row mt-3">
                  <div className="col">
                    <textarea class="form-control" id="exampleFormControlTextarea1" style={{ resize: "none" }} placeholder="Remarks...." rows="2" value={poRemarks} onChange={e => { setPoRemarks(e.target.value) }}></textarea>
                  </div>
                </div>

                <div className="row mt-4">
                  {(user_authority.includes(5) || user_authority.includes(3)) && (lead_generation === 'Training Confirm' || lead_generation === 'PO Received') && (salesSpocId === localStorage.getItem("user_id")) ?
                    <div className="col">
                      <button type="button" class="btn btn-primary" onClick={e => handlePoSubmit(e)}>Save</button>
                    </div> : null}
                  {(user_authority.includes(10))  && (lead_generation === 'Training Confirm' || lead_generation === 'PO Received') ?
                    <div className="col">
                      <button type="button" class="btn btn-primary" onClick={e => handlePoSubmit(e)}>Save</button>
                    </div> : null
                  }
                </div>
              </div>
              <div className="col-md-4 p-1 mt-1 shadow-sm border bg-body rounded-3">
                <div className="row mt-3"><h6>Invoice Update</h6></div>
                <div className="row mt-3">
                  <div className="col">
                    <div className="input-group">
                      <span className="col col-md-4 col-sm-1 input-group-text">Invoice #<span style={{ color: "red", fontSize: "15px" }}>&nbsp;*</span></span>
                      <input className="col-md-4 form-control" value={invoiceNumber} onChange={e => { setInvoiceNumber(e.target.value) }}></input>
                    </div>
                  </div>
                </div>
                <div className="row mt-3">
                  <div className="col">
                    <div className="input-group">
                      <span className="col col-md-4 col-sm-1 input-group-text">Invoice Date</span>
                      <input className="col-md-4 form-control" type={"date"} max={new Date().toISOString().split("T")[0]} value={invoiceDate} onChange={e => { setInvoiceDate(e.target.value); handleTentativePayment(e.target.value, tentativePayment) }}></input>
                    </div>
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="col">
                    <div className="input-group">
                      <span className="col col-md-4 col-sm-1 input-group-text">Invoice Value</span>
                      <input className="col-md-4 form-control" type={"number"} value={invoiceValue} onChange={e => setInvoiceValue(e.target.value)} style={{ textAlign: "right" }} ></input>
                    </div>
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="col">
                    <div className="input-group">
                      <span className="col-md-4 input-group-text">Payment terms</span>

                      <select class=" col-md-8 form-select" aria-label="Default select example" value={tentativePayment} onChange={e => { handleTentativePayment(invoiceDate, e.target.value) }}>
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
                    {checkInvoice === "Update" && invoiceFileUploadsName != ""
                      ?
                      <div className='row heightaln'>
                        <div className='col-12 col-md-5 '>
                          <DownloadIcon className='profileicon' onClick={e => invoicefileDownload(invoiceFileUploadsName)} style={{cursor:"pointer"}} />
                          {(user_authority.includes(5) || user_authority.includes(3) || user_authority.includes(10)) ?
                            <DeleteOutlineIcon className='profileicon' onClick={e => invoicefileDelete(invoiceFileUploadsName, "InvoiceForm")} style={{cursor:"pointer"}} /> : null}
                          {(user_authority.includes(5) || user_authority.includes(3) || user_authority.includes(10)) ?
                            <label>
                              <input style={{ display: "none" }} type={"file"} accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" onChange={e => { uploadInvoiceFile(e) }} ></input>
                              <FaRegPlusSquare className='addfile' style={{cursor:"pointer"}} />
                            </label> : null}
                        </div>
                        <div>
                          <input className='inptTxtWdth' type={"text"} value={invoiceFileUploadsName} readOnly></input>
                        </div>
                      </div>
                      :
                      <div>
                        <input class="form-control fs2 " type="file" accept=".pdf, .xlsx, .csv, .docx, .doc, .txt" aria-label="Default select example" multiple onChange={e => { uploadInvoiceFile(e) }}></input>
                      </div>
                    }
                  </div>
                </div>
                <div className="row mt-3">
                  <div className="col">
                    <textarea class="form-control" style={{ resize: "none" }} id="exampleFormControlTextarea1" placeholder="Remarks...." rows="2" value={invoiceRemarks} onChange={e => { setInvoiceRemarks(e.target.value) }} ></textarea>
                  </div>
                </div>
                <div className="row col-md-12"><span>Tentative Payment Date: {Number(tentativePayment) === 0 ? 'Payment should be made before training starts.' : moment(tentativePaymentDate).format("DD/MM/YYYY")} </span></div>
                <div className="row mt-4">
                {(user_authority.includes(5) || user_authority.includes(3) || user_authority.includes(10)) && (checkPoSubmit && checkPreClosureSubmit && lead_generation !== 'Closure') && (salesSpocId === localStorage.getItem("user_id")) ?
                  
                    <div className="col">
                      <button type="button" class="btn btn-primary" onClick={e => handleInvoiceSubmit(e)} >Save</button>
                    </div> : null}
                    {(user_authority.includes(10)) && (checkPoSubmit && checkPreClosureSubmit && lead_generation !== 'Closure') ?
                    <div className="col">
                      <button type="button" class="btn btn-primary" onClick={e => handleInvoiceSubmit(e)} >Save</button>
                    </div> : null}
                  </div>
              </div>
              <div className="col-md-3  mt-1 shadow-sm border bg-body rounded-3 p-3">
                {(user_authority.includes(8) || user_authority.includes(5) || user_authority.includes(3)) && (lead_generation === 'Closure' && financestatus === 'inprogress') ?

                  <div>

                    <div className="row mt-3"><h6 >Payment Details</h6></div>
                    <div className="row col-md-12"><span>Tentative Payment Date : {moment(tentativePaymentDate).format("DD/MM/YYYY")}</span></div>
                    <div className="row p-1 mt-1">
                      <div className="col col-6">
                      </div>
                      <div className="col col-6">
                        {checkPayment ? <p style={{ fontWeight: 'bolder', textAlign: "right" }}>{Number(totalpayamt) >= Number(invoiceValue) ? 'Payment Completed' : 'Add Payment'}{totalpayamt >= invoiceValue ? <CheckCircleIcon style={{ color: "green", marginLeft: 5 + 'px',cursor:"pointer" }} /> : < AddCircleIcon style={{ color: "#2d62ed", marginLeft: 5 + 'px',cursor:"pointer" }} onClick={openpaypopup} />}</p> : null}
                      </div>
                    </div>
                    <div className="row ">
                      <div className="col  shadow-sm bg-body rounded-3">
                        <div>
                          <div className="ag-theme-alpine" style={{ height: 250, overflow: 'scroll' }}>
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
                  </div> : null}
                {(user_authority.includes(5) || user_authority.includes(3)) && (lead_generation === 'Invoice Generated') && (salesSpocId === localStorage.getItem("user_id")) ?
                  <button className="btn btn-primary btn-sm mt-5" onClick={e => handleCheckConfirm(e)}>Close the Requirement</button> : null}
              </div>
            </div>
          </div>
        </TabPanel>
        <TabPanel value={value} index={window.Id != null?7:6}>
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

        {/* <TabPanel value={value} index={window.Id != null?7:6}>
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
                
                <div className="col-md-6" style={{marginTop:-20+"px"}}>
                   <div   className="ag-theme-alpine" style={{ height: 215}}>
                   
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
                
                <div className="col-md-6" style={{marginTop:-20+"px"}}>
                    <div   className="ag-theme-alpine" style={{ height: 200}}>
                    
                    </div>    
                    <div class="input-group mt-3">
                    <input type="file" class="form-control"></input>
                     </div>  
                </div>
            </div>          
        </div>
        </div>
 
      </TabPanel> */}
      </Box>
    </div>
  );
}