
// // import React from "react";
// // import { useState } from "react";
// // import axios from "axios";
// // import { useEffect } from "react";
// // import { Button, Container } from "react-bootstrap";

// // import Form from "react-bootstrap/Form";
// // import Typography from "@mui/material/Typography";
// // import Switch from "@mui/material/Switch";
// // import Stack from "@mui/material/Stack";
// // import SearchIcon from "@mui/icons-material/Search";
// // import EmailIcon from "@mui/icons-material/Email";
// // import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
// // import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
// // import Popup from "../Popup/popup";
// // import DeleteIcon from "@mui/icons-material/Delete";
// // import EditIcon from "@mui/icons-material/Edit";
// // import { useNavigate } from "react-router-dom";
// // import SageNMenu from "../../sageNMenu/sageMenu";
// // import { toast, ToastContainer } from "react-toastify";
// // import BootstrapTable from "react-bootstrap-table-next";
// // import paginationFactory from "react-bootstrap-table2-paginator";
// // import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

// // export default function Forms() {
// //   const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// //   const navigate = useNavigate();
// //   const [cus_name, setcus_name] = useState("");
// //   const [con_name, setcon_name] = useState("");
// //   const [mobile_num, setmobile_num] = useState("");
// //   const [cus_loc, setcus_loc] = useState("");
// //   const [follow_date, setFollow_date] = useState("");
// //   const [business_type, setBusiness_type] = useState("");
// //   const [address, setAddress] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [mode_of_lead, setMode_of_lead] = useState("");
// //   const [designation, setDesignation] = useState("");
// //   const [dep, setdep] = useState("");
// //   const [country, setcountry] = useState("");
// //   const [data, setData] = useState([]);
// //   const [update, setupdate] = useState(0);
// //   const [disabled, setDisabled] = useState(true);
// //   const [exten, setexten] = useState("");
// //   const [rep, setrep] = useState("");
// //   const [anum, setanum] = useState("");
// //   const [MOLG, setMOLG] = useState([]);
// //   const [isEnabled, setIsEnabled] = useState(true);
// //   const [isOpen, setIsOpen] = useState(true);
// //   const [ispop, setIspop] = useState(false);
// //   const [pub, setpub] = useState([]);
// //   const [del, setdel] = useState([]);
// //   const [molgdbval, setMolgdbval] = useState([]);
// //   const [reassign, setReassign] = useState("");
// //   const [asss, setAss] = useState([]);
// //   const [sales_spoc, setSales_spoc] = useState("");
// //   const [ext, setext] = useState("");
// //   const [extend, setextend] = useState("");
// //   const [del_spoc, setDel_spoc] = useState("");
// //   const [customerAssignedId, setCustomerAssignedId] = useState("");

// //   let salesspcId = useState("");
// //   let salesspcName = useState("");
// //   //let phoneNo = useState('');
// //   //let extt = useState('');

// //   useEffect(() => {
// //     axios
// //       .get(`${window.baseUrl}utility/get/leadgen`, {
// //         headers: {
// //           Authorization: `Bearer ${localStorage.getItem("token")}`,
// //         },
// //       })
// //       .then(res => {
// //         setMOLG(res.data);
// //       })
// //       .catch(error => {
// //         console.log(error);
// //       });
// //   }, []);

// //   useEffect(() => {
// //     if (window.CustId != 0) {
// //       axios
// //         .get(
// //           `${window.baseUrl}customer/getCustomerContacts/${window.CustId}/${window.ContactId}`,
// //           {
// //             headers: {
// //               Authorization: `Bearer ${localStorage.getItem("token")}`,
// //             },
// //           }
// //         )
// //         .then(res => {
// //           document.getElementById("type").value = res.data.btype;
// //           // document.getElementById('mode').value=res.data.modeOfLdGen;
// //           setMode_of_lead(res.data.leadGenMode);
// //           console.log("MOLG_Field :" + res.data.leadGenMode);
// //           document.getElementById("customer-name").value =
// //             res.data.customerName;
// //           document.getElementById("location").value = res.data.customerLocation;
// //           document.getElementById("vendor-address").value =
// //             res.data.customerAddress;
// //           document.getElementById("Technology").value =
// //             res.data.contactPersonName;
// //           document.getElementById("con").value = res.data.contactPersonCountry;
// //           document.getElementById("report").value = res.data.reportingTo;

// //           document.getElementById("Course Name").value = res.data.designation;
// //           document.getElementById("dept").value = res.data.dept;
// //           document.getElementById("vendor-email").value = res.data.email;
// //           document.getElementById("report1").value =
// //             res.data.contactMobileNumber;
// //           document.getElementById("vendor-contact").value = res.data.altNum;
// //           document.getElementById("Follow-UpDate").value = res.data.reqDate;
// //           setSales_spoc(res.data.assignedId + "," + res.data.assignedName);
// //           setCustomerAssignedId(res.data.assignedId);

// //           setupdate(1);
// //         });
// //     }
// //     axios
// //       .get(`${window.baseUrl}customer/getCustomers`, {
// //         headers: {
// //           Authorization: `Bearer ${localStorage.getItem("token")}`,
// //         },
// //       })
// //       .then(res => {
// //         setData(res.data);
// //       })
// //       .catch(error => {
// //         console.log(error);
// //       });
// //   }, []);

// //   const togglePopup = () => {
// //     setDisabled(false);
// //     setTimeout(() => setIsOpen(!isOpen), 10);
// //   };
// //   let toggleSwitch = () => {
// //     setIsEnabled(!isEnabled);
// //   };

// //   function add(data) {
// //     // if(localStorage.getItem('user_id')===data.assignToId){
// //     setupdate(1);
// //     window.Id = data.id;
// //     console.log(window.Id);
// //     document.getElementById("type").value = data.tyOfBusiness;
// //     setMode_of_lead(data.modeOfLdGen);
// //     document.getElementById("customer-name").value = data.cusName;
// //     document.getElementById("location").value = data.cusLoc;
// //     document.getElementById("vendor-address").value = data.cusAdd;
// //     document.getElementById("Technology").value =
// //       data.contactPersonDetails[0].conPerName;
// //     document.getElementById("con").value = data.contactPersonDetails[0].country;
// //     document.getElementById("report").value =
// //       data.contactPersonDetails[0].reportingTo;
// //     document.getElementById("vendor-contact").value =
// //       data.contactPersonDetails[0].altNum;
// //     document.getElementById("Course Name").value =
// //       data.contactPersonDetails[0].design;
// //     document.getElementById("dept").value = data.contactPersonDetails[0].dep;
// //     document.getElementById("vendor-email").value =
// //       data.contactPersonDetails[0].email;
// //     document.getElementById("report1").value =
// //       data.contactPersonDetails[0].mobileNum;
// //     document.getElementById("Follow-UpDate").value = data.cusReqDate;
// //     setTimeout(() => setIsOpen(!isOpen), 10);
// //     setDisabled(true);
// //   }
// //   function dataCheck() {
// //     const id = toast.loading("Please wait...", {});
// //     if (cus_name !== "" && con_name !== '' && mobile_num !== '') { 
// //             axios
// //               .get(
// //                 `${
// //                   window.baseUrl
// //                 }customer/get/verify?mobileNumber=${mobile_num}`,
// //                 {
// //                   headers: {
// //                     Authorization: `Bearer ${localStorage.getItem("token")}`,
// //                   },
// //                 }
// //               )
// //               .then(res => {
// //                 if(res.status === 200) {
// //                   toast.update(id, {
// //                     render: con_name+","+mobile_num+" is already assigned with "+res.data.contactPersonDetails[0].assignToName,
// //                     type: "alert",
// //                     isLoading: false,
// //                     autoClose: true,
// //                     closeButton: true,
                    
// //                   });
// //                 }
// //                 else if(res.status === 204){
// //                   setDisabled(false);
// //                   toast.update(id, {
// //                     render: "Verified!! Please continue filling further details",
// //                     type: "success",
// //                     isLoading: false,
// //                     autoClose: true,
// //                     closeButton: true,
// //                     theme:'colored'
// //                   });
// //                 }
// //               })
// //               .catch(error => {
// //                 console.log(error);
// //               });
          
// //           // return true;
    
// //   }
// //   else{
// //     toast.update(id, {
// //       render: "Enter Mandatory Fields !",
// //       type: "error",
// //       isLoading: false,
// //       autoClose: true,
// //       closeButton: true,
// //       theme:'colored'
// //     });
// //   }
// // }

