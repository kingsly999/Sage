import { useState, useEffect, React } from "react";
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import DescriptionIcon from '@mui/icons-material/Description';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import PermContactCalendarIcon from '@mui/icons-material/PermContactCalendar';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { useNavigate } from "react-router-dom";
import Switch from '@mui/material/Switch';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import axios from 'axios';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import AddToPhotosIcon from '@mui/icons-material/AddToPhotos';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import './req.css';
import './preconfirmation.css';
import "./featuredInfo.css";
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import addDays from "date-fns/addDays";
import SageMenu from "../../Component/sageNMenu/sageMenu";
import '../../Component/sageNMenu/sageMenu.css';
import Slider from '@mui/material/Slider';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import { red } from '@mui/material/colors';
import CircularProgress from '@mui/material/CircularProgress';
import "/node_modules/flag-icons/css/flag-icons.min.css";
import poimage from "./poimage.png";
import { Container,Row,Col,Form,Button } from "react-bootstrap";
import './po.css';
import invc from "./invc.png";
import './invoice.css';


const AntSwitch = styled(Switch)(({ theme }) => ({
    width: 40,
    height: 16,
    padding: 0,
    display: 'flex',
    '&:active': {
      '& .MuiSwitch-thumb': {
        width: 15,
      },
      '& .MuiSwitch-switchBase.Mui-checked': {
        transform: 'translateX(9px)',
      },
    },
    '& .MuiSwitch-switchBase': {
      padding: 2,
      '&.Mui-checked': {
        transform: 'translateX(23px)',
        color: '#fff',
        '& + .MuiSwitch-track': {
          opacity: 1,
          backgroundColor: theme.palette.mode === 'dark' ? '#177ddc' : '#1890ff',
        },
      },
    },
    '& .MuiSwitch-thumb': {
      boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
      width: 12,
      height: 12,
      borderRadius: 6,
      transition: theme.transitions.create(['width'], {
        duration: 200,
      }),
    },
    '& .MuiSwitch-track': {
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
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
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

  // useEffect( () => {
  //   if(!(localStorage.getItem("token"))){
  //      navigate('/gksage');
  //     }
  //   },[]);
  window.Id = localStorage.getItem("Id");
  const [value, setValue] = useState(0);
  const[lead_generation,setLead_generation] = useState('Opportunity');
    const[mode_of_delivery,setMode_of_delivery] = useState('');
    const[course_name,setCourse_name] = useState('');
    const[trianing_duration,setTrianing_duration] = useState('');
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
    const [rowsData, setRowsData] = useState([]);
    const[checkTraining,setCheckTraining] = useState("New");
    const[checkFlags,setCheckFlags] = useState("New");
    const[checkDeliveryExpense,setCheckDeliveryExpense] = useState("New");
    const[altTech,setAltTech] = useState("");
    let salesspcId = null;
    let salesspcName = null;
    const[flag_check,setFlagCheck] = useState(true);
    const [reqMonth, setReqMonth] = useState();
    

    var delspc = delivery_spoc.split(',');
    const user_authority = localStorage.getItem('user_authority');
    const[user,setUser] = useState("");
    const[read,setRead] = useState(false);
    
    useEffect(() => {
      axios
        .get(`${window.baseUrl}getRates`)
        .then((res) => {
          setUsd(Math.round(res.data.usd * 1e2)/1e2);
          setSgd(Math.round(res.data.sgd * 1e2)/1e2);
          setEur(Math.round(res.data.eur * 1e2)/1e2);
          setBufferUsd(Math.round(res.data.usd * 1e2)/1e2);
          setBufferSgd(Math.round(res.data.sgd * 1e2)/1e2);
          setBufferEur(Math.round(res.data.eur * 1e2)/1e2);
          
        })
        .catch((error) => {
          console.log(error);
        });
    }, []);
    
  

    
        useEffect(() => {
          if(user_authority == 5 ){
           
          
  
            setUser(localStorage.getItem('user_name'));
           
          if(window.Id != null){
          axios
         .get(`${window.baseUrl}requirement/getReq/`+window.Id)
         .then((res) => {
          var dels = res.data.deliverySpocId+','+res.data.deliverySpocName;
          setLead_generation(res.data.leadstage);
           setMode_of_delivery(res.data.modeOfDelivery);
           setTotal_participant(res.data.noOfParticipants);
           setCustomer_name(res.data.customerName);
           setReqMonth(new Date(res.data.month));
           setTrianing_duration(res.data.trainingDuration);
           setCompany(res.data.company);
           setCourse_code(res.data.coursecode);
           setDelivery_spoc(dels);
           setTechnology(res.data.technology);
           setCourse_name(res.data.coursename);
           setAltTech(res.data.altTech);
            setUser(res.data.salesSpocName);

          
         })  
         axios
                  .get(`${window.baseUrl}getDeliveryData/${window.Id}`)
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
                  
                  axios.get(`${window.baseUrl}getTrainingByReq/${window.Id}`)
                  .then((res)=>{
                    
                    if(res.data != ''){
                      var train = res.data.trainerId+','+res.data.trainerName;
                    setPre_month(new Date(res.data.month));
                    setPrecourseCode(res.data.courseCode);
                    setPrecourseName(res.data.courseName);
                    setPrelocation(res.data.trainingLocation);
                    setChecktechcall(res.data.techCall);
                    settrainer_id(train);
                    setTrainerName(res.data.trainerName);
                    setDays(res.data.numberOfTrainingDays);
                    setPropTotalDays(res.data.numberOfTrainingDays);
                    setPropTotalParticipants(res.data.totalParticipants);
                    setCheckTraining("Update");
                    setPreTotalParticipants(res.data.totalParticipants);
                    console.log(train);
                    console.log(res.data.trainerId);    
                    }
                    
                  });

                  axios.get(`${window.baseUrl}Flags/get/${window.Id}`)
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
    
          }
              else if(user_authority == 6){
                if(window.Id != null){
                  
                  axios
                 .get(`${window.baseUrl}requirement/getReq/`+window.Id)
                 .then((res) => {
                  console.log(res);
                  var del = res.data.deliverySpocId+','+res.data.deliverySpocName;
                  console.log(del);
                   setLead_generation (res.data.leadstage);
                   setMode_of_delivery(res.data.modeOfDelivery);
                   setTotal_participant(res.data.noOfParticipants);
                   setCustomer_name(res.data.customerName);
                  
                   setReqMonth(new Date(res.data.month));
                   setTrianing_duration(res.data.trainingDuration);
                   setCompany(res.data.company);
                   setCourse_code(res.data.coursecode);
                   setDelivery_spoc(del);
                   setTechnology(res.data.technology);
                   setCourse_name(res.data.coursename);
                   setPre_month(new Date(res.data.month));
                   setPrecourseCode(res.data.coursecode);
                   setDays(res.data.trainingDuration);
                   setPrecourseName(res.data.coursename);
                   setAltTech(res.data.altTech);  
                  setUser(res.data.salesSpocName);
                  setPreTotalParticipants(res.data.noOfParticipants);
                  
                 })

                 axios
                  .get(`${window.baseUrl}getDeliveryData/${window.Id}`)
                  .then((res) => {
                    if(res.data != ''){
                      setCheckDeliveryExpense("Update");
                    setRowsData(res.data);
                    }
                  })
                  .catch((error) => {
                  console.log(error);
                  }); 
                  
                  axios.get(`${window.baseUrl}getTrainingByReq/${window.Id}`)
                  .then((res)=>{
                    if(res.data != ''){
                      var train = res.data.trainerId+','+res.data.trainerName;
                      
                    setPre_month(new Date(res.data.month));
                    setPrecourseCode(res.data.courseCode);
                    setPrecourseName(res.data.courseName);
                    setPrelocation(res.data.trainingLocation);
                    setChecktechcall(res.data.techCall);
                    settrainer_id(train);
                    setTrainerName(res.data.trainerName);
                    setDays(res.data.numberOfTrainingDays);
                    setCheckTraining("Update");
                    setPreTotalParticipants(res.data.totalParticipants);
                    }
                    
                  });

                  axios.get(`${window.baseUrl}Flags/get/${window.Id}`)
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

              }
            
  } 
  else if( user_authority == 3){
           
          
  
    setUser(localStorage.getItem('user_name'));
   
  if(window.Id != null){
  axios
 .get(`${window.baseUrl}requirement/getReq/`+window.Id)
 .then((res) => {
  var dels = res.data.deliverySpocId+','+res.data.deliverySpocName;
  setLead_generation(res.data.leadstage);
   setMode_of_delivery(res.data.modeOfDelivery);
   setTotal_participant(res.data.noOfParticipants);
   setCustomer_name(res.data.customerName);
   setReqMonth(new Date(res.data.month));
   setTrianing_duration(res.data.trainingDuration);
   setCompany(res.data.company);
   setCourse_code(res.data.coursecode);
   setDelivery_spoc(dels);
   setTechnology(res.data.technology);
   setCourse_name(res.data.coursename);
   setAltTech(res.data.altTech);
   setUser(res.data.salesSpocName);

  
 })  
 axios
          .get(`${window.baseUrl}getDeliveryData/${window.Id}`)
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
          
          axios.get(`${window.baseUrl}getTrainingByReq/${window.Id}`)
          .then((res)=>{
            
            if(res.data != ''){
              var train = res.data.trainerId+','+res.data.trainerName;
            setPre_month(new Date(res.data.month));
            setPrecourseCode(res.data.courseCode);
            setPrecourseName(res.data.courseName);
            setPrelocation(res.data.trainingLocation);
            setChecktechcall(res.data.techCall);
            settrainer_id(train);
            setTrainerName(res.data.trainerName);
            setDays(res.data.numberOfTrainingDays);
            setPropTotalDays(res.data.numberOfTrainingDays);
            setPropTotalParticipants(res.data.totalParticipants);
            setCheckTraining("Update");
            setPreTotalParticipants(res.data.totalParticipants);
            console.log(train);
            console.log(res.data.trainerId);    
            }
            
          });

          axios.get(`${window.baseUrl}Flags/get/${window.Id}`)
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

          axios.get(`${window.baseUrl}proposal/findProposal/reqId/${window.Id}`)
                  .then(res => {
                    if(res.data){
                      console.log(res.data);  
                    setCostPerDay(res.data.costPerDay);
                    settotalOrderValue(res.data.totalOrderValue);  
                    setRemarketPercent(res.data.reMarketerPercent);
                    setRemarketer(res.data.reMarketerValue);
                    setContingencyPercent(res.data.contingencyPercent);
                    setContingency(res.data.contingencyValue);
                    setRevenue(res.data.gkRevenue);
                    setGrossProfitPercent(res.data.grossProfitPercent);
                    totalExpense = res.data.totalExpense;
                    setPropRemarks(res.data.salesSpocRemarks);
                    setRead(true);
                    setPropManagerRemarks(res.data.salesManagerRemarks);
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
        fetch(`${window.baseUrl}requirement/getSalesSpocs`)
        .then(res => res.json() )
        .then(records => {
            setSale_spc(records);
           
        });
    },[]);

    useEffect(() => {
        fetch(`${window.baseUrl}user/get/userByRole/Delivery Spoc`)
        .then(res => res.json() )
        .then(records => {
            setDel_spc(records);
        });
    },[]);

    useEffect(() => {
        fetch(`${window.baseUrl}utility/get/leadstg`)
        .then(res => res.json() )
        .then(records => {
            setLead_gen(records);
        });
    },[]);
    useEffect(() => {
        fetch(`${window.baseUrl}utility/get/modlvry`)
        .then(res => res.json() )
        .then(records => {
            setModl(records);
        });
    },[]);
    useEffect(() => {
        fetch(`${window.baseUrl}utility/get/company`)
        .then(res => res.json() )
        .then(records => {
            setcompany(records);
        });
    },[]);
    useEffect(() => {
      fetch(`${window.baseUrl}customer/get`)
      .then(res => res.json() )
      .then(records => {
          
          setcustomer(records);

      });

  },[]);
    useEffect(() => {
        fetch(`${window.baseUrl}utility/get/TECH`)
        .then(res => res.json() )
        .then(records => {
            setTechnologys(records);
        });
    },[]);

  
    let updateHandleSubmit =() => async(e) => {
      e.preventDefault();
      console.log("sales_spoc"+sales_spoc);
        if(sales_spoc.length>0){
          
            var salespc = sales_spoc.split(',');
            console.log("Salespc"+salespc);
            salesspcId =  salespc[0];
            salesspcName =  salespc[1];
            console.log(salesspcId +" "+salesspcName);
            
        }
        
        
        try{
          
            let res = await fetch(`${window.baseUrl}requirement/updateRequirement`,{
                method : "PUT",
                headers:{
                    'content-Type':'application/json',
                },
                body: JSON.stringify({
                  id  : window.Id,
                    leadstage : lead_generation,
                    customerName : customer_name,
                    company : company,
                    modeOfDelivery : mode_of_delivery,
                    technology : technology,
                    month : ((reqMonth.getFullYear()) + "/"+(reqMonth.getMonth()+1)),
                    coursecode : course_code,
                    coursename : course_name,
                    noOfParticipants : total_participant,
                    trainingDuration : trianing_duration,
                    deliverySpocId : delspc[0],
                    deliverySpocName : delspc[1],
                    salesSpocId : salesspcId,
                    salesSpocName : salesspcName
                }) 
                 
            });
            
            
            if(res.status === 200){
                
                navigate("/Requirementt")
            }
            else{
                
                alert("some error occured");
            }
        }
        catch(err){
            console.log(err);
        }

    } 
    let handleSubmit =(newstate) => async(e) => {
        setOpen(!open);
        e.preventDefault();
        if(sales_spoc.length>0){
            
            var salespc = sales_spoc.split(',');
            salesspcId = salespc[0] ;
            salesspcName = salespc[1];
    
        }
        
        try{
            let res = await fetch(`${window.baseUrl}requirement/addRequirement`,{
                method : "POST",
                headers:{
                    'content-Type':'application/json',
                },
                body: JSON.stringify({
                    leadstage : lead_generation,
                    customerName : customer_name,
                    company : company,
                    modeOfDelivery : mode_of_delivery,
                    technology : technology,
                    month : ((reqMonth.getFullYear()) + "/"+(reqMonth.getMonth()+1)),
                    coursecode : course_code,
                    coursename : course_name,
                    noOfParticipants : total_participant,
                    trainingDuration : trianing_duration,
                    deliverySpocId : delspc[0],
                    deliverySpocName : delspc[1],
                    salesSpocId : salesspcId,
                    salesSpocName : salesspcName,
                    altTech : altTech,
                })  
            });
            
            
            if(res.status === 200){
                
                navigate("/Requirementt")
            }
            else{
                
                alert("some error occured");
            }
        }
        catch(err){
            console.log(err);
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
    const[usd,setUsd] = useState("");
    const[sgd,setSgd] = useState("");
    const[eur,setEur] = useState("");
    const[bufferUsd,setBufferUsd] = useState("");
    const[bufferSgd,setBufferSgd] = useState("");
    const[bufferEur,setBufferEur] = useState("");
    const[trainerdata,setTrainerdata] = useState([]); 
    const[preTotalParticipants,setPreTotalParticipants] = useState("");
    let res;
    let res1;
    let res2;
    let value1;
    window.dict = {};

    function calculateExpense(){
     window.sum=0; 
     for(let key in window.dict){
       window.sum = Number((window.sum + Number((window.dict[key] === undefined?0:window.dict[key]))).toFixed(2));
     }
   }

  
  function finalCheck(){
    let flag=0; 
    if(checkTravel === true){
      
      if(!("Travel" in window.dict)){
       
        flag += 1;
      }
    }  
    if(checkAccom === true){
      if(!("Accommodation" in window.dict)){
        flag += 1;
      }
    }  
    if(checkPerDiem === true){
      if(!("Perdiem" in window.dict)){
        flag += 1;
      }
    }  
    if(checkLocalCharges === true){
      if(!("Local Conve" in window.dict)){
        flag += 1;
      }
    }  
    if(checkVisa === true){
      if(!("visa" in window.dict)){
        flag += 1;
      }
    }  
    if(checkVenue === true){
      if(!("Venue" in window.dict)){
        flag += 1;
      }
    }  
    
    
    return flag;
  }


   function total(deliveryExpenseHead,cost,currency_type,cost_des,pax,days){
    // abc();
    // let name='inrCost';
    if(currency_type === "USD"){
       value1 = cost*bufferUsd;
    }
    else if(currency_type === "SGD"){
      value1 = cost*bufferSgd;
    }
    else if(currency_type === "EUR"){
       value1 = cost*bufferEur;
    }
    else if(currency_type === "INR"){
      value1 = cost;
    }
    if(cost_des === "per pax"){
      value1 = value1 * pax;
      window.dict[deliveryExpenseHead] = value1;
      calculateExpense();  
      return (value1);
    }
    else if(cost_des === "per day"){
      value1 = value1 * days;
      window.dict[deliveryExpenseHead] = value1;
      calculateExpense();  
      return value1;
    }
    else if(cost_des === "per pax per day" ){
      value1 = value1 * days * days;
      window.dict[deliveryExpenseHead] = value1;
      calculateExpense();  
      return (value1);  
    }
    else if(cost_des === "per training" ){
      window.dict[deliveryExpenseHead] = value1;
      calculateExpense();  
      return (value1);  
    }
  }

  useEffect(() => {
    axios
      .get(`${window.baseUrl}trainerdetails/get`)
      .then((response) => {
        setTrainerdata(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
    
  useEffect(() => {
    axios
      .get(`${window.baseUrl}utility/get/DLVEXPHD`)
      .then((res) => {
        setDelexp(res.data);
        console.log(delexp);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    axios
      .get(`${window.baseUrl}utility/get/FOREX`)
      .then((res) => {
        setCur(res.data);
        
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    axios
      .get(`${window.baseUrl}utility/get/COSTDESC`)
      .then((res) => {
        setCostdes(res.data);
        
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

    const handChange = event => {
      settrainer_id(event.target.value);
      var tr_name = event.target.value.split(",");
      setTrainerName(tr_name[1]);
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
        
        
        }
    }
   const deleteTableRows = (index)=>{
        const rows = [...rowsData];
        rows.splice(index, 1);
        setRowsData(rows);
   }
 
   const preHandleChange = (index, evnt)=>{
   
    const { name, value } = evnt.target;
    const rowsInput = [...rowsData];
    rowsInput[index][name] = value;
    setRowsData(rowsInput);
    console.log(rowsData);
}



 let submitPreConfirmation = async(e) => {

    saveFlag = false;


    let trows = document.getElementById("preConfExpHeadTbltBody").rows;
    for (let rindex = 0; rindex < trows.length; rindex++) {
        let name = 'inrCost';
        let value = document.getElementById("inrCost"+rindex).value;
      rowsData[rindex][name] = value;
    }

    


    let flag = finalCheck();

    if(flag > 0){
        alert("Something is missing");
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
    });

    
    let reqdata = JSON.stringify({
      "reqList" : rowsData,
    }) 
    let formData = new FormData();
    formData.append("reqList" , reqdata);
    formData.append("reqId",window.Id);

    let form = new FormData();
    form.append("reqId" , window.Id);
    form.append("totalExpense",window.sum);
    // const con = {'Content-Type' :  'multipart/form-data'}
  
    try {
      const config = {
        headers : {'Content-Type' :  'application/json'}
    }
    try{  
      if(checkTraining === "Update"){
        console.log("CheckTraingInfo"+checkTraining);
        res = await axios.put(`${window.baseUrl}updateTrainingData/`,data,config);
      }
      else{
        res = await axios.post(`${window.baseUrl}postTraining/`,data,config);
      }

      if(checkFlags === "Update"){
        console.log("Sending Check flags"+checkFlags);
        res2 = await axios.put(`${window.baseUrl}Flags/updateFlags`,data1,config);
      }
      else{
        res2 = await axios.post(`${window.baseUrl}Flags/storeFlags`,data1,config);
      }

      if(checkDeliveryExpense === "Update"){
        console.log("checkDeliveryExpense"+checkDeliveryExpense);
        res1 =  axios.put(`${window.baseUrl}updateDeliveryData`,formData);
      }
      else{ 
        res1 =  axios.post(`${window.baseUrl}postDeliveryData/`,formData);
      }
      let res4 = axios.post(`${window.baseUrl}preConformation/emailNotify`,form);
    
    }
    catch(err){
      alert("Error while posting");
    }
    if((res.status)== 200){
      navigate("/Requirementt");
    }
  }
  catch(err){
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
const[contingency,setContingency] = useState(0);
const[remarketPercent,setRemarketPercent] = useState(0);
const[contingencyPercent,setContingencyPercent] = useState(0);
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




const setCost = event => {
  setCostPerDay(event.target.value);
  settotalOrderValue(event.target.value * days);
  setRevenue((event.target.value * days) - (totalExpense + remarketer + contingency));
  setGrossProfitPercent(((event.target.value * days) - (totalExpense + remarketer + contingency))/(event.target.value * days)*100);
  
}

const setremarket = event => {

  setRemarketPercent(event.target.value);
  setRemarketer(totalOrderValue * event.target.value / 100);
  setRevenue(totalOrderValue - (totalExpense + (totalOrderValue * event.target.value / 100) + contingency));
  setGrossProfitPercent((totalOrderValue - (totalExpense + (totalOrderValue * event.target.value / 100) + contingency))/totalOrderValue*100);
}

const setContin = event => {
 
  setContingencyPercent(event.target.value);
  setContingency(totalOrderValue * event.target.value / 100);
  setRevenue(totalOrderValue - (totalExpense + remarketer + (totalOrderValue * event.target.value / 100)));
  setGrossProfitPercent((totalOrderValue - (totalExpense + remarketer + (totalOrderValue * event.target.value / 100)))/totalOrderValue*100);

}


useEffect(()=> {
  if(user_authority == 5){
    if(window.Id != null){
      axios.get(`${window.baseUrl}proposal/findProposal/reqId/${window.Id}`)
                  .then(res => {
                    if(res.data){
                      console.log(res.data);  
                    setCostPerDay(res.data.costPerDay);
                    settotalOrderValue(res.data.totalOrderValue);  
                    setRemarketPercent(res.data.reMarketerPercent);
                    setRemarketer(res.data.reMarketerValue);
                    setContingencyPercent(res.data.contingencyPercent);
                    setContingency(res.data.contingencyValue);
                    setRevenue(res.data.gkRevenue);
                    setGrossProfitPercent(res.data.grossProfitPercent);
                    totalExpense = res.data.totalExpense;
                    }
                  })
    }
  }
},[]);

let propHandleSubmit = async(e) => {
  
  let prop_data = JSON.stringify({
    reqId : window.Id,
    costPerDay : costPerDay,
    totalExpense : totalExpense,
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
    headers : {'Content-Type' :  'application/json'}
}
  if(grossProfitPercent <= 20){
    if(propRemarks.length == 0){
    setError(true);
    console.log("Inside Remarks ");
    console.log(error);
  }
  else{
    try {
      let prop = await axios.post(`${window.baseUrl}proposal/addproposal`,prop_data,config);
      console.log(prop);
      if(prop.status === 200){
        alert("Proposal added successfully");
        navigate("/Requirementt");
      }
    }catch(err){
      alert(err.message);
    }

  }
  }
    if(grossProfitPercent > 20) {
      try {
        
      let prop = await axios.post(`${window.baseUrl}proposal/addproposal`,prop_data,config);
      console.log(prop);
      if(prop.status === 200){
        alert("Proposal added successfully");
        navigate("/Requirementt");
      }
    
    }catch(err){
      alert(err.message);
    }
    
  }
 

}

let handleApprove = async(e) => {
  if(propManagerRemarks.length == 0 ){
    setError(true);
  }
  else{
  let form = new FormData();
  form.append('consentStatus' , true);
  form.append('reqId' , window.Id);
  form.append('remarks',propManagerRemarks);
  try{
    
  let app = await axios.post(`${window.baseUrl}requirement/action/consentStatus`,form);
  if(app.status === 200){
    alert("Proposal Approved");
    navigate("/ConsentTable");
  }
  }
  catch(err){
    alert(err.message);
  }
}
}
let handleReject = async(e) => {
  if(propManagerRemarks.length == 0 ){
    // debugger;
    setError(true);
  }
  else{
  let form = new FormData();
  form.append('consentStatus' , false);
  form.append('reqId' , window.Id);
  form.append('remarks',propManagerRemarks);
  try{
    
  let app = await axios.post(`${window.baseUrl}requirement/action/consentStatus`,form);

  }
  catch(err){
    alert("proposal Rejected");
    navigate("/ConsentTable");
  }
}
}



const[po_numbers,setpo_numbers]=useState();
   const[po_values,setpo_values]=useState();
   const[file_uploads,setfile_uploads]=useState('');
   const[fileName,setFileName] = useState('');
  //  const[fileupload,setfileupload]=useState([]);
   
   let  windowrepo = "GKTSAGE_Repo/PO UPDATE"
   const[id,setId] = useState("");
   const uploadFile = event => {
   console.log(event.target.files[0]);
   setfile_uploads(event.target.files[0]);
   setFileName(event.target.files[0].name);
} 
   const[poDoc,setpoDoc] = useState([]);
   let handlePoSubmit=async(e)=>{
   e.preventDefault();
   let data = JSON.stringify({
   reqId: window.Id,
   poValue:po_values,
   poDocName : fileName
      });
    

    try{
      const config={
        headers :{'Content-Type':'multipart/form-data'}
       }
       const  formData = new FormData();
       formData.append("PO",data);
       formData.append("poDoc",file_uploads);
      //  formData1.append("filename","check");
      //  formData1.append("filepath",windowrepo);

       let res = axios.post("http://localhost:8082/gktsage/purchaseOrder/storePO",formData,config)
      //  let res1 = axios.post("http://localhost:8083/gktsage/oneDrive/upload",formData1,config)

        if(res.status==200 && res1.status){
        alert("po updated successfully");
        window.location.reload(false);
      }
      else{
        alert("some error occured");
      }
     }
     catch(err){
      console.log(err);
     }
   };




  return (
    <div className="scroll">
        <SageMenu/>
    <Box sx={{ width: '90%' }}>
     <div className="toptab">
        <Tabs className="toptabs"  value={value} onChange={handleChange} variant="scrollable"
  scrollButtons="auto" >
          <Tab className="requirementtab" label="Requirement" {...a11yProps(0)} />
          <Tab className="preconfirmationtab" label="Pre-Confirmation" {...a11yProps(1)} />
          <Tab className="proposaltab" label="Proposal" {...a11yProps(2)} />
          <Tab className="invoicetab " label="Po-update" {...a11yProps(3)} />
          <Tab className="poupdatetab" label="Invoice-Upload" {...a11yProps(4)} />
        </Tabs>
      </div>

      <TabPanel value={value} index={0}>
    
      <div className="featured1">
    
    {/* <div >  </div> */}
   

    <div className="b1">
            <div className="a1">
      <div className="reqno"> 
              
          <div className="desc"><DescriptionIcon className="des-icon"/></div>
          < div  className="reqno0">Requirement Number</ div >
        < div  className="reqno1">{window.Id}</ div >  
      </div>
      </div>
      </div>
      
      <div className="b2">
      <div className="a1">
      <div className="featureditem1"> 
       
            <div className="ss"><SupportAgentIcon  className="des-icon"/></div>
            < div  className="salesname0">Sales Spoc</ div >
          
        < div  className="salesname1">{user}</ div >
      </div>
      </div>
      </div>

      <div className="b3">
      <div className="a1">
      <div className="featuredItem1">
       
            <div className="dss1"><PermContactCalendarIcon className="des-icon"/> </div>
          < div  className="delspcname0">Delivery Spoc</ div >
        
        < div  className="delspcname1">{delivery_spoc}</ div >
      </div>
      </div>
      </div>
      <div className="b4">
      <div className="a1"> 
      <div className="featuredItem1"> 
       
            <div className="ec"><CurrencyRupeeIcon className="des-icon"/></div>
          < div  className="featuredmoney4" > Estimated Cost</ div >
          
        < div  className="reqno2"></ div >

      </div>
      </div>
      </div>
      <div className="b5">
      <div className="a1">
      <div className="featuredItem1">
          <div className="pv1">
            <NoteAddIcon className="des-icon"/> </div>
          < div  className="featuredmoney5">Po Value</ div >
        < div  className="reqno2"></ div >
      </div>
      </div>
      </div>
      <div className="b6">
      <div className="a1">  
      <div className="featuredItem1">
         <div className="pu1"><CalendarMonthIcon className="des-icon"/> </div>
          < div  className="featuredmoney6">Po Date</ div >
         <div className="reqno2"></div>
        </div>
        </div>
        </div>
        <div className="container50">
        {/* <div "></div> */}
           <div className="left">
           <div className="ld">
                <form>
                <label className="leadgeneration" >Lead Stage</label>
                <input type="text" className="training" value={lead_generation} readOnly={true} ></input>
                </form>
            </div>


            <div className="md">
                <form>
                <label className="leadgeneration">Mode Of Delivery</label>
                <select className="training" value={mode_of_delivery} onChange={(e) => setMode_of_delivery(e.target.value)}>
                <option value=''></option>
                {modl.map(lead =>(
                    <option value={lead.value}> {lead.value}</option>
                ))}
                </select>
                </form>
            </div>

            <div className="dss">
                <form>
                <label className="leadgeneration">Total Participant</label>
                <input type="number"  className="training"  value={total_participant} name="Total Participant" id="TrainingDuration" required onChange={(e) => setTotal_participant(e.target.value)}></input>
                </form>
            </div>
           
           </div>
           {/* <div>  
           
           
             <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={open}
        timeout={0.5}
        onClick={handleClose}
      >
        <CircularProgress color="success" />
      </Backdrop>
      <Snackbar
        anchorOrigin={{ vertical, horizontal }}
        open={open}
        onClose={handleClose}
        message="Requirement added successfully."
        type="success"
        key={vertical + horizontal}
      />
            </div> */}


            <div className="center">

            <div className="ld">
                <form>
                <label className="leadgeneration">Customer Name</label>
                <Autocomplete
                
                    className="training"
                    id ="cus-name"
                    value={customer_name}
                    // size="small"
                    onChange={(e,value) => {setCustomer_name(value)}}
                    options={customer.map(c => (c.cusName))}
                    // sx={{ width: 150, maxHeight: 10px }}
                    renderInput={(params) => <TextField {...params} value={customer_name}  /*margin="top"*/ size="small" variant="standard" height="25px"    />}
                />
                </form>
            </div>
           
            <div className="md">
                <form>
                <label className="leadgeneration">Month</label>
                
                <DatePicker
                className="training dtPickerFld"
                selected={reqMonth}
                minDate={new Date()}
                maxDate={addDays(new Date(), 365)}
                onChange={(date) => setReqMonth(date)}
                dateFormat="MM/yyyy"
                showPreviousMonths = "false"
                showMonthYearPicker
                popperPlacement="top"
                />
                </form>
            </div>

            <div className="dss">
                <form>
                <label className="leadgeneration">Training Duration</label>
                <input  className="training" type="number"    value={trianing_duration} name="Training Duration" id="TrainingDuration" required onChange={(e) => setTrianing_duration(e.target.value)}></input>
                </form>
            </div>
           
              
            </div>

            <div className="right">

            <div className='ld'>
                <form>
                <label className="leadgeneration">Company</label>
            
            <select className="training" value={company} onChange={(e) => setCompany(e.target.value)}>
                <option value=''></option>
                {comp.map(lead =>(
                    <option value={lead.value}> {lead.value}</option>
                ))}
                </select>
           
            </form>
            </div>

            <div className="md">
                <form>
                    
                <label className="leadgeneration">Course Code</label>
                <input type="text" className="training" value={course_code} name="Course Code"  id="CourseCode" required onChange={(e) => setCourse_code(e.target.value)}></input>
              
                </form>
            </div>

            <div className="dss">
            <form>
                <label className="leadgeneration">Course Name</label>
                <input className="training" type="text" value={course_name} name="Course Name" id="CourseName" minlength="10" required onChange={(e) => setCourse_name(e.target.value)}></input>
               </form>
                
            </div>
            </div>
 
        <div className="right1">
        <div className="ld">
                <form>
                <label className="leadgeneration">Technology</label>
                {/* <input type="text" value={technology} name="Technology" id="Technology" required onChange={(e) => setTechnology(e.target.value)}></input> */}
                <select className="training" value={technology} onChange={(e) => technologyChange(e)}>
                <option value=''></option>
                {tech.map(lead =>(
                    <option value={lead.value}> {lead.value}</option>
                ))}
                </select>
                </form>
            </div>

            <div className="md">
            <form>
                <label className="leadgeneration">Technology-Others</label>
                <input className="training" type={"text"} readOnly={flag_check} value={altTech} onChange={(e) => setAltTech(e.target.value)}></input> 
                </form>
            </div>

            
            <div className="dss">
            <form>
                <label className="leadgeneration">Delivery Spoc</label>
                {/* <input type="text" value={delivery_spoc} name="Delivery Spoc" id="Delivery Spoc"  required onChange={(e) => setDelivery_spoc(e.target.value)}></input> */}
                <select className="training" value={delivery_spoc} onChange={(e) => setDelivery_spoc(e.target.value)}>
                <option value=''></option>
                {del_spc.map(lead =>(
                  <option value={lead}> {lead}</option>
              ))}
                </select>
                 </form>
                
            </div>

            <div className="dssreasgn">
                <form>
                <label className="leadgeneration">Re-Assign</label>
                <select className="training" value={sales_spoc} onChange={(e) => setSales_spoc(e.target.value)}>
                <option value=''></option>
              {sale_spc.map(lead =>(
                  <option value={lead}> {lead}</option>
              ))}
                </select>
                </form>
            </div>

           </div>
           
           {user_authority== 5 && window.Id == null ? <button className='save0' id="req-save-btn"    onClick={handleSubmit({vertical: 'top',horizontal: 'right',})}>SAVE</button> : null}
           { user_authority== 5 && window.Id != null ?<button className='save2' id="requpdatebtn"   onClick={updateHandleSubmit({vertical: 'top',horizontal: 'right',})}>Update</button>:null}
          
           {/* </div> */}
 </div>
        </div>
        
  


      </TabPanel>
    

{/* PreConfirmation Page */}

      <TabPanel value={value} index={1}>
      <div className="box1">
      <div className="box2"></div>
      <h3 className="trinfo">Training Information</h3>
      <div className="perconfirm0">
      <div className='perconfirm1'></div>
          <div className='trainer'>
          <label className="trainer1">Trainer</label>
          <select  className="trainer2" value={trainer_id} onChange={handChange}>
            <option></option>
            {trainerdata.map((data)=>(
              <option value={data}>{data}</option>
              ))}  
        </select>
        </div>

        <div className='trainername'>
          <label className='trainername1'>Trainer Name</label>
          <input type={"text"} className='trainername2' required value={trainerName} onChange={e => {setTrainerName(e.target.value)}}></input>
        </div>
     

      
        <div className='coursecode'>
          <label className='coursecode1'>Course Code</label>
          <input type={"text"} className='coursecode2' required value={precourseCode} onChange={e => {setPrecourseCode(e.target.value)}}></input>
        </div>

        <div className='trainingdays'>
          <label className='trainingdays1'>Training Days</label>
          <input type={"number"} className='trainingdays2'value={days} required onChange={e => {setDays(e.target.value)}}></input>
        </div>
      

      
        <div className='coursename'>
          <label className='coursename1'>Course Name</label>
          <input type={"text"}  className='coursename2' value={precourseName} required onChange={e => {setPrecourseName(e.target.value)}}></input>
        </div>

        <div className='month'>
          <label className="month1">Month</label>
          
          <DatePicker
                className="dates dtPickerFld"
                selected={pre_month}
                minDate={new Date()}
                maxDate={addDays(new Date(), 365)}
                onChange={(date) => setPre_month(date)}
                dateFormat="MM/yyyy"
                showPreviousMonths = "false"
                showMonthYearPicker
                popperPlacement="top"
                />
        </div>
      

      
        <div className='location'>
          <label className="location1">Location</label>
          <input type={"text"} className="location2" value={prelocation} required onChange={e => {setPrelocation(e.target.value)}}></input>
        </div>

        <div className='totalparticipants'>
          <label className='totalparticipants1'>Total Participants</label>
          <input type={"text"}  className='totalparticipants2' value={preTotalParticipants} required onChange={e => {setPreTotalParticipants(e.target.value)}}></input>
        </div>

        
      </div>
    

      <div className="containerp0">
      <div className='containerp1'></div>

      <div className="techcall">
          <label className="techcall1">Tech Call</label> 
          <div className="techcall2">
          <Stack  direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
        <AntSwitch inputProps={{ 'aria-label': 'ant design' }} name="Tech Call"  checked={checktechcall} onChange={(e) => {{setChecktechcall(e.target.checked)}}}/>
        <Typography>Yes</Typography>
      </Stack>
      </div>
        </div>

        <div className="travelp">
          <label className="travelp1">Travel</label> 
          <div className="travelp2">
          <Stack  direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
        <AntSwitch inputProps={{ 'aria-label': 'ant design' }} name="Travel"  checked={checkTravel} onChange={(e) => {{setCheckTravel(e.target.checked)};acTableRows(e);}}/>
        <Typography>Yes</Typography>
      </Stack>
      </div>
        </div>

        <div className="accomp">
          <label className="travelp1">Accomodation</label>
          <div className="travelp2">
          <Stack  direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
        <AntSwitch  inputProps={{ 'aria-label': 'ant design' }} name="Accommodation" checked={checkAccom} onChange={(e) => {{setCheckAccom(e.target.checked)};acTableRows(e);}}/>
        <Typography>Yes</Typography>
      </Stack>  
      </div>
        </div>

        <div className="perdimp">
          <label className="travelp1">Per-diem</label>
          <div className="travelp2">
          <Stack  direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
        <AntSwitch  inputProps={{ 'aria-label': 'ant design' }} name="Perdiem" checked={checkPerDiem} onChange={(e) => {{setCheckPerDiem(e.target.checked)};acTableRows(e);}}/>
        <Typography>Yes</Typography>
      </Stack> 
      </div> 
        </div>

        <div className="locp">
          <label className="travelp1">Local Charges</label> 
          <div className="travelp2">
          <Stack   direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
        <AntSwitch  inputProps={{ 'aria-label': 'ant design' }} name="Local Conve" checked={checkLocalCharges} onChange={(e) => {{setChecklocalCharges(e.target.checked)};acTableRows(e);}} />
        <Typography>Yes</Typography>
      </Stack> 
      </div>
        </div>

        <div className="visap">
          <label className="travelp1">Visa</label> 
          <div className="travelp2">
          <Stack  direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
        <AntSwitch  inputProps={{ 'aria-label': 'ant design' }} name="visa" checked={checkVisa} onChange={(e) => {{setCheckVisa(e.target.checked)};acTableRows(e);}} />
        <Typography>Yes</Typography>
      </Stack> 
        </div>
        </div>

        <div className="venuep">
          <label className="travelp1">Venue</label>
          <div className="travelp2">
          <Stack  direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
        <AntSwitch  inputProps={{ 'aria-label': 'ant design' }} name="Venue" checked={checkVenue} onChange={(e) => {{setCheckVenue(e.target.checked)};acTableRows(e);}}/>
        <Typography>Yes</Typography>
      </Stack>  
        </div>
        </div>
      </div>


      
      
      <div className="containerp3">
          <div className="containerp4"></div>
                 <table  id="preConfExpHeadTbl">
                    <thead >
                      <tr>
                          <th className="dpxp1">Delivery Expense</th>
                          <th className="cp1">Cost</th>
                          <th className="ct1">Currency Type</th>
                          <th className="cd1">Cost Des</th>
                          <th className="pp1">Pax</th>
                          <th className="dys1">Days</th>
                          <th className="ic1">INR Cost</th>
                          <th><button className="buttonp1" onClick={e=>{addTableRows()}} ><AddToPhotosIcon/></button></th>
                      </tr>
                    </thead>
                   <tbody id="preConfExpHeadTbltBody">
                   {rowsData.map((data, index)=>{
                            const {deliveryExpenseHead,cost,currencyType,costDesc,pax,days,inrCost}= data;
             
            return(
           
                <tr id = {index}>
                <td><select  className="dpxp2" value={deliveryExpenseHead} onChange={(evnt)=>(preHandleChange(index,evnt))}  name="deliveryExpenseHead"><option></option>{delexp.map(d=>(<option>{d.value}</option>))};</select>{addReq("DeliveryExpenseHead",deliveryExpenseHead)}</td>
                <td><input className="cp2" type="number"  value={cost} onChange={(evnt)=>(preHandleChange(index,evnt))} name="cost" id="cos"/>{addReq("cost",cost)}</td>
                <td><select className="ct2" value={currencyType} onChange={(evnt)=>(preHandleChange(index,evnt))} name="currencyType"><option></option>{cur.map(d=>(<option value={d.value}>{d.value}</option>))};</select>{addReq("CurrecyType",currencyType)}</td>
                <td><select   className="cd2" value={costDesc} onChange={(evnt)=>(preHandleChange(index,evnt))} name="costDesc"><option></option>{costdes.map(d=>(<option value={d.value}>{d.value}</option>))};</select>{addReq("CostDescription",costDesc)}</td>
                <td><input  className="pp2" type="number"  value={pax} onChange={(evnt)=>(preHandleChange(index,evnt))} name="pax" />{addReq("Pax",pax)}</td>
                <td><input  className="dys2" type="number" id="inr_cost" value={days} onChange={(evnt)=>(preHandleChange(index,evnt))} name="days"/>{addReq("Days",days)}</td>
                <td><input  className="ic2" type="number" id={"inrCost"+index} readOnly={true} value={total(deliveryExpenseHead,cost,currencyType,costDesc,pax,days)} /*onChange={(evnt)=>{(preHandleChange(index,evnt));abc()}}*/ name="inrCost" /></td>
                <td><button className="xbtnp2" onClick={()=>(deleteTableRows(index))}><DeleteForeverIcon/></button></td>
            </tr>
          
            ) 
             
        })
      }    
                   </tbody> 
                </table>
                </div>
              
        
       

    
     <div className="containerp6">
      <div className='containerp5'>
         <div className="formp31">
          <div className="forexp">Forex</div>
          <div className="torp">Today Rate</div>
          <div className="buffp">Buffer</div>
         </div>

         <div className="formp32">
          <div className="usdp"> <span class="fi fi-us"></span> USD</div>
          <div>
          
          <input className="usdp1" value={usd} readOnly type={"number"}></input>
          <div className="rup-icon"><CurrencyRupeeIcon /*sx={{fontSize : 20}}*//></div></div>
          <div>
          <input className="usdp2" value={bufferUsd} type={"number"} onChange={(e)=> {setBufferUsd(e.target.value)}}></input>
          <div className="rup-icon1"><CurrencyRupeeIcon sx={{fontSize : 20}}/></div>
          </div>
         </div>

         <div className="formp33">
         <div className="usdp"><span class="fi fi-sg"></span> SGD</div>
         <div>
          <input className="usdp1" value={sgd} readOnly type={"number"}></input>
          <div className="rup-icon"><CurrencyRupeeIcon sx={{fontSize : 20}}/></div></div>
          <div>
          <input className="usdp2" value={bufferSgd} type={"number"} onChange={(e)=> {setBufferSgd(e.target.value)}}></input>
          <div className="rup-icon1"><CurrencyRupeeIcon sx={{fontSize : 20}}/></div>
          </div>
         </div>
      
         <div className="formp34">
         <div className="usdp"> <span class="fi fi-eu"></span> EUR</div>
         <div>
          <input className="usdp1" value={eur} readOnly type={"number"}></input>
          <div className="rup-icon"><CurrencyRupeeIcon sx={{fontSize : 20}}/></div></div>
          <div>
          <input className="usdp2" value={bufferEur} type={"number"} onChange={(e)=> {setBufferEur(e.target.value)}}></input>
          <div className="rup-icon1"><CurrencyRupeeIcon sx={{fontSize : 20}}/></div>
          </div>
         </div>
      </div>
    </div>
    

       <div className="container8">
        <div className='container7'></div>
          <label className="totexp1">Total Expense</label>
         <label type="number" className="totexp2"><div className= "rupp" ><CurrencyRupeeIcon/></div>{window.sum}</label>
          </div>
       
      
       
       {user_authority==6 ?<button className="save1" id="precom-save" onClick={(e)=>{submitPreConfirmation()}}>SAVE</button> : null}
       </div>
    
       
      </TabPanel>

      <TabPanel value={value} index={2}>
       
      { user_authority == 6 ? null : <div className="proposal">
      {/* prop1 */}
      <div className='containerprop0'> 
         <div className="formprop31">
          <div className="forexprop">Forex</div>
          <div className="todateprop">Today Rate</div>
          <div className="buffprop">Buffer</div>
         </div>

         <div className="formprop32">
          <div className="usdprop"><span class="fi fi-us"></span> USD</div>
          <div>
          <input className="usdprop1" type={"number"} readOnly value={propUsd}></input>
          <div className="currency4"><CurrencyRupeeIcon /></div></div>
          <div>
          <input className="usdprop2" type={"number"}  readOnly value={propBuffUsd}></input>
          <div className="currency5"><CurrencyRupeeIcon/></div></div>
          </div>

         <div className="formprop33">
         <div className="usdprop"><span class="fi fi-sg"></span> SGD</div>
         <div>
          <input className="usdprop1" type={"number"}  readOnly value={propSgd}></input>
          <div className="currency4"><CurrencyRupeeIcon/></div></div>
          <div>
          <input className="usdprop2" type={"number"}  readOnly value={propBuffSgd}></input>
          <div className="currency5"><CurrencyRupeeIcon/></div></div>
         </div>
      
         <div className="formprop34">
         <div className="usdprop"><span class="fi fi-eu"></span> EUR</div>
         <div>
          <input className="usdprop1" type={"number"}  readOnly value={propEur}></input>
          <div className="currency4"><CurrencyRupeeIcon/></div></div>
          <div>
          <input className="usdprop2" type={"number"}  readOnly value={propBuffEur}></input>
          <div className="currency5"><CurrencyRupeeIcon/></div></div>
         </div>
         </div>
     
    {/* prop2 */}
    <div className='containerprop1'> 
        <div className='daysprop'>
          <div className='daysprop1'>Days</div>
          <input  className='daysprop2' type={"number"} readOnly={true} value={propTotalDays} ></input>
        </div>

        <div className='participant'>
          <div className="daysprop1">Participants</div>
          <input className="daysprop2" type={"number"} readOnly={true} value={propTotalParticipants}></input>
        </div>

        <div className='cosdprop'>
        <div className="cosdprop1">Cost/Day</div>
        <div>
        <input className="cosdprop2" type={"number"} value={costPerDay} onChange = {e => {setCost(e)}}></input>
        <div className="currency0"><CurrencyRupeeIcon/></div>
        </div>
        </div>

        
        <div className="remarketslide1">Re-Marketer %</div>
         <div className="remarketslide2"><Slider
        
        
        // getAriaValueText={valuetext}
        valueLabelDisplay="auto"
        value={remarketPercent}
        onChange = {e => {setremarket(e)}}
        step={1}
        marks
        min={0}
        max={15}/></div>

       <div className="contingencyslide1">Contingency %</div>
         <div className="contingencyslide2"><Slider
        aria-label="Temperature"
        
        // getAriaValueText={valuetext}
        valueLabelDisplay="auto"
        value={contingencyPercent} 
        onChange = {e => {setContin(e)}}
        step={1}
        marks
        min={0}
        max={15}/></div>
        </div>

     {/* prop3 */}

   
        <div className='containerprop2'>
        <div className='totodprop'>
        <div className="totodprop1">Total Order Value</div>
        <div>
         <input className="totodprop2" type={"number"} readOnly value={totalOrderValue}></input>
         <div className="currency1"><CurrencyRupeeIcon/></div>
        </div>
        </div>

        <div className='totexprop'>
        <div className="totodprop1"> Total Expense</div>
        <div>
        <input className="totodprop2" type={"number"} value={totalExpense} readOnly></input>
        <div className="currency1"><CurrencyRupeeIcon/></div>
        </div>
        </div>

        <div className='remarkprop'>
        <div className="totodprop1"> Re Marketer</div>
        <div>
        <input className="totodprop2" type={"number"} readOnly value={remarketer}></input>
        <div className="currency1"><CurrencyRupeeIcon/></div>
        </div>
        </div>

        <div className='contingenprop'>
        <div className="totodprop1"> Contingency</div>
        <div>
        <input  className="totodprop2" type={"number"} readOnly value={contingency}></input>
        <div className="currency1"><CurrencyRupeeIcon/></div>
        </div>
        </div>
        </div>

       {/* prop4 */}
       
       <div className='containerprop3'>

      <div className="travelprop">
          <div  className="travelprop1">Travel</div>
          <div className="travelprop2">
          <Stack direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
         <AntSwitch  inputProps={{ 'aria-label': 'ant design' }}  checked={propTravel}/>
        <Typography>Yes</Typography>
      </Stack>
      </div>
        </div>
        

        <div className="accomprop">
         <div className="travelprop1">Accomodation </div> 
          <div className="travelprop2">
          <Stack direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
         <AntSwitch  inputProps={{ 'aria-label': 'ant design' }} checked={propAccom} />
        <Typography>Yes</Typography>
      </Stack> 
         </div>
        </div>
       
       
         <div className="perdiemprop">
        <div className="travelprop1">Per-diem</div>
        <div className="travelprop2">
          <Stack direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
       <AntSwitch  inputProps={{ 'aria-label': 'ant design' }} checked={propPerdiem} />
        <Typography>Yes</Typography>
      </Stack>  
         </div>
        </div>

        <div className="lochprop">
        <div className="travelprop1">Local Charges</div>
         <div className="travelprop2">
          <Stack direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
        <AntSwitch  inputProps={{ 'aria-label': 'ant design' }} checked={propLocalCharges} />
        <Typography>Yes</Typography>
      </Stack> 
        </div>
        </div>

        <div className="visaprop">
        <div className="travelprop1">Visa</div>
         <div className="travelprop2">
          <Stack direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
        <AntSwitch  inputProps={{ 'aria-label': 'ant design' }} checked={propVisa} />
        <Typography>Yes</Typography>
      </Stack> 
      </div>
      </div>

        <div className="venueprop">
        <div className="travelprop1">Venue </div> 
         <div className="travelprop2">
          <Stack direction="row" spacing={1} alignItems="center">
        <Typography>No</Typography>
        <AntSwitch  inputProps={{ 'aria-label': 'ant design' }} checked={propVenue} />
        <Typography>Yes</Typography>
      </Stack> 
        </div> 
        </div>
        </div>
        
      {/* prop5 */}
      <div className="containerscroll">
      <div className="containerprop4">
       <table  id="preConfExpHeadTbl">
                    <thead >
                      <tr>
                          <th className="deprop1">Delivery Expense</th>
                          <th className="cprop1">Cost</th>
                          <th className="ctprop1">Currency Type</th>
                          <th className="cdprop1">Cost Des</th>
                          <th className="pxprop1">Pax</th>
                          <th className="dysprop1">Days</th>
                          <th className="icprop1">INR Cost</th>
                          {/* <th><button className="buttonp1" onClick={e=>{addTableRows()}} ><AddToPhotosIcon/></button></th> */}
                      </tr>
                    </thead>
                   <tbody id="preConfExpHeadTbltBody">
                   {propRowsData.map((data, index)=>{
                            const {deliveryExpenseHead,cost,currencyType,costDesc,pax,days,inrCost}= data;
             
            return(
           
                <tr id = {index}>
                <td><input  className="deprop2" value={deliveryExpenseHead}  name="deliveryExpenseHead"></input></td>
                <td><input className="cprop2" type="number" readOnly={true}  value={cost} name="cost" id="cos"/></td>
                <td><input className="ctprop2" value={currencyType} name="currencyType"></input></td>
                <td><input   className="cdprop2" value={costDesc} name="costDesc"></input></td>
                <td><input  className="pxprop2" type="number" readOnly={true}  value={pax} name="pax" /></td>
                <td><input  className="dysprop2" type="number" readOnly={true} id="inr_cost" value={days}  name="days"/></td>
                <td><input  className="icprop2" type="number"  id={"inrCost"+index} readOnly={true} value={total(deliveryExpenseHead,cost,currencyType,costDesc,pax,days)}  name="inrCost" /></td>
                
            </tr>
          
            ) 
             
        })
      }    
                   </tbody> 
                </table>
                </div>
            </div>

      {/* prop6 */}
       <div className="containerprop5">  
      
       <div className="gkprop">GK Revenue</div>
       <div>
       <input className="gkprop1" readOnly value={revenue}></input>
       <input className="gkprop2" readOnly value={grossProfitPercent}></input>
       <div className="currency2"><CurrencyRupeeIcon/></div>
       </div>
       <div className="remarks">
        <label className="lab1">Remarks</label>
        <textarea className="txt1"  value={propRemarks} readOnly={read} onChange = {e => {setPropRemarks(e.target.value)}}></textarea>
        {error && propRemarks.length==0 ? <label className="err">This field is required</label> : "" }

      </div>
      {user_authority == 3 ?<div className="remarks1">
        <label className="lab1">Manager Remarks</label>
        <textarea className="txt2"  value={propManagerRemarks} onChange = {e => {setPropManagerRemarks(e.target.value)}}></textarea>
        {error && propManagerRemarks.length==0 ? <label className="err">This field is required</label> : "" }

      </div> : null}
       {/* <div className="progress"><CircularProgress/></div> */}
       <div className="progress1">
       {/* <div className="prop1"><ThumbUpIcon color="success"/></div> */}
       {/* <div className="prop2"><ThumbDownIcon sx={{color:red[500]}}/></div> */}
       </div>
       {user_authority == 5 ?<div>
        <button type="submit" className="saveprop" onClick={e => {propHandleSubmit()}}>SAVE</button>
      </div> : null}
      {user_authority == 3 ?<div>
        <button type="submit" className="saveprop1" onClick={e => {handleApprove()}} >Approve</button>
        <button type="submit" className="saveprop2" onClick={e => {handleReject()}} >Reject</button>
      </div> : null}
       {/* <button className="saveprop">SAVE</button> */}
       </div>
       </div>
}


      </TabPanel>
      <TabPanel value={value} index={4}>
      <body>
 < Container fluid>
   <div className="row">
    {/* col-1 */}
    <div className="col-lg-8">
        <img className="invc-logo" src={invc}></img>
    </div>
    {/* col-2 */}
    <div className=" card col-lg-2 align-self-center">
        <Row>
            <Col className="mb-4" >
            <label>Invoice Update</label>
            </Col>
        </Row>
        <Row>
            <Col>
              <Form>
                <Form.Group className="mb-3">
                    <Form.Label >Invoice Number</Form.Label>
                    <Form.Control type="number" className="form-control"></Form.Control>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Invoice Amount</Form.Label>
                    <Form.Control type="number" className="form-control"></Form.Control>
                </Form.Group>
                <Button type="submit">SUBMIT</Button>
              </Form>
            </Col>
        </Row>
      </div>
    </div>
   </Container>
   </body>

      </TabPanel>
      <TabPanel value={value} index={3}>
      <main >
        <div className="card lg-h-100" style={{marginTop : 2.5 + 'rem', width : 108 +'%', marginLeft : 3 +'%'}} >
        < Container fluid>
          <div className="row">
           {/* col-1 */}
            <div className="col-lg-8">
               <img className="po-logo" src={poimage}></img>
            </div>
           {/* col-2 */}
            <div className=" card col-lg-3 align-self-center">
               <Row>
                   <Col className="mb-4" >
                   <label>REQUIREMENT CLOSURE</label>
                   </Col>
               </Row>

               <Row>
                   <Col>
                     <Form>

                       <Form.Group className="mb-3">
                           <Form.Label >PO Number</Form.Label>
                           <Form.Control type="text" className="form-control" value={po_numbers} required onChange={(e)=>setpo_numbers(e.target.value)}></Form.Control>
                       </Form.Group>

                       <Form.Group className="mb-3">
                           <Form.Label >PO Value</Form.Label>
                           <Form.Control type="number" className="form-control" value={po_values} required onChange={(e)=>setpo_values(e.target.value)}></Form.Control>
                       </Form.Group>

                       <Form.Group className="mb-3">
                           <Form.Label>File Upload</Form.Label>
                           <Form.Control type="file" className="form-control"    required onChange={(e)=> {uploadFile(e)}}></Form.Control>
                           
                       </Form.Group>

                       <Button type="submit" onClick={handlePoSubmit}>SUBMIT</Button>

                     </Form>
                   </Col>
               </Row>
              </div>
          </div>
        </Container>
        </div>
        </main>
      </TabPanel>
    </Box>
    </div>
      
  );
    }