// //   const deletedata = id => {
// //     const config = {
// //       headers: {
// //         Authorization: `Bearer ${localStorage.getItem("token")}`,
// //       },
// //     };
// //     try {
// //       axios
// //         .post(`${window.baseUrl}customer/deleteCustomer/${id}`, config)
// //         .then(res => {
// //           setdel(res.data);
// //           toast.update(id, {
// //             render: "Customer Deleted successfully!",
// //             type: "success",
// //             isLoading: false,
// //             autoClose: true,
// //             closeButton: true,
// //             theme: "colored",
// //           });
// //           window.location.reload(false);
// //         });
// //     } catch (err) {
// //       toast.update(id, {
// //         render: "Error while Deleting Customer!",
// //         type: "error",
// //         isLoading: false,
// //         autoClose: true,
// //         closeButton: true,
// //         theme: "colored",
// //       });
// //     }
// //   };

// //   function isValidEmail(email) {
// //     return /\S+@\S+\.\S+/.test(email);
// //   }

// //   let updatedata = async e => {
// //     e.preventDefault();
// //     const id = toast.loading("Please wait...", {});

// //     var salespc = sales_spoc.split(",");
// //     salesspcId = salespc[0];
// //     salesspcName = salespc[1];
// //     console.log(salesspcId + " " + salesspcName);

// //     if (!isValidEmail(document.getElementById("vendor-email").value)) {
// //       toast.update(id, {
// //         render: "Enter valid Email",
// //         type: "error",
// //         isLoading: false,
// //         autoClose: true,
// //         closeButton: true,
// //         theme: "colored",
// //         progress: undefined,
// //       });
// //     } else {
// //       let res = await fetch(`${window.baseUrl}customer/updateCustomer`, {
// //         method: "POST",
// //         headers: {
// //           "content-type": "application/json",
// //           Authorization: `Bearer ${localStorage.getItem("token")}`,
// //         },
// //         body: JSON.stringify({
// //           id: window.CustId,
// //           cusName: document.getElementById("customer-name").value,
// //           cusLoc: document.getElementById("location").value,
// //           tyOfBusiness: document.getElementById("type").value,
// //           modeOfLdGen: document.getElementById("mode").value,
// //           cusReqDate: document.getElementById("Follow-UpDate").value,
// //           cusAdd: document.getElementById("vendor-address").value,

// //           contactPersonDetails: [
// //             {
// //               id: window.ContactId,
// //               conPerName: document.getElementById("Technology").value,
// //               // mobileNum :delspcc[0],
// //               // extension :delspcc[1] ,
// //               reportingTo: document.getElementById("report").value,
// //               mobileNum: document.getElementById("report1").value,
// //               altNum: document.getElementById("vendor-contact").value,
// //               design: document.getElementById("Course Name").value,
// //               email: document.getElementById("vendor-email").value,
// //               dep: document.getElementById("dept").value,
// //               country: document.getElementById("con").value,
// //               assignToId: salesspcId,
// //               assignToName: salesspcName,
// //             },
// //           ],
// //         }),
// //       });
// //       if (res.status === 200) {
// //         toast.update(id, {
// //           render: "Customer Updated Successfully",
// //           type: "success",
// //           isLoading: false,
// //           autoClose: true,
// //           closeButton: true,
// //           theme: "colored",
// //         });
// //         await sleep(3000);

// //         navigate("/CustomerTable");
// //       } else {
// //         toast.update(id, {
// //           render: "Error while updating Customer !",
// //           type: "error",
// //           isLoading: false,
// //           autoClose: true,
// //           closeButton: true,
// //           theme: "colored",
// //         });
// //       }
// //     }
// //   };

// //   let handleSubmit = async () => {
// //     const id = toast.loading("Please wait...", {});
// //     if (sales_spoc.length < 1) {
// //       console.log(
// //         "inside sales condition" +
// //           localStorage.getItem("user_name") +
// //           " : " +
// //           localStorage.getItem("user_id")
// //       );
// //       salesspcName = localStorage.getItem("user_name");
// //       salesspcId = localStorage.getItem("user_id");
// //     } else {
// //       var salespc = sales_spoc.split(",");
// //       salesspcId = salespc[0];
// //       salesspcName = salespc[1];
// //     }

// //     if (document.getElementById("vendor-email").value == "") {
// //       toast.update(id, {
// //         render: "Enter Email",
// //         type: "error",
// //         isLoading: false,
// //         autoClose: true,
// //         closeButton: true,
// //         theme: "colored",
// //         progress: undefined,
// //       });
// //     } else if (con_name == "") {
// //       toast.update(id, {
// //         render: "Enter Contact Name",
// //         type: "error",
// //         isLoading: false,
// //         autoClose: true,
// //         closeButton: true,
// //         theme: "colored",
// //         progress: undefined,
// //       });
// //     } else if (document.getElementById("report1").value == "") {
// //       toast.update(id, {
// //         render: "Enter Mobile Number",
// //         type: "error",
// //         isLoading: false,
// //         autoClose: true,
// //         closeButton: true,
// //         theme: "colored",
// //         progress: undefined,
// //       });
// //     } else {
// //       if (!isValidEmail(document.getElementById("vendor-email").value)) {
// //         toast.update(id, {
// //           render: "Enter valid Email",
// //           type: "error",
// //           isLoading: false,
// //           autoClose: true,
// //           closeButton: true,
// //           theme: "colored",
// //           progress: undefined,
// //         });
// //       } else {
// //         let res = await fetch(`${window.baseUrl}customer/registerCustomer`, {
// //           method: "POST",
// //           headers: {
// //             "content-type": "application/json",
// //             Authorization: `Bearer ${localStorage.getItem("token")}`,
// //           },
// //           body: JSON.stringify({
// //             cusName: document.getElementById("customer-name").value,

// //             cusLoc: document.getElementById("location").value,
// //             tyOfBusiness: document.getElementById("type").value,
// //             modeOfLdGen: document.getElementById("mode").value,
// //             cusReqDate: document.getElementById("Follow-UpDate").value,
// //             cusAdd: document.getElementById("vendor-address").value,

// //             contactPersonDetails: [
// //               {
// //                 conPerName: con_name,
// //                 reportingTo: document.getElementById("report").value,
// //                 altNum: document.getElementById("vendor-contact").value,
// //                 mobileNum: document.getElementById("report1").value,
// //                 design: document.getElementById("Course Name").value,
// //                 email: document.getElementById("vendor-email").value,
// //                 dep: document.getElementById("dept").value,
// //                 country: document.getElementById("con").value,
// //                 assignToId: salesspcId,
// //                 assignToName: salesspcName,
// //               },
// //             ],
// //           }),
// //         });

// //         if (res.status === 200) {
// //           toast.update(id, {
// //             render: "Customer Created Successfully",
// //             type: "success",
// //             isLoading: false,
// //             autoClose: true,
// //             closeButton: true,
// //             theme: "colored",
// //           });
// //           await sleep(3000);
// //           navigate("/CustomerTable");
// //         } else {
// //           toast.update(id, {
// //             render: "Error while creating Customer !",
// //             type: "error",
// //             isLoading: false,
// //             autoClose: true,
// //             closeButton: true,
// //             theme: "colored",
// //           });
// //         }
// //       }
// //     }
// //   };

// //   const columns = [
// //     { dataField: "id", text: "Id" },
// //     { dataField: "cusName", text: "Customer Name" },
// //     { dataField: "contactPersonDetails[0].conPerName", text: "Contact Name" },
// //     { dataField: "contactPersonDetails[0].assignToId", text: "Assign Id" },
// //     { dataField: "contactPersonDetails[0].assignToName", text: "Assign Name" },
// //     {
// //       dataField: "remove",
// //       text: "EDIT",
// //       formatter: (cellContent, row) => {
// //         return (
// //           <button
// //             onClick={e => {
// //               add(row);
// //             }}
// //           >
// //             <EditIcon />
// //           </button>
// //         );
// //       },
// //     },
// //     {
// //       dataField: "remove",
// //       text: "DELETE",
// //       formatter: (cellContent, row) => {
// //         return (
// //           <button
// //             onClick={e => {
// //               deletedata(row.id);
// //             }}
// //           >
// //             <DeleteOutlineIcon />
// //           </button>
// //         );
// //       },
// //     },
// //   ];
// //   const pagination = paginationFactory({
// //     sizePerPage: 8,
// //     lastPageText: ">>",
// //     firstPageText: "<<",
// //     nextPageText: ">",
// //     prePageText: "<",
// //     showTotal: true,
// //     alwaysShowAllBtns: true,
// //     onPageChange: function (page, sizePerPage) {
// //       console.log("page", page);
// //       console.log("sizePerPage", sizePerPage);
// //     },
// //     onSizePerPageChange: function (page, sizePerPage) {
// //       console.log("page", page);
// //       console.log("sizePerPage", sizePerPage);
// //     },
// //   });

// //   return (
// //     <div>
// //       <SageNMenu />
// //       <div>
// //         {ispop ? (
// //           <div>
// //             {isOpen && (
// //               <Popup
// //                 handleclose={togglePopup}
// //                 content={
// //                   <div>
// //                     {/* <button>Add User</button> */}

// //                     <BootstrapTable
// //                       keyField="id"
// //                       data={pub}
// //                       columns={columns}
// //                       pagination={pagination}
// //                     />
// //                   </div>
// //                 }
// //               />
// //             )}
// //           </div>
// //         ) : (
// //           <div></div>
// //         )}
// //       </div>
// //       <div className="container-fluid mt-3">
// //         <div className="row col-gap p-1">
// //           <div className="col mt-1 p-2 shadow-sm border bg-body rounded-3">
// //             <div className="row">
// //               <h4>Customer</h4>
// //             </div>
// //             <div className="row mt-4">
              
// //               <div className="col-md-4">
// //                 {/* <div className="row"> */}
// //                 <div className="input-group ">
// //                   <span className="col col-md-5 col-sm-1 input-group-text">
// //                     Customer Name<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span> 
// //                   </span>
// //                   <input
// //                     className="col form-control"

// //                     type="text"
// //                     id="customer-name"
                  
// //                     required = {true}
// //                     onChange={e => setcus_name(e.target.value)}
// //                   ></input>
// //                 </div>
// //                 </div>
// //                 <div className="col-md-4">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Contact Name<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span>
// //                     </span>
// //                     <input
// //                       className="col-md-4 form-control"
// //                       type="text"
// //                       id="Technology"
                      
// //                       required = {true}
// //                       onChange={e => setcon_name(e.target.value)}
// //                     ></input>
// //                   </div>
// //                 </div>
// //                 <div className="col-md-4">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Mobile No<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span>
// //                     </span>
// //                     <input
// //                       className="col-md-4 form-control"
// //                       type="contact"
// //                       id="report1"
// //                       minLength={"10"}
// //                       maxLength={"10"}
// //                       required = {true}
// //                       onChange={e => setmobile_num(e.target.value)}
// //                     ></input>
// //                   </div>
// //                 </div>
// //               </div>
              

              
// //                 <div className="row mt-2">
// //                   <div className="col-md-12">
// //                   {update === 1 ? null : ( <button
// //                     type="button"
// //                     class="btn btn-primary"
// //                     onClick={dataCheck}
// //                   >
// //                     Verify
// //                   </button> )}
// //                   </div>
// //                 </div>
              
// //               {/* <div className="col-md-4">
// //                 <button
// //                 style={{width : 34+"%"}}
// //                   type="button"
// //                   class="btn btn-primary"
// //                   onClick={e => navigate("/CustomerTable")}
// //                 >
// //                   Customer List
// //                 </button>
// //               </div> */}
// //             {/* </div> */}

// //             <div className="row mt-5">
// //               <div className="col col-md-4">
// //                 <div className="row">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Business Type
// //                     </span>
// //                     <select
// //                       className="col-md-5 form-select"
// //                       id="type"
// //                       onChange={e => setBusiness_type(e.target.value)}
// //                     >
// //                       <option value=""></option>
// //                       <option value="B2B">B2B</option>
// //                       <option value="B2C">B2C</option>
// //                       <option value="Public">Public</option>
// //                     </select>
// //                   </div>
// //                 </div>
// //                 <div className="row mt-2">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Mode Of Lead
// //                     </span>
// //                     <select
// //                       className="col-md-5 form-select"
// //                       id="mode"
// //                       value={mode_of_lead}
// //                       onChange={e => setMode_of_lead(e.target.value)}
// //                     >
// //                       <option value=""></option>
// //                       {MOLG.map(leads => (
// //                         <option value={leads.value}> {leads.value}</option>
// //                       ))}
// //                       ;
// //                     </select>
// //                   </div>
// //                 </div>
// //                 <div className="row mt-2">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Location
// //                     </span>
// //                     <input
// //                       className="col-md-5 form-control"
// //                       type="text"
// //                       id="location"
// //                       onChange={e => setcus_loc(e.target.value)}
// //                     ></input>
// //                   </div>
// //                 </div>{" "}
// //                 <div className="row mt-2">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Country
// //                     </span>
// //                     <input
// //                       className="col-md-5 form-control"
// //                       type="text"
// //                       id="con"
// //                       onChange={e => setcountry(e.target.value)}
// //                     ></input>
// //                   </div>
// //                 </div>
// //                 {/* <div className="row mt-2">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Follow Update
// //                     </span>
// //                     <Stack
// //                       className="form-control"
// //                       direction="row"
// //                       spacing={1}
// //                       alignItems="center"
// //                     >
// //                       <Typography>No</Typography>
// //                       <Switch
// //                         defaultChecked
// //                         inputProps={{ "aria-label": "ant design" }}
// //                         onChange={toggleSwitch}
// //                         value={isEnabled}
// //                       />
// //                       <Typography>Yes</Typography>

// //                       <input
// //                         disabled={!isEnabled}
// //                         className="form-control"
// //                         type="date"
// //                         id="Follow-UpDate"
// //                         onChange={e => setFollow_date(e.target.value)}
// //                       ></input>
// //                     </Stack>
// //                   </div>
// //                 </div> */}
// //               </div>
// //               <div className="col col-md-4">
// //                 {/* <div className="row">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Contact Name
// //                     </span>
// //                     <input
// //                       className="col-md-4 form-control"
// //                       type="text"
// //                       id="Technology"
// //                       required
// //                       onChange={e => setcon_name(e.target.value)}
// //                     ></input>
// //                   </div>
// //                 </div> */}
// //                 <div className="row">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Designation
// //                     </span>
// //                     <input
// //                       className="col-md-4 form-control"
// //                       type="text"
// //                       id="Course Name"
// //                       onChange={e => setDesignation(e.target.value)}
// //                     ></input>
// //                   </div>
// //                 </div>
// //                 <div className="row mt-2">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Department
// //                     </span>
// //                     <input
// //                       className="col-md-4 form-control"
// //                       type="text"
// //                       id="dept"
// //                       onChange={e => setdep(e.target.value)}
// //                     ></input>
// //                   </div>
// //                 </div>
// //                 <div className="row mt-2">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Address
// //                     </span>
// //                     <textarea
// //                       className="col-md-4 form-control"
// //                       rows={3}
// //                       id="vendor-address"
// //                       cols="25"
// //                       onChange={e => setAddress(e.target.value)}
// //                     ></textarea>
// //                   </div>
// //                 </div>
// //               </div>
// //               <div className="col col-md-4">
// //                 <div className="row">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Reporting To
// //                     </span>
// //                     <input
// //                       className="col-md-4 form-control"
// //                       type="text"
// //                       id="report"
// //                       onChange={e => setrep(e.target.value)}
// //                     ></input>
// //                   </div>
// //                 </div>
// //                 {/* <div className="row mt-2">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Mobile No
// //                     </span>
// //                     <input
// //                       className="col-md-4 form-control"
// //                       type="contact"
// //                       id="report1"
// //                       minLength={"10"}
// //                       maxLength={"10"}
// //                       required
// //                       onChange={e => setmobile_num(e.target.value)}
// //                     ></input>
// //                   </div>
// //                 </div> */}
// //                 <div className="row mt-2">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       E-Mail
// //                     </span>
// //                     <input
// //                       className="col-md-4 form-control"
// //                       type="text"
// //                       id="vendor-email"
// //                       required
// //                       onChange={e => setEmail(e.target.value)}
// //                     ></input>
// //                   </div>
// //                 </div>
// //                 <div className="row mt-2">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Phone No
// //                     </span>
// //                     <input
// //                       className="col-md-5 form-control"
// //                       type="contact"
// //                       id="vendor-contact"
// //                       placeholder="XXXXX XXXXX"
// //                       minLength="10"
// //                       maxLength={"10"}
// //                       onChange={e => setanum(e.target.value)}
// //                     ></input>
// //                   </div>
// //                 </div>
                
// //               </div>
// //             </div>
// //             <div className="row mt-2">
// //               <div className="col-md-5">
// //                   <div className="input-group">
// //                     <span className="col col-md-5 col-sm-1 input-group-text">
// //                       Follow-Up Date
// //                     </span>
// //                     <Stack
// //                       className="form-control"
// //                       direction="row"
// //                       spacing={1}
// //                       alignItems="center"
// //                     >
// //                       <Typography>No</Typography>
// //                       <Switch
// //                         defaultChecked
// //                         inputProps={{ "aria-label": "ant design" }}
// //                         onChange={toggleSwitch}
// //                         value={isEnabled}
// //                       />
// //                       <Typography>Yes</Typography>

// //                       <input
// //                         disabled={!isEnabled}
// //                         className="form-control"
// //                         type="date"
// //                         id="Follow-UpDate"
// //                         onChange={e => setFollow_date(e.target.value)}
// //                       ></input>
// //                     </Stack>
// //                   </div>
// //                 </div>
// //                 </div>
// //                 {(localStorage.getItem("user_authority").includes(3) ||
// //                 localStorage.getItem("user_authority").includes(5)) &&
// //               localStorage.getItem("user_id") === customerAssignedId ? (
// //                 <div>
// //                   {update === 1 ? (
// //                     <Button
// //                       className="cusupdate11"
// //                       type="submit"
// //                       onClick={e => {
// //                         updatedata(e);
// //                       }}
// //                     >
// //                       Update
// //                     </Button>
// //                   ) : null}
// //                 </div>
// //               ) : (
// //                 <div>
// //                   {" "}
// //                   {update === 0 ? (
// //                     <Button
// //                       className="cussubmit"
// //                       disabled={disabled}
// //                       onClick={e => {
// //                         handleSubmit();
// //                       }}
// //                     >
// //                       Submit
// //                     </Button>
// //                   ) : null}
// //                 </div>
// //               )}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }
// import React from "react";
// import { useState } from "react";
// import axios from "axios";
// import { useEffect } from "react";
// import { Button, Container } from "react-bootstrap";
// import Form from "react-bootstrap/Form";
// import Typography from "@mui/material/Typography";
// import Switch from "@mui/material/Switch";
// import Stack from "@mui/material/Stack";
// import SearchIcon from "@mui/icons-material/Search";
// import EmailIcon from "@mui/icons-material/Email";
// import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
// import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
// import Popup from "../Popup/popup";
// import DeleteIcon from "@mui/icons-material/Delete";
// import EditIcon from "@mui/icons-material/Edit";
// import { useNavigate } from "react-router-dom";
// import SageNMenu from "../../sageNMenu/sageMenu";
// import { toast, ToastContainer } from "react-toastify";
// import BootstrapTable from "react-bootstrap-table-next";
// import paginationFactory from "react-bootstrap-table2-paginator";
// import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

// export default function Forms() {
//   const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

//   const navigate = useNavigate();
//   const [cus_name, setcus_name] = useState("");
//   const [con_name, setcon_name] = useState("");
//   const [mobile_num, setmobile_num] = useState("");
//   const [cus_loc, setcus_loc] = useState("");
//   const [follow_date, setFollow_date] = useState("");
//   const [follow_up,setFollow_up] = useState("");
//   const [business_type, setBusiness_type] = useState("");
//   const [address, setAddress] = useState("");
//   const [email, setEmail] = useState("");
//   const [mode_of_lead, setMode_of_lead] = useState("");
//   const [designation, setDesignation] = useState("");
//   const [dep, setdep] = useState("");
//   const [country, setcountry] = useState("");
//   const [data, setData] = useState([]);
//   const [update, setupdate] = useState(0);
//   const [disabled, setDisabled] = useState(true);
//   const [exten, setexten] = useState("");
//   const [rep, setrep] = useState("");
//   const [anum, setanum] = useState("");
//   const [MOLG, setMOLG] = useState([]);
//   const [isEnabled, setIsEnabled] = useState(true);
//   const [isOpen, setIsOpen] = useState(true);
//   const [ispop, setIspop] = useState(false);
//   const [pub, setpub] = useState([]);
//   const [del, setdel] = useState([]);
//   const [molgdbval, setMolgdbval] = useState([]);
//   const [reassign, setReassign] = useState("");
//   const [asss, setAss] = useState([]);
//   const [sales_spoc, setSales_spoc] = useState("");
//   const [ext, setext] = useState("");
//   const [extend, setextend] = useState("");
//   const [del_spoc, setDel_spoc] = useState("");
//   const [customerAssignedId, setCustomerAssignedId] = useState("");
 

//   let salesspcId = useState("");
//   let salesspcName = useState("");
 

//   useEffect(() => {
//     axios
//       .get(`${window.baseUrl}utility/get/leadgen`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       })
//       .then(res => {
//         setMOLG(res.data);
//       })
//       .catch(error => {
//         console.log(error);
//       });
//   }, []);

//   useEffect(() => {
//     if (window.CustId != 0) {
//       axios
//         .get(
//           `${window.baseUrl}customer/getCustomerContacts/${window.CustId}/${window.ContactId}`,
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("token")}`,
//             },
//           }
//         )
//         .then(res => {
//           document.getElementById("type").value = res.data.btype;
//           // document.getElementById('mode').value=res.data.modeOfLdGen;
//           setMode_of_lead(res.data.leadGenMode);
//           console.log("MOLG_Field :" + res.data.leadGenMode);
//           document.getElementById("customer-name").value =
//             res.data.customerName;
//           document.getElementById("location").value = res.data.customerLocation;
//           document.getElementById("vendor-address").value =
//             res.data.customerAddress;
//           document.getElementById("Technology").value =
//             res.data.contactPersonName;
//           document.getElementById("con").value = res.data.contactPersonCountry;
//           document.getElementById("report").value = res.data.reportingTo;

//           document.getElementById("Course Name").value = res.data.designation;
//           document.getElementById("dept").value = res.data.dept;
//           document.getElementById("vendor-email").value = res.data.email;
//           document.getElementById("report1").value =
//             res.data.contactMobileNumber;
//           document.getElementById("vendor-contact").value = res.data.altNum;
//            document.getElementById("Follow-UpDate").value = res.data.followUpDate;
//            document.getElementById("Follow-Up").value = res.data.followUp;
//           setSales_spoc(res.data.assignedId + "," + res.data.assignedName);
//           setCustomerAssignedId(res.data.assignedId);

//           setupdate(1);
//         });
//     }
//     axios
//       .get(`${window.baseUrl}customer/getCustomers`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       })
//       .then(res => {
//         setData(res.data);
//       })
//       .catch(error => {
//         console.log(error);
//       });
//   }, []);

//   const togglePopup = () => {
//     setDisabled(false);
//     setTimeout(() => setIsOpen(!isOpen), 10);
//   };
//   let toggleSwitch = () => {
//     setIsEnabled(!isEnabled);
//   };

//   function add(data) {
//     setupdate(1);
//     window.Id = data.id;
//     console.log(window.Id);
//     document.getElementById("type").value = data.tyOfBusiness;
//     setMode_of_lead(data.modeOfLdGen);
//     document.getElementById("customer-name").value = data.cusName;
//     document.getElementById("location").value = data.cusLoc;
//     document.getElementById("vendor-address").value = data.cusAdd;
//     document.getElementById("Technology").value = data.contactPersonDetails[0].conPerName;
//     document.getElementById("con").value = data.contactPersonDetails[0].country;
//     document.getElementById("report").value =data.contactPersonDetails[0].reportingTo;
//     document.getElementById("vendor-contact").value = data.contactPersonDetails[0].altNum;
//     document.getElementById("Course Name").value = data.contactPersonDetails[0].design;
//     document.getElementById("dept").value = data.contactPersonDetails[0].dep;
//     document.getElementById("vendor-email").value =  data.contactPersonDetails[0].email;
//     document.getElementById("report1").value = data.contactPersonDetails[0].mobileNum;
//     document.getElementById("Follow-UpDate").value = data.contactPersonDetails[0].followUpDate;
//     document.getElementById("Follow-Up").value = data.contactPersonDetails[0].followUp;
//     setTimeout(() => setIsOpen(!isOpen), 10);
//     setDisabled(true);
//   }
  
//   function dataCheck() {
//     const id = toast.loading("Please wait...", {});
//     if (cus_name !== "" && con_name !== '' && mobile_num !== '') { 
//             axios
//               .get(
//                 `${
//                   window.baseUrl
//                 }customer/get/verify?mobileNumber=${mobile_num}`,
//                 {
//                   headers: {
//                     Authorization: `Bearer ${localStorage.getItem("token")}`,
//                   },
//                 }
//               )
//               .then(res => {
//                 if(res.status === 200) {
//                   toast.update(id, {
//                     render: con_name+","+mobile_num+" is already assigned with "+res.data.contactPersonDetails[0].assignToName,
//                     type: "alert",
//                     isLoading: false,
//                     autoClose: true,
//                     closeButton: true,
                    
//                   });
//                 }
//                 else if(res.status === 204){
//                   setDisabled(false);
//                   toast.update(id, {
//                     render: "Verified!! Please continue filling further details",
//                     type: "success",
//                     isLoading: false,
//                     autoClose: true,
//                     closeButton: true,
//                     theme:'colored'
//                   });
//                 }
//               })
//               .catch(error => {
//                 console.log(error);
//               });
          
    
//   }
//   else{
//     toast.update(id, {
//       render: "Enter Mandatory Fields !",
//       type: "error",
//       isLoading: false,
//       autoClose: true,
//       closeButton: true,
//       theme:'colored'
//     });
//   }
// }
//   const deletedata = id => {
//     const config = {
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem("token")}`,
//       },
//     };
//     try {
//       axios
//         .post(`${window.baseUrl}customer/deleteCustomer/${id}`, config)
//         .then(res => {
//           setdel(res.data);
//           toast.update(id, {
//             render: "Customer Deleted successfully!",
//             type: "success",
//             isLoading: false,
//             autoClose: true,
//             closeButton: true,
//             theme: "colored",
//           });
//           window.location.reload(false);
//         });
//     } catch (err) {
//       toast.update(id, {
//         render: "Error while Deleting Customer!",
//         type: "error",
//         isLoading: false,
//         autoClose: true,
//         closeButton: true,
//         theme: "colored",
//       });
//     }
//   };

//   function isValidEmail(email) {
//     return /\S+@\S+\.\S+/.test(email);
//   }

//   let updatedata = async e => {
//     e.preventDefault();
//     const id = toast.loading("Please wait...", {});

//     var salespc = sales_spoc.split(",");
//     salesspcId = salespc[0];
//     salesspcName = salespc[1];
//     console.log(salesspcId + " " + salesspcName);

//     if (!isValidEmail(document.getElementById("vendor-email").value)) {
//       toast.update(id, {
//         render: "Enter valid Email",
//         type: "error",
//         isLoading: false,
//         autoClose: true,
//         closeButton: true,
//         theme: "colored",
//         progress: undefined,
//       });
//     } else {
//       let res = await fetch(`${window.baseUrl}customer/updateCustomer`, {
//         method: "POST",
//         headers: {
//           "content-type": "application/json",
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//         body: JSON.stringify({
//           id: window.CustId,
//           cusName: document.getElementById("customer-name").value,
//           cusLoc: document.getElementById("location").value,
//           tyOfBusiness: document.getElementById("type").value,
//           modeOfLdGen: document.getElementById("mode").value,
//           cusAdd: document.getElementById("vendor-address").value,

//           contactPersonDetails: [
//             {
//               id: window.ContactId,
//               conPerName: document.getElementById("Technology").value,
//               reportingTo: document.getElementById("report").value,
//               mobileNum: document.getElementById("report1").value,
//               altNum: document.getElementById("vendor-contact").value,
//               design: document.getElementById("Course Name").value,
//               email: document.getElementById("vendor-email").value,
//               dep: document.getElementById("dept").value,
//               country: document.getElementById("con").value,
//               followUpDate : document.getElementById("Follow-UpDate").value,
//               followUp : document.getElementById("Follow-Up").value,
//               assignToId: salesspcId,
//               assignToName: salesspcName,
//             },
//           ],
//         }),
//       });
//       if (res.status === 200) {
//         toast.update(id, {
//           render: "Customer Updated Successfully",
//           type: "success",
//           isLoading: false,
//           autoClose: true,
//           closeButton: true,
//           theme: "colored",
//         });
//         await sleep(3000);

//         navigate("/CustomerTable");
//       } else {
//         toast.update(id, {
//           render: "Error while updating Customer !",
//           type: "error",
//           isLoading: false,
//           autoClose: true,
//           closeButton: true,
//           theme: "colored",
//         });
//       }
//     }
//   };

//   let handleSubmit = async () => {
//     const id = toast.loading("Please wait...", {});
//     if (sales_spoc.length < 1) {
//       console.log(
//         "inside sales condition" +
//           localStorage.getItem("user_name") +
//           " : " +
//           localStorage.getItem("user_id")
//       );
//       salesspcName = localStorage.getItem("user_name");
//       salesspcId = localStorage.getItem("user_id");
//     } else {
//       var salespc = sales_spoc.split(",");
//       salesspcId = salespc[0];
//       salesspcName = salespc[1];
//     }

//     if (document.getElementById("vendor-email").value == "") {
//       toast.update(id, {
//         render: "Enter Email",
//         type: "error",
//         isLoading: false,
//         autoClose: true,
//         closeButton: true,
//         theme: "colored",
//         progress: undefined,
//       });
//     } else if (con_name == "") {
//       toast.update(id, {
//         render: "Enter Contact Name",
//         type: "error",
//         isLoading: false,
//         autoClose: true,
//         closeButton: true,
//         theme: "colored",
//         progress: undefined,
//       });
//     } else if (document.getElementById("report1").value == "") {
//       toast.update(id, {
//         render: "Enter Mobile Number",
//         type: "error",
//         isLoading: false,
//         autoClose: true,
//         closeButton: true,
//         theme: "colored",
//         progress: undefined,
//       });
//     } else {
//       if (!isValidEmail(document.getElementById("vendor-email").value)) {
//         toast.update(id, {
//           render: "Enter valid Email",
//           type: "error",
//           isLoading: false,
//           autoClose: true,
//           closeButton: true,
//           theme: "colored",
//           progress: undefined,
//         });
//       } else {
//         let res = await fetch(`${window.baseUrl}customer/registerCustomer`, {
//           method: "POST",
//           headers: {
//             "content-type": "application/json",
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//           },
//           body: JSON.stringify({
//             cusName: document.getElementById("customer-name").value,

//             cusLoc: document.getElementById("location").value,
//             tyOfBusiness: document.getElementById("type").value,
//             modeOfLdGen: document.getElementById("mode").value,
//             cusAdd: document.getElementById("vendor-address").value,

//             contactPersonDetails: [
//               {
//                 conPerName: con_name,
//                 reportingTo: document.getElementById("report").value,
//                 altNum: document.getElementById("vendor-contact").value,
//                 mobileNum: document.getElementById("report1").value,
//                 design: document.getElementById("Course Name").value,
//                 email: document.getElementById("vendor-email").value,
//                 dep: document.getElementById("dept").value,
//                 country: document.getElementById("con").value,
//                 followUpDate : document.getElementById("Follow-UpDate").value,
//                 followUp : document.getElementById("Follow-Up").value,
//                 assignToId: salesspcId,
//                 assignToName: salesspcName,
//               },
//             ],
//           }),
//         });

//         if (res.status === 200) {
//           toast.update(id, {
//             render: "Customer Created Successfully",
//             type: "success",
//             isLoading: false,
//             autoClose: true,
//             closeButton: true,
//             theme: "colored",
//           });
//           await sleep(3000);
//           navigate("/CustomerTable");
//         } else {
//           toast.update(id, {
//             render: "Error while creating Customer !",
//             type: "error",
//             isLoading: false,
//             autoClose: true,
//             closeButton: true,
//             theme: "colored",
//           });
//         }
//       }
//     }
//   };

//   const columns = [
//     { dataField: "id", text: "Id" },
//     { dataField: "cusName", text: "Customer Name" },
//     { dataField: "contactPersonDetails[0].conPerName", text: "Contact Name" },
//     { dataField: "contactPersonDetails[0].assignToId", text: "Assign Id" },
//     { dataField: "contactPersonDetails[0].assignToName", text: "Assign Name" },
//     {
//       dataField: "remove",
//       text: "EDIT",
//       formatter: (cellContent, row) => {
//         return (
//           <button
//             onClick={e => {
//               add(row);
//             }}
//           >
//             <EditIcon />
//           </button>
//         );
//       },
//     },
//     {
//       dataField: "remove",
//       text: "DELETE",
//       formatter: (cellContent, row) => {
//         return (
//           <button
//             onClick={e => {
//               deletedata(row.id);
//             }}
//           >
//             <DeleteOutlineIcon />
//           </button>
//         );
//       },
//     },
//   ];
//   const pagination = paginationFactory({
//     sizePerPage: 8,
//     lastPageText: ">>",
//     firstPageText: "<<",
//     nextPageText: ">",
//     prePageText: "<",
//     showTotal: true,
//     alwaysShowAllBtns: true,
//     onPageChange: function (page, sizePerPage) {
//       console.log("page", page);
//       console.log("sizePerPage", sizePerPage);
//     },
//     onSizePerPageChange: function (page, sizePerPage) {
//       console.log("page", page);
//       console.log("sizePerPage", sizePerPage);
//     },
//   });

//   return (
//     <div>
//       <SageNMenu />
//       <div>
//         {ispop ? (
//           <div>
//             {isOpen && (
//               <Popup
//                 handleclose={togglePopup}
//                 content={
//                   <div>
//                     <BootstrapTable
//                       keyField="id"
//                       data={pub}
//                       columns={columns}
//                       pagination={pagination}
//                     />
//                   </div>
//                 }
//               />
//             )}
//           </div>
//         ) : (
//           <div></div>
//         )}
//       </div>
//       <div className="container-fluid mt-3">
//         <div className="row col-gap p-1">
//           <div className="col mt-1 p-2 shadow-sm border bg-body rounded-3">
//             <div className="row">
//               <h4>Customer</h4>
//             </div>
//             <div className="row mt-4">
              
//               <div className="col-md-4">
//                 <div className="input-group ">
//                   <span className="col col-md-5 col-sm-1 input-group-text">
//                     Customer Name<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span> 
//                   </span>
//                   <input
//                     className="col form-control"

//                     type="text"
//                     id="customer-name"
                  
//                     required = {true}
//                     onChange={e => setcus_name(e.target.value)}
//                   ></input>
//                 </div>
//                 </div>
//                 <div className="col-md-4">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       Contact Name<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span>
//                     </span>
//                     <input
//                       className="col-md-4 form-control"
//                       type="text"
//                       id="Technology"
                      
//                       required = {true}
//                       onChange={e => setcon_name(e.target.value)}
//                     ></input>
//                   </div>
//                 </div>
//                 <div className="col-md-4">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       Mobile No<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span>
//                     </span>
//                     <input
//                       className="col-md-4 form-control"
//                       type="contact"
//                       id="report1"
//                       minLength={"10"}
//                       maxLength={"10"}
//                       required = {true}
//                       onChange={e => setmobile_num(e.target.value)}
//                     ></input>
//                   </div>
//                 </div>
//               </div>
              

              
//                 <div className="row mt-2">
//                   <div className="col-md-12">
//                   {update === 1 ? null : ( <button
//                     type="button"
//                     class="btn btn-primary"
//                     onClick={dataCheck}
//                   >
//                     Verify
//                   </button> )}
//                   </div>
//                 </div>
//           <div className="row mt-5">
//               <div className="col col-md-4">
//                 <div className="row">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       Business Type
//                     </span>
//                     <select
//                       className="col-md-5 form-select"
//                       id="type"
//                       onChange={e => setBusiness_type(e.target.value)}
//                     >
//                       <option value=""></option>
//                       <option value="B2B">B2B</option>
//                       <option value="B2C">B2C</option>
//                       <option value="Public">Public</option>
//                     </select>
//                   </div>
//                 </div>
//                 <div className="row mt-2">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       Mode Of Lead
//                     </span>
//                     <select
//                       className="col-md-5 form-select"
//                       id="mode"
//                       value={mode_of_lead}
//                       onChange={e => setMode_of_lead(e.target.value)}
//                     >
//                       <option value=""></option>
//                       {MOLG.map(leads => (
//                         <option value={leads.value}> {leads.value}</option>
//                       ))}
//                       ;
//                     </select>
//                   </div>
//                 </div>
//                 <div className="row mt-2">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       Location
//                     </span>
//                     <input
//                       className="col-md-5 form-control"
//                       type="text"
//                       id="location"
//                       onChange={e => setcus_loc(e.target.value)}
//                     ></input>
//                   </div>
//                 </div>{" "}
//                 <div className="row mt-2">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       Country
//                     </span>
//                     <input
//                       className="col-md-5 form-control"
//                       type="text"
//                       id="con"
//                       onChange={e => setcountry(e.target.value)}
//                     ></input>
//                   </div>
//                 </div>
//               </div>
//               <div className="col col-md-4">
//                 <div className="row">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       Designation
//                     </span>
//                     <input
//                       className="col-md-4 form-control"
//                       type="text"
//                       id="Course Name"
//                       onChange={e => setDesignation(e.target.value)}
//                     ></input>
//                   </div>
//                 </div>
//                 <div className="row mt-2">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       Department
//                     </span>
//                     <input
//                       className="col-md-4 form-control"
//                       type="text"
//                       id="dept"
//                       onChange={e => setdep(e.target.value)}
//                     ></input>
//                   </div>
//                 </div>
//                 <div className="row mt-2">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       Address
//                     </span>
//                     <textarea
//                       className="col-md-4 form-control"
//                       rows={3}
//                       id="vendor-address"
//                       cols="25"
//                       onChange={e => setAddress(e.target.value)}
//                     ></textarea>
//                   </div>
//                 </div>
//               </div>
//               <div className="col col-md-4">
//                 <div className="row">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       Reporting To
//                     </span>
//                     <input
//                       className="col-md-4 form-control"
//                       type="text"
//                       id="report"
//                       onChange={e => setrep(e.target.value)}
//                     ></input>
//                   </div>
//                 </div>
//                 <div className="row mt-2">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       E-Mail
//                     </span>
//                     <input
//                       className="col-md-4 form-control"
//                       type="text"
//                       id="vendor-email"
//                       required
//                       onChange={e => setEmail(e.target.value)}
//                     ></input>
//                   </div>
//                 </div>
//                 <div className="row mt-2">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       Phone No
//                     </span>
//                     <input
//                       className="col-md-5 form-control"
//                       type="contact"
//                       id="vendor-contact"
//                       placeholder="XXXXX XXXXX"
//                       minLength="10"
//                       maxLength={"10"}
//                       onChange={e => setanum(e.target.value)}
//                     ></input>
//                   </div>
//                 </div>
                
//               </div>
//             </div>
//             <div className="row mt-2">
//               <div className="col-md-5">
//                   <div className="input-group">
//                     <span className="col col-md-5 col-sm-1 input-group-text">
//                       Follow Update
//                     </span>
//                     <Stack
//                       className="form-control"
//                       direction="row"
//                       spacing={1}
//                       alignItems="center"
//                     >
//                       <Typography>No</Typography>
//                       <Switch
//                         defaultChecked
//                         inputProps={{ "aria-label": "ant design" }}
//                         onChange={toggleSwitch}
//                         value={isEnabled}
//                         id = "Follow-Up"
//                         />
//                     <Typography>Yes</Typography>
//                       <input
//                         disabled={!isEnabled}
//                         className="form-control"
//                         type="date"
//                         id="Follow-UpDate"
//                         onChange={e => setFollow_date(e.target.value)}
//                       ></input>  
//                   </Stack>
//                   </div>
//                 </div>
//                 </div>
//                 {(localStorage.getItem("user_authority").includes(3) ||
//                 localStorage.getItem("user_authority").includes(5)) &&
//               localStorage.getItem("user_id") === customerAssignedId ? (
//                 <div>
//                   {update === 1 ? (
//                     <Button
//                       className="cusupdate11"
//                       type="submit"
//                       onClick={e => {
//                         updatedata(e);
//                       }}
//                     >
//                       Update
//                     </Button>
//                   ) : null}
//                 </div>
//               ) : (
//                 <div>
//                   {" "}
//                   {update === 0 ? (
//                     <Button
//                       className="cussubmit"
//                       disabled={disabled}
//                       onClick={e => {
//                         handleSubmit();
//                       }}
//                     >
//                       Submit
//                     </Button>
//                   ) : null}
//                 </div>
//               )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React from "react";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { Button, Container } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import Typography from "@mui/material/Typography";
import Switch from "@mui/material/Switch";
import Stack from "@mui/material/Stack";
import SearchIcon from "@mui/icons-material/Search";
import EmailIcon from "@mui/icons-material/Email";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import Popup from "../Popup/popup";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from "react-router-dom";
import SageNMenu from "../../sageNMenu/sageMenu";
import { toast, ToastContainer } from "react-toastify";
import BootstrapTable from "react-bootstrap-table-next";
import paginationFactory from "react-bootstrap-table2-paginator";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

export default function Forms() {
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  const navigate = useNavigate();
  const [cus_name, setcus_name] = useState("");
  const [con_name, setcon_name] = useState("");
  const [mobile_num, setmobile_num] = useState("");
  const [cus_loc, setcus_loc] = useState("");
  const [follow_date, setFollow_date] = useState("");
  const [follow_up,setFollow_up] = useState("");
  const [business_type, setBusiness_type] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [mode_of_lead, setMode_of_lead] = useState("");
  const [designation, setDesignation] = useState("");
  const [dep, setdep] = useState("");
  const [country, setcountry] = useState("");
  const [data, setData] = useState([]);
  const [update, setupdate] = useState(0);
  const [disabled, setDisabled] = useState(true);
  const [exten, setexten] = useState("");
  const [rep, setrep] = useState("");
  const [anum, setanum] = useState("");
  const [MOLG, setMOLG] = useState([]);
  const [isEnabled, setIsEnabled] = useState(true);
  const [isOpen, setIsOpen] = useState(true);
  const [ispop, setIspop] = useState(false);
  const [pub, setpub] = useState([]);
  const [del, setdel] = useState([]);
  const [molgdbval, setMolgdbval] = useState([]);
  const [reassign, setReassign] = useState("");
  const [asss, setAss] = useState([]);
  const [sales_spoc, setSales_spoc] = useState("");
  const [ext, setext] = useState("");
  const [extend, setextend] = useState("");
  const [del_spoc, setDel_spoc] = useState("");
  const [customerAssignedId, setCustomerAssignedId] = useState("");
 

  let salesspcId = useState("");
  let salesspcName = useState("");
 

  useEffect(() => {
    axios
      .get(`${window.baseUrl}utility/get/leadgen`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(res => {
        setMOLG(res.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    if (window.CustId != 0) {
      axios
        .get(
          `${window.baseUrl}customer/getCustomerContacts/${window.CustId}/${window.ContactId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        )
        .then(res => {
          document.getElementById("type").value = res.data.btype;
          // document.getElementById('mode').value=res.data.modeOfLdGen;
          setMode_of_lead(res.data.leadGenMode);
          console.log("MOLG_Field :" + res.data.leadGenMode);
          document.getElementById("customer-name").value =
            res.data.customerName;
          document.getElementById("location").value = res.data.customerLocation;
          document.getElementById("vendor-address").value =
            res.data.customerAddress;
          document.getElementById("Technology").value =
            res.data.contactPersonName;
          document.getElementById("con").value = res.data.contactPersonCountry;
          document.getElementById("report").value = res.data.reportingTo;

          document.getElementById("Course Name").value = res.data.designation;
          document.getElementById("dept").value = res.data.dept;
          document.getElementById("vendor-email").value = res.data.email;
          document.getElementById("report1").value =
            res.data.contactMobileNumber;
          document.getElementById("vendor-contact").value = res.data.altNum;
           document.getElementById("Follow-UpDate").value = res.data.followUpDate;
           document.getElementById("Follow-Up").value = res.data.followUp;
          setSales_spoc(res.data.assignedId + "," + res.data.assignedName);
          setCustomerAssignedId(res.data.assignedId);

          setupdate(1);
        });
    }
    axios
      .get(`${window.baseUrl}customer/getCustomers`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then(res => {
        setData(res.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);

  const togglePopup = () => {
    setDisabled(false);
    setTimeout(() => setIsOpen(!isOpen), 10);
  };
  let toggleSwitch = () => {
    setIsEnabled(!isEnabled);
  };

  function add(data) {
    setupdate(1);
    window.Id = data.id;
    console.log(window.Id);
    document.getElementById("type").value = data.tyOfBusiness;
    setMode_of_lead(data.modeOfLdGen);
    document.getElementById("customer-name").value = data.cusName;
    document.getElementById("location").value = data.cusLoc;
    document.getElementById("vendor-address").value = data.cusAdd;
    document.getElementById("Technology").value = data.contactPersonDetails[0].conPerName;
    document.getElementById("con").value = data.contactPersonDetails[0].country;
    document.getElementById("report").value =data.contactPersonDetails[0].reportingTo;
    document.getElementById("vendor-contact").value = data.contactPersonDetails[0].altNum;
    document.getElementById("Course Name").value = data.contactPersonDetails[0].design;
    document.getElementById("dept").value = data.contactPersonDetails[0].dep;
    document.getElementById("vendor-email").value =  data.contactPersonDetails[0].email;
    document.getElementById("report1").value = data.contactPersonDetails[0].mobileNum;
    document.getElementById("Follow-UpDate").value = data.contactPersonDetails[0].followUpDate;
    document.getElementById("Follow-Up").value = data.contactPersonDetails[0].followUp;
    setTimeout(() => setIsOpen(!isOpen), 10);
    setDisabled(true);
  }
  
  function dataCheck() {
    const id = toast.loading("Please wait...", {});
    if (cus_name !== "" && con_name !== '' && mobile_num !== '' && email!="" ) { 
            axios
              .get(
                `${
                  window.baseUrl
                }customer/get/verify?values=${mobile_num},${email}`,
                {
                  headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                  },
                }
              )
              .then(res => {
                if(res.status === 200) {
                  toast.update(id, {
                    render: con_name+","+mobile_num+" is already assigned with "+res.data.contactPersonDetails[0].assignToName,
                    type: "alert",
                    isLoading: false,
                    autoClose: true,
                    closeButton: true,
                    
                  });
                }
                else if(res.status === 204){
                  setDisabled(false);
                  toast.update(id, {
                    render: "Verified!! Please continue filling further details",
                    type: "success",
                    isLoading: false,
                    autoClose: true,
                    closeButton: true,
                    theme:'colored'
                  });
                }
              })
              .catch(error => {
                toast.update(id, {
                  render: "Network Error! Please try later",
                  type: "error",
                  isLoading: false,
                  autoClose: true,
                  closeButton: true,
                  theme:'colored'
                });
              });
          
    
  }
  else{
    toast.update(id, {
      render: "Enter Mandatory Fields !",
      type: "error",
      isLoading: false,
      autoClose: true,
      closeButton: true,
      theme:'colored'
    });
  }
}
  const deletedata = id => {
    const config = {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    };
    try {
      axios
        .post(`${window.baseUrl}customer/deleteCustomer/${id}`, config)
        .then(res => {
          setdel(res.data);
          toast.update(id, {
            render: "Customer Deleted successfully!",
            type: "success",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
          });
          window.location.reload(false);
        });
    } catch (err) {
      toast.update(id, {
        render: "Error while Deleting Customer!",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    }
  };

  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }

  let updatedata = async e => {
    e.preventDefault();
    const id = toast.loading("Please wait...", {});

    var salespc = sales_spoc.split(",");
    salesspcId = salespc[0];
    salesspcName = salespc[1];
    console.log(salesspcId + " " + salesspcName);

    if (!isValidEmail(document.getElementById("vendor-email").value)) {
      toast.update(id, {
        render: "Enter valid Email",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
        progress: undefined,
      });
    } else {
      let res = await fetch(`${window.baseUrl}customer/updateCustomer`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          id: window.CustId,
          cusName: document.getElementById("customer-name").value,
          cusLoc: document.getElementById("location").value,
          tyOfBusiness: document.getElementById("type").value,
          modeOfLdGen: document.getElementById("mode").value,
          cusAdd: document.getElementById("vendor-address").value,

          contactPersonDetails: [
            {
              id: window.ContactId,
              conPerName: document.getElementById("Technology").value,
              reportingTo: document.getElementById("report").value,
              mobileNum: document.getElementById("report1").value,
              altNum: document.getElementById("vendor-contact").value,
              design: document.getElementById("Course Name").value,
              email: document.getElementById("vendor-email").value,
              dep: document.getElementById("dept").value,
              country: document.getElementById("con").value,
              followUpDate : document.getElementById("Follow-UpDate").value,
              followUp : document.getElementById("Follow-Up").value,
              assignToId: salesspcId,
              assignToName: salesspcName,
            },
          ],
        }),
      });
      if (res.status === 200) {
        toast.update(id, {
          render: "Customer Updated Successfully",
          type: "success",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
        await sleep(3000);

        navigate("/CustomerTable");
      } else {
        toast.update(id, {
          render: "Error while updating Customer !",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      }
    }
  };

  let handleSubmit = async () => {
    const id = toast.loading("Please wait...", {});
    if (sales_spoc.length < 1) {
      console.log(
        "inside sales condition" +
          localStorage.getItem("user_name") +
          " : " +
          localStorage.getItem("user_id")
      );
      salesspcName = localStorage.getItem("user_name");
      salesspcId = localStorage.getItem("user_id");
    } else {
      var salespc = sales_spoc.split(",");
      salesspcId = salespc[0];
      salesspcName = salespc[1];
    }

    if (document.getElementById("vendor-email").value == "") {
      toast.update(id, {
        render: "Enter Email",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
        progress: undefined,
      });
    } else if (con_name == "") {
      toast.update(id, {
        render: "Enter Contact Name",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
        progress: undefined,
      });
    } else if (document.getElementById("report1").value == "") {
      toast.update(id, {
        render: "Enter Mobile Number",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
        progress: undefined,
      });
    } else {
      if (!isValidEmail(document.getElementById("vendor-email").value)) {
        toast.update(id, {
          render: "Enter valid Email",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
          progress: undefined,
        });
      } else {
        let res = await fetch(`${window.baseUrl}customer/registerCustomer`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            cusName: document.getElementById("customer-name").value,

            cusLoc: document.getElementById("location").value,
            tyOfBusiness: document.getElementById("type").value,
            modeOfLdGen: document.getElementById("mode").value,
            cusAdd: document.getElementById("vendor-address").value,

            contactPersonDetails: [
              {
                conPerName: con_name,
                reportingTo: document.getElementById("report").value,
                altNum: document.getElementById("vendor-contact").value,
                mobileNum: document.getElementById("report1").value,
                design: document.getElementById("Course Name").value,
                email: document.getElementById("vendor-email").value,
                dep: document.getElementById("dept").value,
                country: document.getElementById("con").value,
                followUpDate : document.getElementById("Follow-UpDate").value,
                followUp : document.getElementById("Follow-Up").value,
                assignToId: salesspcId,
                assignToName: salesspcName,
              },
            ],
          }),
        });

        if (res.status === 200) {
          toast.update(id, {
            render: "Customer Created Successfully",
            type: "success",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
          });
          await sleep(3000);
          navigate("/CustomerTable");
        } else {
          toast.update(id, {
            render: "Error while creating Customer !",
            type: "error",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
          });
        }
      }
    }
  };

  const columns = [
    { dataField: "id", text: "Id" },
    { dataField: "cusName", text: "Customer Name" },
    { dataField: "contactPersonDetails[0].conPerName", text: "Contact Name" },
    { dataField: "contactPersonDetails[0].assignToId", text: "Assign Id" },
    { dataField: "contactPersonDetails[0].assignToName", text: "Assign Name" },
    {
      dataField: "remove",
      text: "EDIT",
      formatter: (cellContent, row) => {
        return (
          <button
            onClick={e => {
              add(row);
            }}
          >
            <EditIcon />
          </button>
        );
      },
    },
    {
      dataField: "remove",
      text: "DELETE",
      formatter: (cellContent, row) => {
        return (
          <button
            onClick={e => {
              deletedata(row.id);
            }}
          >
            <DeleteOutlineIcon />
          </button>
        );
      },
    },
  ];
  const pagination = paginationFactory({
    sizePerPage: 8,
    lastPageText: ">>",
    firstPageText: "<<",
    nextPageText: ">",
    prePageText: "<",
    showTotal: true,
    alwaysShowAllBtns: true,
    onPageChange: function (page, sizePerPage) {
      console.log("page", page);
      console.log("sizePerPage", sizePerPage);
    },
    onSizePerPageChange: function (page, sizePerPage) {
      console.log("page", page);
      console.log("sizePerPage", sizePerPage);
    },
  });

  return (
    <div>
      {/* <SageNMenu /> */}
      <div>
        {ispop ? (
          <div>
            {isOpen && (
              <Popup
                handleclose={togglePopup}
                content={
                  <div>
                    <BootstrapTable
                      keyField="id"
                      data={pub}
                      columns={columns}
                      pagination={pagination}
                    />
                  </div>
                }
              />
            )}
          </div>
        ) : (
          <div></div>
        )}
      </div>
      <div className="container-fluid mt-3">
        <div className="row col-gap p-1">
          <div className="col mt-1 p-2 shadow-sm border bg-body rounded-3">
            <div className="row">
              <h4>Customer</h4>
            </div>
            <div className="row">
              <div className="col-8">
             
            <div className="row mt-4">
             
              <div className="col-md-6">
                <div className="input-group ">
                  <span className="col col-md-5 col-sm-1 input-group-text">
                    Company Name<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span>
                  </span>
                  <input
                    className="col form-control"
 
                    type="text"
                    id="customer-name"
                   
                    required = {true}
                    onChange={e => setcus_name(e.target.value)}
                  ></input>
                </div>
                </div>
                <div className="col-md-6">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      Contact Name<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span>
                    </span>
                    <input
                      className="col-md-4 form-control"
                      type="text"
                      id="Technology"
                     
                      required = {true}
                      onChange={e => setcon_name(e.target.value)}
                    ></input>
                  </div>
                </div>
               
              </div>
              <div className="row mt-4">
             
              <div className="col-md-6">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      Mobile No<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span>
                    </span>
                    <input
                      className="col-md-4 form-control"
                      type="tel"
                      id="report1"
                      minLength={"10"}
                      maxLength={"10"}
                      required = {true}
                      onChange={e => setmobile_num(e.target.value)}
                    ></input>
                  </div>
                </div>
                <div className="col-md-6">
                <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      E-Mail<span style={{color:"red",fontSize:"15px"}}>&nbsp;*</span>
                    </span>
                    <input
                      className="col-md-4 form-control"
                      type="text"
                      id="vendor-email"
                      
                      required
                      onChange={e => setEmail(e.target.value)}
                    ></input>
                  </div>
                </div>
               
               
 
              </div>
              </div>
              <div className="col-4" style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
              <div >
                  <div className="input-group">
                  {update === 1 ? null : ( <button
                    type="button"
                    class="btn btn-primary"
                    onClick={dataCheck}
                  >
                    Verify
                  </button> )}
                  </div>
                </div>
              </div>
              </div>
          <div className="row mt-5">
              <div className="col col-md-4">
                <div className="row">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      Business Type
                    </span>
                    <select
                      className="col-md-5 form-select"
                      id="type"
                      onChange={e => setBusiness_type(e.target.value)}
                    >
                      <option value=""></option>
                      <option value="B2B">B2B</option>
                      <option value="B2C">B2C</option>
                      <option value="Public">B2A</option>
                    </select>
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      Mode Of Lead
                    </span>
                    <select
                      className="col-md-5 form-select"
                      id="mode"
                      value={mode_of_lead}
                      onChange={e => setMode_of_lead(e.target.value)}
                    >
                      <option value=""></option>
                      {MOLG.map(leads => (
                        <option value={leads.value}> {leads.value}</option>
                      ))}
                      ;
                    </select>
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      Location
                    </span>
                    <input
                      className="col-md-5 form-control"
                      type="text"
                      id="location"
                      onChange={e => setcus_loc(e.target.value)}
                    ></input>
                  </div>
                </div>{" "}
                <div className="row mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      Country
                    </span>
                    <input
                      className="col-md-5 form-control"
                      type="text"
                      id="con"
                      onChange={e => setcountry(e.target.value)}
                    ></input>
                  </div>
                </div>
              </div>
              <div className="col col-md-4">
                <div className="row">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      Designation
                    </span>
                    <input
                      className="col-md-4 form-control"
                      type="text"
                      id="Course Name"
                      onChange={e => setDesignation(e.target.value)}
                    ></input>
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      Department
                    </span>
                    <input
                      className="col-md-4 form-control"
                      type="text"
                      id="dept"
                      onChange={e => setdep(e.target.value)}
                    ></input>
                  </div>
                </div>
                <div className="row mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      Address
                    </span>
                    <textarea
                      className="col-md-4 form-control"
                      rows={3}
                      id="vendor-address"
                      cols="25"
                      onChange={e => setAddress(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </div>
              <div className="col col-md-4">
                <div className="row">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      Reporting To
                    </span>
                    <input
                      className="col-md-4 form-control"
                      type="text"
                      id="report"
                      onChange={e => setrep(e.target.value)}
                    ></input>
                  </div>
                </div>
                <div className="row mt-2">
                 
                </div>
                <div className="row mt-2">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      Phone No
                    </span>
                    <input
                      className="col-md-5 form-control"
                      type="tel"
                      id="vendor-contact"
                      placeholder="XXXXX XXXXX"
                   
                     maxLength="10"
                      onChange={e => setanum(e.target.value)}
                    ></input>
                  </div>
                </div>
               
              </div>
            </div>
            <div className="row mt-2">
              <div className="col-md-5">
                  <div className="input-group">
                    <span className="col col-md-5 col-sm-1 input-group-text">
                      Follow-up Date
                    </span>
                    <Stack
                      className="form-control"
                      direction="row"
                      spacing={1}
                      alignItems="center"
                    >
                      <Typography>No</Typography>
                      <Switch
                        defaultChecked
                        inputProps={{ "aria-label": "ant design" }}
                        onChange={toggleSwitch}
                        value={isEnabled}
                        id = "Follow-Up"
                        />
                    <Typography>Yes</Typography>
                      <input
                        disabled={!isEnabled}
                        className="form-control"
                        type="date"
                        id="Follow-UpDate"
                        onChange={e => setFollow_date(e.target.value)}
                      ></input>  
                  </Stack>
                  </div>
                </div>
                </div>
                {(localStorage.getItem("user_authority").includes(3) ||
                localStorage.getItem("user_authority").includes(5)) &&
              localStorage.getItem("user_id") === customerAssignedId ? (
                <div>
                  {update === 1 ? (
                    <Button
                      className="cusupdate11"
                      type="submit"
                      onClick={e => {
                        updatedata(e);
                      }}
                    >
                      Update
                    </Button>
                  ) : null}
                </div>
              ) : (
                <div>
                  {" "}
                  {update === 0 ? (
                    <Button
                      className="cussubmit"
                      disabled={disabled}
                      onClick={e => {
                        handleSubmit();
                      }}
                    >
                      Submit
                    </Button>
                  ) : null}
                </div>
              )}
          </div>
        </div>
      </div>
    </div>  );
}
