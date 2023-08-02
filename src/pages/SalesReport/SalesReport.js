// import React, { useState, useEffect } from "react";
// import "./SalesReportStyles.css";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import SageNMenu from "../../Component/sageNMenu/sageMenu";
// import {
//   VictoryPie,
//   VictoryChart,
//   VictoryLine,
//   VictoryScatter,
//   VictoryGroup,
//   VictoryLabel,
//   VictoryTooltip,
//   VictoryVoronoiContainer,
//   VictoryAnimation,
//   VictoryLegend,
// } from "victory";
// import "./SalesReportStyles.css";

// export default function SalesReport() {
//   const [Manager, setManager] = useState([]);
//   const [salesSpocList, setSalesSpocList] = useState([]);
//   const [salesspocid, setSalesSpocId] = useState([]);
//   let user_name = localStorage.getItem("user_name");
//   const user_authority = localStorage.getItem("user_authority");
//   const [period, setperiod] = useState("");
//   const [quarterlytargetvalue, setquarterlytarget] = useState("");
//   const [halfyearlyvalue, sethalfyearlytarget] = useState("");
//   const [annual, setannual] = useState("");
//   const [client, setclient] = useState("");
//   const [techwise, settechwise] = useState("");
//   const roleId = localStorage.getItem("user_authority");
//   const authority = localStorage.getItem("user_authority");
//   const [techwiserevenue, settechwiserevenue] = useState([]);
//   const navigate = useNavigate();
//   console.log("roleId", roleId);
//   const [val, setval] = useState();
//   const [targets, setTargets] = useState();
//   const [monthwisetar, setMonthwisetar] = useState();
//   const [apicall, setapicall] = useState("");
//   const [getquarterrevenue, setquartergetrevenue] = useState("");
//   const [gethalfrevenue, sethalfgetrevenue] = useState("");
//   const [getannualrevenue, setannualgetrevenue] = useState("");
//   const [progresspercent, setprogresspercent] = useState({
//     percent: 0,
//     data: [
//       { x: 1, y: 0 },
//       { x: 2, y: 100 - 0 },
//     ],
//   });

//   const [graphdata, setgraphdata] = useState([]);
//   const [piedata, setpiedata] = useState([]);
//   const [clientpie, setclientpie] = useState([]);
//   const [mntargetgraph, setMntargetgraph] = useState([]);
//   const [graphchange, setgraphchange] = useState(false);
//   const [sumT, setsumT] = useState(0);
//   const [sumR, setsumR] = useState(0);
//   const sumRT = sumT - sumR;
//   const config = {
//     headers: {
//       Authorization: `Bearer ${localStorage.getItem("token")}`,
//     },
//   };

//   useEffect(() => {
//     setsumT(
//       mntargetgraph.reduce(
//         (accumulator, currentValue) => accumulator + currentValue.y,
//         0
//       )
//     );
//     console.log("Total targe y:", sumT);
//     setsumR(
//       graphdata.reduce(
//         (accumulator, currentValue) => accumulator + currentValue.y,
//         0
//       )
//     );
//     console.log("total revenue y", sumR);
//     setgraphchange(!graphchange);
//   });

//   useEffect(() => {
//     if (sumR < sumT) {
//       let percent = ((sumT - sumR) / sumT) * 100;
//       console.log("percentcalc", percent);
//       setprogresspercent({
//         percent,
//         data: getData(percent),
//       });
//       setprogresspercent({
//         percent,
//         data: getData(percent),
//       });
//       console.log("outer", percent);
//       console.log("progressper", progresspercent);
//     } else {
//       let percent = 0;
//       console.log("percentcalc", percent);
//       setprogresspercent({
//         percent,
//         data: getData(percent),
//       });
//       console.log("progressper", progresspercent);
//     }
//   }, [graphchange]);

//   //client annual
//   function annualclientwise() {
//     if (authority.includes(3)) {
//       let formdata = new FormData();
//       formdata.append("salesSpocs", salesspocid);
//       console.log("formdata", formdata);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };

//       axios
//         .post(
//           `${window.baseUrl}dashBoard/customerRevenueByYear`,
//           formdata,
//           config
//         )

//         .then(res => res.data)
//         .then(target => {
//           for (; clientpie.length > 0; ) {
//             clientpie.pop();
//           }
//           target.map(plot => {
//             setclientpie(old => [
//               ...old,
//               {
//                 x: plot.customerName,

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     } else if (authority.includes(5)) {
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(`${window.baseUrl}dashBoard/customerRevenueByYear`, null, config)

//         .then(res => res.data)
//         .then(target => {
//           for (; clientpie.length > 0; ) {
//             clientpie.pop();
//           }
//           target.map(plot => {
//             setclientpie(old => [
//               ...old,
//               {
//                 x: plot.customerName,

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     }
//   }

//   function annualtechwise() {
//     if (authority.includes(3)) {
//       let salesArray = [];
//       salesArray.push(salesspocid.toString());
//       let formdata = new FormData();
//       formdata.append("salesSpocs", salesArray);
//       console.log("formdata", formdata);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/technologyRevenueByYear`,
//           formdata,
//           config
//         )

//         .then(res => res.data)
//         .then(target => {
//           for (; piedata.length > 0; ) {
//             piedata.pop();
//           }
//           settechwiserevenue(target);
//           target.map(plot => {
//             setpiedata(old => [
//               ...old,
//               {
//                 x: plot.technology,

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     } else if (authority.includes(5)) {
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/technologyRevenueByYear`,
//           null,
//           config
//         )

//         .then(res => res.data)
//         .then(target => {
//           for (; piedata.length > 0; ) {
//             piedata.pop();
//           }
//           settechwiserevenue(target);
//           target.map(plot => {
//             setpiedata(old => [
//               ...old,
//               {
//                 x: plot.technology,

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     }
//   }

//   //client quarterly
//   function quarterlyclientwise(value) {
//     if (authority.includes(3)) {
//       let formdata = new FormData();
//       formdata.append("salesSpocs", salesspocid);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/customerRevenueByQuarter?quarter=${value}`,
//           formdata,
//           config
//         )

//         .then(res => res.data)

//         .then(target => {
//           for (; clientpie.length > 0; ) {
//             clientpie.pop();
//           }
//           target.map(plot => {
//             setclientpie(old => [
//               ...old,
//               {
//                 x: plot.customerName,

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     } else if (authority.includes(5)) {
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/customerRevenueByQuarter?quarter=${value}`,
//           null,
//           config
//         )

//         .then(res => res.data)
//         .then(target => {
//           for (; clientpie.length > 0; ) {
//             clientpie.pop();
//           }
//           target.map(plot => {
//             setclientpie(old => [
//               ...old,
//               {
//                 x: plot.customerName,

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     }
//   }

//   //quarterlt tech
//   function quarterlytechwise(value) {
//     if (authority.includes(3)) {
//       let formdata = new FormData();
//       formdata.append("salesSpocs", salesspocid);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };

//       axios
//         .post(
//           `${window.baseUrl}dashBoard/technologyRevenueByQuarter?quarter=${value}`,
//           formdata,
//           config
//         )

//         .then(res => res.data)
//         .then(target => {
//           for (; piedata.length > 0; ) {
//             piedata.pop();
//           }
//           settechwiserevenue(target);
//           target.map(plot => {
//             setpiedata(old => [
//               ...old,
//               {
//                 x: plot.technology,

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     } else if (authority.includes(5)) {
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };

//       axios
//         .post(
//           `${window.baseUrl}dashBoard/technologyRevenueByQuarter?quarter=${value}`,
//           null,
//           config
//         )

//         .then(res => res.data)

//         .then(target => {
//           for (; piedata.length > 0; ) {
//             piedata.pop();
//           }

//           target.map(plot => {
//             setpiedata(old => [
//               ...old,
//               {
//                 x: plot.technology,

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     }
//   }

//   //client halfyearly
//   function halfyearlyclientwise(value) {
//     if (authority.includes(3)) {
//       let formdata = new FormData();
//       formdata.append("salesSpocs", salesspocid);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/customerRevenueByHalfYear?halfYear=${value}`,
//           formdata,
//           config
//         )

//         .then(res => res.data)
//         .then(target => {
//           for (; clientpie.length > 0; ) {
//             clientpie.pop();
//           }
//           target.map(plot => {
//             setclientpie(old => [
//               ...old,
//               {
//                 x: plot.customerName,

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     } else if (authority.includes(5)) {
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/customerRevenueByHalfYear?halfYear=${value}`,
//           null,
//           config
//         )

//         .then(res => res.data)

//         .then(target => {
//           for (; clientpie.length > 0; ) {
//             clientpie.pop();
//           }
//           target.map(plot => {
//             setclientpie(old => [
//               ...old,
//               {
//                 x: plot.customerName,

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     }
//   }

//   function halfyearlytechwise(value) {
//     if (authority.includes(3)) {
//       let formdata = new FormData();
//       formdata.append("salesSpocs", salesspocid);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/technologyRevenueByHalfYear?halfYear=${value}`,
//           formdata,
//           config
//         )

//         .then(res => res.data)
//         .then(target => {
//           for (; piedata.length > 0; ) {
//             piedata.pop();
//           }
//           target.map(plot => {
//             setpiedata(old => [
//               ...old,
//               {
//                 x: plot.technology,

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     } else if (authority.includes(5)) {
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/technologyRevenueByHalfYear?halfYear=${value}`,
//           null,
//           config
//         )
//         .then(res => res.data)
//         .then(target => {
//           for (; piedata.length > 0; ) {
//             piedata.pop();
//           }
//           settechwiserevenue(target);
//           target.map(plot => {
//             setpiedata(old => [
//               ...old,
//               {
//                 x: plot.technology,

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     }
//   }

//   //total Revenue

//   function getSpocTargets() {
//     if (authority.includes(3)) {
//       let formdata = new FormData();
//       formdata.append("salesSpoc", salesspocid);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(`${window.baseUrl}salesTarget/getSpocTargets`, formdata, config)
//         .then(target => {
//           setMonthwisetar(target.data);
//           if (targets == "h1") {
//             setMntargetgraph([
//               { x: "Apr", y: target.data.tgtApr },
//               { x: "May", y: target.data.tgtMay },
//               { x: "Jun", y: target.data.tgtJun },
//               { x: "Jul", y: target.data.tgtJul },
//               { x: "Aug", y: target.data.tgtAug },
//               { x: "Sep", y: target.data.tgtSep },
//             ]);
//           } else if (targets == "h2") {
//             setMntargetgraph([
//               { x: "Oct", y: target.data.tgtOct },
//               { x: "Nov", y: target.data.tgtNov },
//               { x: "Dec", y: target.data.tgtDec },
//               { x: "Jan", y: target.data.tgtJan },
//               { x: "Feb", y: target.data.tgtFeb },
//               { x: "Mar", y: target.data.tgtMar },
//             ]);
//           } else if (targets == "q1") {
//             setMntargetgraph([
//               { x: "Apr", y: target.data.tgtApr },
//               { x: "May", y: target.data.tgtMay },
//               { x: "Jun", y: target.data.tgtJun },
//             ]);
//           } else if (targets == "q2") {
//             setMntargetgraph([
//               { x: "Jul", y: target.data.tgtJul },
//               { x: "Aug", y: target.data.tgtAug },
//               { x: "Sep", y: target.data.tgtSep },
//             ]);
//           } else if (targets == "q3") {
//             setMntargetgraph([
//               { x: "Oct", y: target.data.tgtOct },
//               { x: "Nov", y: target.data.tgtNov },
//               { x: "Dec", y: target.data.tgtDec },
//             ]);
//           } else if (targets == "q4") {
//             setMntargetgraph([
//               { x: "Jan", y: target.data.tgtJan },
//               { x: "Feb", y: target.data.tgtFeb },
//               { x: "Mar", y: target.data.tgtMar },
//             ]);
//           } else {
//             setMntargetgraph([
//               { x: "Apr", y: target.data.tgtApr },
//               { x: "May", y: target.data.tgtMay },
//               { x: "Jun", y: target.data.tgtJun },
//               { x: "Jul", y: target.data.tgtJul },
//               { x: "Aug", y: target.data.tgtAug },
//               { x: "Sep", y: target.data.tgtSep },
//               { x: "Oct", y: target.data.tgtOct },
//               { x: "Nov", y: target.data.tgtNov },
//               { x: "Dec", y: target.data.tgtDec },
//               { x: "Jan", y: target.data.tgtJan },
//               { x: "Feb", y: target.data.tgtFeb },
//               { x: "Mar", y: target.data.tgtMar },
//             ]);
//           }
//           console.log("target.data", mntargetgraph);
//         });
//       console.log("formdata", formdata);
//     } else if (authority.includes(5)) {
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(`${window.baseUrl}salesTarget/getSpocTargets`, null, config)
//         .then(target => {
//           setMonthwisetar(target.data);
//           if (targets == "h1") {
//             setMntargetgraph([
//               { x: "Apr", y: target.data.tgtApr },
//               { x: "May", y: target.data.tgtMay },
//               { x: "Jun", y: target.data.tgtJun },
//               { x: "Jul", y: target.data.tgtJul },
//               { x: "Aug", y: target.data.tgtAug },
//               { x: "Sep", y: target.data.tgtSep },
//             ]);
//           } else if (targets == "h2") {
//             setMntargetgraph([
//               { x: "Oct", y: target.data.tgtOct },
//               { x: "Nov", y: target.data.tgtNov },
//               { x: "Dec", y: target.data.tgtDec },
//               { x: "Jan", y: target.data.tgtJan },
//               { x: "Feb", y: target.data.tgtFeb },
//               { x: "Mar", y: target.data.tgtMar },
//             ]);
//           } else if (targets == "q1") {
//             setMntargetgraph([
//               { x: "Apr", y: target.data.tgtApr },
//               { x: "May", y: target.data.tgtMay },
//               { x: "Jun", y: target.data.tgtJun },
//             ]);
//           } else if (targets == "q2") {
//             setMntargetgraph([
//               { x: "Jul", y: target.data.tgtJul },
//               { x: "Aug", y: target.data.tgtAug },
//               { x: "Sep", y: target.data.tgtSep },
//             ]);
//           } else if (targets == "q3") {
//             setMntargetgraph([
//               { x: "Oct", y: target.data.tgtOct },
//               { x: "Nov", y: target.data.tgtNov },
//               { x: "Dec", y: target.data.tgtDec },
//             ]);
//           } else if (targets == "q4") {
//             setMntargetgraph([
//               { x: "Jan", y: target.data.tgtJan },
//               { x: "Feb", y: target.data.tgtFeb },
//               { x: "Mar", y: target.data.tgtMar },
//             ]);
//           } else {
//             setMntargetgraph([
//               { x: "Apr", y: target.data.tgtApr },
//               { x: "May", y: target.data.tgtMay },
//               { x: "Jun", y: target.data.tgtJun },
//               { x: "Jul", y: target.data.tgtJul },
//               { x: "Aug", y: target.data.tgtAug },
//               { x: "Sep", y: target.data.tgtSep },
//               { x: "Oct", y: target.data.tgtOct },
//               { x: "Nov", y: target.data.tgtNov },
//               { x: "Dec", y: target.data.tgtDec },
//               { x: "Jan", y: target.data.tgtJan },
//               { x: "Feb", y: target.data.tgtFeb },
//               { x: "Mar", y: target.data.tgtMar },
//             ]);
//           }
//           console.log("target.data", mntargetgraph);
//         });
//     }
//   }

//   useEffect(() => {
//     fetch(`${window.baseUrl}salesreports/getsalesspocReports`, {
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem("token")}`,
//       },
//     }).then(result => result.json());
//   }, []);

//   useEffect(() => {
//     if (localStorage.getItem("user_authority") != 2) {
//       fetch(`${window.baseUrl}user/get/reportees`, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       })
//         .then(result => result.json())
//         .then(salesSpocList => setSalesSpocList(salesSpocList));
//     }
//   }, []);

//   useEffect(() => {
//     if (!localStorage.getItem("token")) {
//       navigate("/");
//     }
//   }, []);

//   const handleChange = event => {
//     let value = event.target.value;
//     setTargets(value);
//     setperiod(value);
//     console.log("Parameter:", value);
//   };

//   function quarterlytarget(value) {
//     if (authority.includes(3)) {
//       let salesArray = [];
//       salesArray.push(salesspocid.toString());
//       console.log(salesArray);
//       let formdata = new FormData();
//       formdata.append("salesSpocs", salesArray);
//       console.log("formdata", formdata);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/salesTargetByQuarter?quarter=${value}`,
//           formdata,
//           config
//         )
//         .then(res => res.data)
//         .then(target => {
//           setquarterlytarget(target);
//           console.log("QuarterlyTarget:", target);
//           setapicall("quarterly");
//         });
//     } else if (authority.includes(5)) {
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/salesTargetByQuarter?quarter=${value}`,
//           null,
//           config
//         )
//         .then(res => res.data)
//         .then(target => {
//           setquarterlytarget(target);
//           console.log("QuarterlyTarget:", target);
//           setapicall("quarterly");
//         });
//     }
//   }

//   function halfyearlytarget(val) {
//     if (authority.includes(3)) {
//       let salesArray = [];
//       salesArray.push(salesspocid.toString());
//       console.log(salesArray);
//       let formdata = new FormData();
//       formdata.append("salesSpocs", salesArray);
//       console.log("formdata", formdata);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/salesTargetByHalfYear?halfYear=${val}`,
//           formdata,
//           config
//         )
//         .then(res => res.data)
//         .then(target => {
//           sethalfyearlytarget(target);
//           console.log("HalfyearlyTargets:", target);
//           setapicall("halfyearly");
//         });
//     } else if (authority.includes(5)) {
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/salesTargetByHalfYear?halfYear=${val}`,
//           null,
//           config
//         )
//         .then(res => res.data)
//         .then(target => {
//           sethalfyearlytarget(target);
//           console.log("HalfyearlyTargets:", target);
//           setapicall("halfyearly");
//         });
//     }
//   }

//   function annualtarget() {
//     if (authority.includes(3)) {
//       let salesArray = [];
//       salesArray.push(salesspocid.toString());
//       console.log(salesArray);
//       let formdata = new FormData();
//       formdata.append("salesSpocs", salesArray);
//       console.log("formdata", formdata);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(`${window.baseUrl}dashBoard/salesTargetByYear`, formdata, config)
//         .then(res => res.data)
//         .then(target => {
//           setannual(target);
//           console.log("AnnualTarget:", target);
//           setapicall("annual");
//           console.log("tar", target);
//         });
//     } else if (authority.includes(5)) {
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(`${window.baseUrl}dashBoard/salesTargetByYear`, null, config)
//         .then(res => res.data)
//         .then(target => {
//           setannual(target);
//           console.log("AnnualTarget:", target);
//           setapicall("annual");
//           console.log("tar", target);
//         });
//     }
//   }

//   function salesrevenuebyyear() {
//     if (authority.includes(3)) {
//       let salesArray = [];
//       salesArray.push(salesspocid.toString());
//       console.log(salesArray);
//       let formdata = new FormData();
//       formdata.append("salesSpocs", salesArray);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/yearlyRevenueByMonth`,
//           formdata,
//           config
//         )
//         .then(res => res.data)
//         .then(target => {
//           for (; graphdata.length > 0; ) {
//             graphdata.pop();
//           }
//           let calmonths = {
//             1: "Jan",
//             2: "Feb",
//             3: "Mar",
//             4: "Apr",
//             5: "May",
//             6: "Jun",
//             7: "Jul",
//             8: "Aug",
//             9: "Sep",
//             10: "Oct",
//             11: "Nov",
//             12: "Dec",
//           };
//           setannualgetrevenue(target);
//           target.map(plot => {
//             console.log("cl", calmonths[plot.month]);
//             setgraphdata(old => [
//               ...old,
//               {
//                 x: calmonths[plot.month],

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     } else if (authority.includes(5)) {
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(`${window.baseUrl}dashBoard/yearlyRevenueByMonth`, null, config)
//         .then(res => res.data)
//         .then(target => {
//           for (; graphdata.length > 0; ) {
//             graphdata.pop();
//           }
//           let calmonths = {
//             1: "Jan",
//             2: "Feb",
//             3: "Mar",
//             4: "Apr",
//             5: "May",
//             6: "Jun",
//             7: "Jul",
//             8: "Aug",
//             9: "Sep",
//             10: "Oct",
//             11: "Nov",
//             12: "Dec",
//           };
//           setannualgetrevenue(target);
//           target.map(plot => {
//             console.log("cl", calmonths[plot.month]);
//             setgraphdata(old => [
//               ...old,
//               {
//                 x: calmonths[plot.month],

//                 y: Number(plot.revenue),
//               },
//             ]);
//           });
//         });
//     }
//   }

//   useEffect(() => {
//     console.log("getrevenue", getquarterrevenue);
//     let calmonths = {
//       1: "Jan",
//       2: "Feb",
//       3: "Mar",
//       4: "Apr",
//       5: "May",
//       6: "Jun",
//       7: "Jul",
//       8: "Aug",
//       9: "Sep",
//       10: "Oct",
//       11: "Nov",
//       12: "Dec",
//     };

//     console.log("print");

//     if (gethalfrevenue) {
//       gethalfrevenue.map(plot => {
//         console.log("cl", calmonths[plot.month]);
//         setgraphdata(old => [
//           ...old,
//           {
//             x: calmonths[plot.month],

//             y: Number(plot.revenue),
//           },
//         ]);
//         console.log("grp", graphdata);
//       });
//     }
//   }, [gethalfrevenue]);
//   function halfYearlyRevenueByMonth(val) {
//     if (authority.includes(3)) {
//       let salesArray = [];
//       salesArray.push(salesspocid.toString());
//       // salesArray.push("GKT071");
//       console.log(salesArray);
//       let formdata = new FormData();
//       formdata.append("salesSpocs", salesArray);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/halfYearlyRevenueByMonth?halfYear=${val}`,
//           formdata,
//           config
//         )
//         .then(res => res.data)
//         .then(target => {
//           for (; graphdata.length > 0; ) {
//             graphdata.pop();
//           }
//           sethalfgetrevenue(target);
//         });
//     } else if (authority.includes(5)) {
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/halfYearlyRevenueByMonth?halfYear=${val}`,
//           null,
//           config
//         )
//         .then(res => res.data)
//         .then(target => {
//           for (; graphdata.length > 0; ) {
//             graphdata.pop();
//           }
//           sethalfgetrevenue(target);
//         });
//     }
//   }

//   useEffect(() => {
//     console.log("getrevenue", getquarterrevenue);
//     let calmonths = {
//       1: "Jan",
//       2: "Feb",
//       3: "Mar",
//       4: "Apr",
//       5: "May",
//       6: "Jun",
//       7: "Jul",
//       8: "Aug",
//       9: "Sep",
//       10: "Oct",
//       11: "Nov",
//       12: "Dec",
//     };

//     console.log("print");

//     if (getquarterrevenue) {
//       getquarterrevenue.map(plot => {
//         console.log("cl", calmonths[plot.month]);
//         setgraphdata(old => [
//           ...old,
//           {
//             x: calmonths[plot.month],

//             y: Number(plot.revenue),
//           },
//         ]);
//         console.log("grp", graphdata);
//       });
//     }
//   }, [getquarterrevenue]);

//   function quarterlyRevenueByMonth(val) {
//     if (authority.includes(3)) {
//       let salesArray = [];
//       salesArray.push(salesspocid.toString());

//       console.log(salesArray);
//       let formdata = new FormData();
//       formdata.append("salesSpocs", salesArray);
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/quarterlyRevenueByMonth?quarter=${val}`,
//           formdata,
//           config
//         )
//         .then(res => res.data)
//         .then(target => {
//           for (; graphdata.length > 0; ) {
//             graphdata.pop();
//           }
//           setquartergetrevenue(target);
//         });
//     } else if (authority.includes(5)) {
//       const config = {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       };
//       axios
//         .post(
//           `${window.baseUrl}dashBoard/quarterlyRevenueByMonth?quarter=${val}`,
//           null,
//           config
//         )
//         .then(res => res.data)
//         .then(target => {
//           for (; graphdata.length > 0; ) {
//             graphdata.pop();
//           }
//           setquartergetrevenue(target);
//         });
//     }
//   }
//   console.log("Revenue", graphdata);

//   const saleschange = e => {
//     console.log(e.target.value);
//     setSalesSpocId(e.target.value);
//     axios
//       .get(
//         `${window.baseUrl}salesreports/getsaleswithoutdateReports?salesspoc=${e.target.value}`,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//           },
//         }
//       )
//       .then(result => {
//         console.log(result);
//       });
//   };
//   const apply = event => {
//     console.log("Parameter:", targets);
//     console.log("Parametertarget:", sumT);
//     console.log("Parameterrevenue", sumR);

//     if (
//       targets === "q1" ||
//       targets === "q2" ||
//       targets === "q3" ||
//       targets === "q4"
//     ) {
//       quarterlyRevenueByMonth(targets);
//       quarterlytarget(targets);
//       quarterlyclientwise(targets);
//       quarterlytechwise(targets);
//       getSpocTargets();
//     } else if (targets === "h1" || targets === "h2") {
//       halfYearlyRevenueByMonth(targets);
//       halfyearlytarget(targets);
//       halfyearlyclientwise(targets);
//       getSpocTargets();
//       halfyearlytechwise(targets);
//     } else if (targets == "annual") {
//       annualclientwise();
//       salesrevenuebyyear(targets);
//       annualtechwise();
//       getSpocTargets();
//       annualtarget();
//     }
//   };

//   const getData = percent => {
//     console.log("per", percent);
//     return [
//       { x: 1, y: percent },
//       { x: 2, y: 100 - percent },
//     ];
//   };
//   console.log("graphnew", graphdata);
//   return (
//     <div>
//       <SageNMenu />
//       <div>
//         <div className="row ">
//           <div className="col-md mt-3">
//             <h4>Sales Report</h4>
//           </div>

//           <div class="col mt-3">
//             <select class="form-select" onChange={handleChange} value={targets}>
//               <option value="Select">--Select--</option>
//               <option value="h1">Half yearly H1</option>
//               <option value="h2">Half yearly H2</option>
//               <option value="q1">Quarterly Q1</option>
//               <option value="q2">Quarterly Q2 </option>
//               <option value="q3">Quarterly Q3</option>
//               <option value="q4">Quarterly Q4</option>
//               <option value="annual">Annual </option>
//             </select>
//           </div>
//           <div className="col-md mt-3">
//             <div className="input-group">
//               {roleId.includes(3) || roleId.includes(2) ? (
//                 <select
//                   className="form-select"
//                   style={{ position: "static" }}
//                   onChange={e => saleschange(e)}
//                 >
//                   <option label="--Select SalesSpoc--"></option>
//                   {salesSpocList.map(lead => (
//                     <option value={lead.employeeId}>{lead.userName}</option>
//                   ))}
//                 </select>
//               ) : null}
//             </div>
//           </div>
//           <div class="col-md-4 mt-3">
//             <button type="button" class="btn btn-primary" onClick={apply}>
//               Get Data
//             </button>
//           </div>
//         </div>
//       </div>
//       <div className="container">
//         <div className="row mt-3 col-gapps">
//           <div className="col-md-8 shadow-lg bg-body rounded-4">
//             <div className="col mt-3">
//               {apicall === "annual"
//                 ? "Annual Target"
//                 : apicall === "halfyearly"
//                 ? "Halfyearly Target"
//                 : "Quarterly target"}
//             </div>
//             <h3>{"₹" + sumT.toLocaleString("en-IN")}</h3>
//             <div className="col-md">
//               <VictoryChart
//                 minDomain={-1}
//                 width={900}
//                 height={300}
//                 containerComponent={<VictoryVoronoiContainer />}
//               >
//                 <VictoryLegend
//                   x={650}
//                   y={1}
//                   title="Legend"
//                   centerTitle
//                   orientation="horizontal"
//                   gutter={20}
//                   style={{
//                     border: { stroke: "black" },
//                     title: { fontSize: 20 },
//                   }}
//                   data={[
//                     { name: "Target", symbol: { fill: "rgb(196, 58, 49)" } },
//                     { name: "Revenue", symbol: { fill: "rgb(82, 82, 82)" } },
//                   ]}
//                 />
//                 <VictoryGroup
//                   color="#c43a31"
//                   labels={({ datum }) => `Target: ${datum.y}`}
//                   labelComponent={<VictoryTooltip style={{ fontSize: 10 }} />}
//                   data={mntargetgraph}
//                 >
//                   <VictoryLine />
//                   <VictoryScatter size={({ active }) => (active ? 8 : 3)} />
//                 </VictoryGroup>
//                 <VictoryGroup
//                   labels={({ datum }) => `Revenue: ${datum.y}`}
//                   labelComponent={<VictoryTooltip style={{ fontSize: 10 }} />}
//                   data={graphdata}
//                 >
//                   <VictoryLine />
//                   <VictoryScatter size={({ active }) => (active ? 8 : 3)} />
//                 </VictoryGroup>
//               </VictoryChart>
//             </div>
//           </div>
//           <div className="col-md-3 shadow-lg bg-body rounded-4">
//             <h4 className="col mt-3">Remaining target</h4>

//             <h5 className="col mt-4">
//               {sumR > sumT
//                 ? "Revenue is more than target"
//                 : "₹" + sumRT.toLocaleString("en-IN")}
//             </h5>
//             <div>
//               <svg viewBox="0 0 400 400" width="100%" height="100%">
//                 <VictoryPie
//                   standalone={false}
//                   animate={{ duration: 1000 }}
//                   width={400}
//                   height={400}
//                   data={progresspercent.data}
//                   innerRadius={120}
//                   cornerRadius={25}
//                   labels={() => null}
//                   style={{
//                     data: {
//                       fill: ({ datum }) => {
//                         const color = datum.y > 30 ? "red" : "green";
//                         return datum.x === 1 ? color : "transparent";
//                       },
//                     },
//                   }}
//                 />
//                 <VictoryAnimation duration={1000} data={progresspercent}>
//                   {newProps => {
//                     return (
//                       <VictoryLabel
//                         textAnchor="middle"
//                         verticalAnchor="middle"
//                         x={200}
//                         y={200}
//                         text={`${Math.round(newProps.percent)}%`}
//                         style={{ fontSize: 45 }}
//                       />
//                     );
//                   }}
//                 </VictoryAnimation>
//               </svg>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="container">
//         <div className="row mt-4 col-gapps">
//           <div className="col-md-6 shadow-lg bg-body rounded-4">
//             <h5 style={{ marginTop: 7 + "px" }}>Client wise</h5>
//             <div style={{ marginTop: 10 + "px" }}>
//               <VictoryPie
//                 labels={({ datum }) => ["₹" + datum.y, datum.x]}
//                 colorScale={["Orange", "pink", "blue", "cyan", "navsy"]}
//                 height={390}
//                 width={670}
//                 padAngle={2}
//                 labelRadius={150}
//                 innerRadius={100}
//                 data={clientpie}
//               />
//             </div>
//           </div>
//           <div className="col-md-5 shadow-lg bg-body rounded-4">
//             <h5 style={{ marginTop: 7 + "px" }}>Tech Wise</h5>
//             <div>
//               <VictoryPie
//                 labels={({ datum }) => ["₹" + datum.y, datum.x]}
//                 colorScale={[
//                   "tomato",
//                   "blue",
//                   "gold",
//                   "cyan",
//                   "navy",
//                   "red",
//                   "yellow",
//                 ]}
//                 height={250}
//                 labelRadius={82}
//                 data={piedata}
//                 angle={360}
//                 labelPlacement="parallel"
//                 labelComponent={<VictoryLabel style={{ fontSize: "10px" }} />}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import "./SalesReportStyles.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import SageNMenu from "../../Component/sageNMenu/sageMenu";
import {
  VictoryPie,
  VictoryChart,
  VictoryLine,
  VictoryScatter,
  VictoryGroup,
  VictoryLabel,
  VictoryTooltip,
  VictoryVoronoiContainer,
  VictoryAnimation,
  VictoryLegend,
} from "victory";
import "./SalesReportStyles.css";
export default function SalesReport() {
  const [Manager, setManager] = useState([]);
  const [salesSpocList, setSalesSpocList] = useState([]);
  const [salesspocid, setSalesSpocId] = useState([]);
  const [manageremp, setmanageremp] = useState();
  let user_name = localStorage.getItem("user_name");
  const user_authority = localStorage.getItem("user_authority");
  const [period, setperiod] = useState("");
  const [quarterlytargetvalue, setquarterlytarget] = useState("");
  const [halfyearlyvalue, sethalfyearlytarget] = useState("");
  const [annual, setannual] = useState("");
  const [client, setclient] = useState("");
  const [techwise, settechwise] = useState("");
  const roleId = localStorage.getItem("user_authority");
  const authority = localStorage.getItem("user_authority");
  const [techwiserevenue, settechwiserevenue] = useState([]);
  const navigate = useNavigate();
  console.log("roleId", roleId);
  const [val, setval] = useState();
  const [managerid, setmanagerid] = useState();
  const [selchange, setselchange] = useState(false);
  const [targets, setTargets] = useState();
  const [monthwisetar, setMonthwisetar] = useState();
  const [apicall, setapicall] = useState("");
  const [getquarterrevenue, setquartergetrevenue] = useState("");
  const [gethalfrevenue, sethalfgetrevenue] = useState("");
  const [getannualrevenue, setannualgetrevenue] = useState("");
  const [progresspercent, setprogresspercent] = useState({
    percent: 0,
    data: [
      { x: 1, y: 0 },
      { x: 2, y: 100 - 0 },
    ],
  });
  const [graphdata, setgraphdata] = useState([]);
  const [piedata, setpiedata] = useState([]);
  const [clientpie, setclientpie] = useState([]);
  const [mntargetgraph, setMntargetgraph] = useState([]);
  const [graphchange, setgraphchange] = useState(false);
  const [sumT, setsumT] = useState(0);
  const [sumR, setsumR] = useState(0);
  const sumRT = sumT - sumR;
  const config = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  };
  useEffect(() => {
    fetch(`${window.baseUrl}user/get/Managers`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(result => result.json())
      .then(Manager => setManager(Manager));
    console.log("managerdata", Manager);
  }, []);

  useEffect(() => {
    setsumT(
      mntargetgraph.reduce(
        (accumulator, currentValue) => accumulator + currentValue.y,
        0
      )
    );
    console.log("Total targe y:", sumT);
    setsumR(
      graphdata.reduce(
        (accumulator, currentValue) => accumulator + currentValue.y,
        0
      )
    );
    console.log("total revenue y", sumR);
    setgraphchange(!graphchange);
  });

  useEffect(() => {
    if (sumR < sumT) {
      let percent = ((sumT - sumR) / sumT) * 100;
      console.log("percentcalc", percent);
      setprogresspercent({
        percent,
        data: getData(percent),
      });
      setprogresspercent({
        percent,
        data: getData(percent),
      });
      console.log("outer", percent);
      console.log("progressper", progresspercent);
    } else {
      let percent = 0;
      console.log("percentcalc", percent);
      setprogresspercent({
        percent,
        data: getData(percent),
      });
      console.log("progressper", progresspercent);
    }
  }, [graphchange]);

  //client annual
  function annualclientwise() {
    if (authority.includes(3)) {
      let formdata = new FormData();
      formdata.append("salesSpocs", salesspocid);
      console.log("formdata", formdata);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };

      axios
        .post(
          `${window.baseUrl}dashBoard/customerRevenueByYear`,
          formdata,
          config
        )

        .then(res => res.data)
        .then(target => {
          for (; clientpie.length > 0; ) {
            clientpie.pop();
          }
          target.map(plot => {
            setclientpie(old => [
              ...old,
              {
                x: plot.customerName,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(5)) {
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(`${window.baseUrl}dashBoard/customerRevenueByYear`, null, config)

        .then(res => res.data)
        .then(target => {
          for (; clientpie.length > 0; ) {
            clientpie.pop();
          }
          target.map(plot => {
            setclientpie(old => [
              ...old,
              {
                x: plot.customerName,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(1)) {
      let formdata = new FormData();
      formdata.append(
        "salesSpocs",
        salesspocid.toString() ? salesspocid.toString() : manageremp.toString()
      );
      console.log("formdata", formdata);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };

      axios
        .post(
          `${window.baseUrl}dashBoard/customerRevenueByYear`,
          formdata,
          config
        )

        .then(res => res.data)
        .then(target => {
          for (; clientpie.length > 0; ) {
            clientpie.pop();
          }
          target.map(plot => {
            setclientpie(old => [
              ...old,
              {
                x: plot.customerName,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    }
  }

  function annualtechwise() {
    if (authority.includes(3)) {
      let salesArray = [];
      salesArray.push(salesspocid.toString());
      let formdata = new FormData();
      formdata.append("salesSpocs", salesArray);
      console.log("formdata", formdata);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/technologyRevenueByYear`,
          formdata,
          config
        )

        .then(res => res.data)
        .then(target => {
          for (; piedata.length > 0; ) {
            piedata.pop();
          }
          settechwiserevenue(target);
          target.map(plot => {
            setpiedata(old => [
              ...old,
              {
                x: plot.technology,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(5)) {
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/technologyRevenueByYear`,
          null,
          config
        )

        .then(res => res.data)
        .then(target => {
          for (; piedata.length > 0; ) {
            piedata.pop();
          }
          settechwiserevenue(target);
          target.map(plot => {
            setpiedata(old => [
              ...old,
              {
                x: plot.technology,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(1)) {
      let salesArray = [];
      salesArray.push(
        salesspocid.toString() ? salesspocid.toString() : manageremp.toString()
      );
      let formdata = new FormData();
      formdata.append("salesSpocs", salesArray);
      console.log("formdata", formdata);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/technologyRevenueByYear`,
          formdata,
          config
        )

        .then(res => res.data)
        .then(target => {
          for (; piedata.length > 0; ) {
            piedata.pop();
          }
          settechwiserevenue(target);
          target.map(plot => {
            setpiedata(old => [
              ...old,
              {
                x: plot.technology,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    }
  }

  //client quarterly
  function quarterlyclientwise(value) {
    if (authority.includes(3)) {
      let formdata = new FormData();
      formdata.append("salesSpocs", salesspocid);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/customerRevenueByQuarter?quarter=${value}`,
          formdata,
          config
        )

        .then(res => res.data)

        .then(target => {
          for (; clientpie.length > 0; ) {
            clientpie.pop();
          }
          target.map(plot => {
            setclientpie(old => [
              ...old,
              {
                x: plot.customerName,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(5)) {
      axios
        .post(
          `${window.baseUrl}dashBoard/customerRevenueByQuarter?quarter=${value}`,
          null,
          config
        )

        .then(res => res.data)
        .then(target => {
          for (; clientpie.length > 0; ) {
            clientpie.pop();
          }
          target.map(plot => {
            setclientpie(old => [
              ...old,
              {
                x: plot.customerName,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(1)) {
      let formdata = new FormData();
      formdata.append(
        "salesSpocs",
        salesspocid.toString() ? salesspocid.toString() : manageremp.toString()
      );
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/customerRevenueByQuarter?quarter=${value}`,
          formdata,
          config
        )

        .then(res => res.data)

        .then(target => {
          for (; clientpie.length > 0; ) {
            clientpie.pop();
          }
          target.map(plot => {
            setclientpie(old => [
              ...old,
              {
                x: plot.customerName,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    }
  }

  //quarterlt tech
  function quarterlytechwise(value) {
    if (authority.includes(3)) {
      let formdata = new FormData();
      formdata.append("salesSpocs", salesspocid);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };

      axios
        .post(
          `${window.baseUrl}dashBoard/technologyRevenueByQuarter?quarter=${value}`,
          formdata,
          config
        )

        .then(res => res.data)
        .then(target => {
          for (; piedata.length > 0; ) {
            piedata.pop();
          }
          settechwiserevenue(target);
          target.map(plot => {
            setpiedata(old => [
              ...old,
              {
                x: plot.technology,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(5)) {
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };

      axios
        .post(
          `${window.baseUrl}dashBoard/technologyRevenueByQuarter?quarter=${value}`,
          null,
          config
        )

        .then(res => res.data)

        .then(target => {
          for (; piedata.length > 0; ) {
            piedata.pop();
          }

          target.map(plot => {
            setpiedata(old => [
              ...old,
              {
                x: plot.technology,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(1)) {
      let formdata = new FormData();
      formdata.append(
        "salesSpocs",
        salesspocid.toString() ? salesspocid.toString() : manageremp.toString()
      );
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };

      axios
        .post(
          `${window.baseUrl}dashBoard/technologyRevenueByQuarter?quarter=${value}`,
          formdata,
          config
        )

        .then(res => res.data)
        .then(target => {
          for (; piedata.length > 0; ) {
            piedata.pop();
          }
          settechwiserevenue(target);
          target.map(plot => {
            setpiedata(old => [
              ...old,
              {
                x: plot.technology,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    }
  }

  //client halfyearly
  function halfyearlyclientwise(value) {
    if (authority.includes(3)) {
      let formdata = new FormData();
      formdata.append("salesSpocs", salesspocid);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/customerRevenueByHalfYear?halfYear=${value}`,
          formdata,
          config
        )

        .then(res => res.data)
        .then(target => {
          for (; clientpie.length > 0; ) {
            clientpie.pop();
          }
          target.map(plot => {
            setclientpie(old => [
              ...old,
              {
                x: plot.customerName,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(5)) {
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/customerRevenueByHalfYear?halfYear=${value}`,
          null,
          config
        )

        .then(res => res.data)

        .then(target => {
          for (; clientpie.length > 0; ) {
            clientpie.pop();
          }
          target.map(plot => {
            setclientpie(old => [
              ...old,
              {
                x: plot.customerName,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(1)) {
      let formdata = new FormData();
      formdata.append(
        "salesSpocs",
        salesspocid.toString() ? salesspocid.toString() : manageremp.toString()
      );
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/customerRevenueByHalfYear?halfYear=${value}`,
          formdata,
          config
        )

        .then(res => res.data)
        .then(target => {
          for (; clientpie.length > 0; ) {
            clientpie.pop();
          }
          target.map(plot => {
            setclientpie(old => [
              ...old,
              {
                x: plot.customerName,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    }
  }

  function halfyearlytechwise(value) {
    if (authority.includes(3)) {
      let formdata = new FormData();
      formdata.append("salesSpocs", salesspocid);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/technologyRevenueByHalfYear?halfYear=${value}`,
          formdata,
          config
        )

        .then(res => res.data)
        .then(target => {
          for (; piedata.length > 0; ) {
            piedata.pop();
          }
          target.map(plot => {
            setpiedata(old => [
              ...old,
              {
                x: plot.technology,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(5)) {
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/technologyRevenueByHalfYear?halfYear=${value}`,
          null,
          config
        )
        .then(res => res.data)
        .then(target => {
          for (; piedata.length > 0; ) {
            piedata.pop();
          }
          settechwiserevenue(target);
          target.map(plot => {
            setpiedata(old => [
              ...old,
              {
                x: plot.technology,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(1)) {
      let formdata = new FormData();
      formdata.append(
        "salesSpocs",
        salesspocid.toString() ? salesspocid.toString() : manageremp.toString()
      );
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/technologyRevenueByHalfYear?halfYear=${value}`,
          formdata,
          config
        )

        .then(res => res.data)
        .then(target => {
          for (; piedata.length > 0; ) {
            piedata.pop();
          }
          target.map(plot => {
            setpiedata(old => [
              ...old,
              {
                x: plot.technology,

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    }
  }

  //total Revenue

  function getSpocTargets() {
    if (authority.includes(3)) {
      let formdata = new FormData();
      formdata.append("salesSpoc", salesspocid);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(`${window.baseUrl}salesTarget/getSpocTargets`, formdata, config)
        .then(target => {
          setMonthwisetar(target.data);
          if (targets == "h1") {
            setMntargetgraph([
              { x: "Apr", y: target.data.tgtApr },
              { x: "May", y: target.data.tgtMay },
              { x: "Jun", y: target.data.tgtJun },
              { x: "Jul", y: target.data.tgtJul },
              { x: "Aug", y: target.data.tgtAug },
              { x: "Sep", y: target.data.tgtSep },
            ]);
          } else if (targets == "h2") {
            setMntargetgraph([
              { x: "Oct", y: target.data.tgtOct },
              { x: "Nov", y: target.data.tgtNov },
              { x: "Dec", y: target.data.tgtDec },
              { x: "Jan", y: target.data.tgtJan },
              { x: "Feb", y: target.data.tgtFeb },
              { x: "Mar", y: target.data.tgtMar },
            ]);
          } else if (targets == "q1") {
            setMntargetgraph([
              { x: "Apr", y: target.data.tgtApr },
              { x: "May", y: target.data.tgtMay },
              { x: "Jun", y: target.data.tgtJun },
            ]);
          } else if (targets == "q2") {
            setMntargetgraph([
              { x: "Jul", y: target.data.tgtJul },
              { x: "Aug", y: target.data.tgtAug },
              { x: "Sep", y: target.data.tgtSep },
            ]);
          } else if (targets == "q3") {
            setMntargetgraph([
              { x: "Oct", y: target.data.tgtOct },
              { x: "Nov", y: target.data.tgtNov },
              { x: "Dec", y: target.data.tgtDec },
            ]);
          } else if (targets == "q4") {
            setMntargetgraph([
              { x: "Jan", y: target.data.tgtJan },
              { x: "Feb", y: target.data.tgtFeb },
              { x: "Mar", y: target.data.tgtMar },
            ]);
          } else {
            setMntargetgraph([
              { x: "Apr", y: target.data.tgtApr },
              { x: "May", y: target.data.tgtMay },
              { x: "Jun", y: target.data.tgtJun },
              { x: "Jul", y: target.data.tgtJul },
              { x: "Aug", y: target.data.tgtAug },
              { x: "Sep", y: target.data.tgtSep },
              { x: "Oct", y: target.data.tgtOct },
              { x: "Nov", y: target.data.tgtNov },
              { x: "Dec", y: target.data.tgtDec },
              { x: "Jan", y: target.data.tgtJan },
              { x: "Feb", y: target.data.tgtFeb },
              { x: "Mar", y: target.data.tgtMar },
            ]);
          }
          console.log("target.data", mntargetgraph);
        });
      console.log("formdata", formdata);
    } else if (authority.includes(5)) {
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(`${window.baseUrl}salesTarget/getSpocTargets`, null, config)
        .then(target => {
          setMonthwisetar(target.data);
          if (targets == "h1") {
            setMntargetgraph([
              { x: "Apr", y: target.data.tgtApr },
              { x: "May", y: target.data.tgtMay },
              { x: "Jun", y: target.data.tgtJun },
              { x: "Jul", y: target.data.tgtJul },
              { x: "Aug", y: target.data.tgtAug },
              { x: "Sep", y: target.data.tgtSep },
            ]);
          } else if (targets == "h2") {
            setMntargetgraph([
              { x: "Oct", y: target.data.tgtOct },
              { x: "Nov", y: target.data.tgtNov },
              { x: "Dec", y: target.data.tgtDec },
              { x: "Jan", y: target.data.tgtJan },
              { x: "Feb", y: target.data.tgtFeb },
              { x: "Mar", y: target.data.tgtMar },
            ]);
          } else if (targets == "q1") {
            setMntargetgraph([
              { x: "Apr", y: target.data.tgtApr },
              { x: "May", y: target.data.tgtMay },
              { x: "Jun", y: target.data.tgtJun },
            ]);
          } else if (targets == "q2") {
            setMntargetgraph([
              { x: "Jul", y: target.data.tgtJul },
              { x: "Aug", y: target.data.tgtAug },
              { x: "Sep", y: target.data.tgtSep },
            ]);
          } else if (targets == "q3") {
            setMntargetgraph([
              { x: "Oct", y: target.data.tgtOct },
              { x: "Nov", y: target.data.tgtNov },
              { x: "Dec", y: target.data.tgtDec },
            ]);
          } else if (targets == "q4") {
            setMntargetgraph([
              { x: "Jan", y: target.data.tgtJan },
              { x: "Feb", y: target.data.tgtFeb },
              { x: "Mar", y: target.data.tgtMar },
            ]);
          } else {
            setMntargetgraph([
              { x: "Apr", y: target.data.tgtApr },
              { x: "May", y: target.data.tgtMay },
              { x: "Jun", y: target.data.tgtJun },
              { x: "Jul", y: target.data.tgtJul },
              { x: "Aug", y: target.data.tgtAug },
              { x: "Sep", y: target.data.tgtSep },
              { x: "Oct", y: target.data.tgtOct },
              { x: "Nov", y: target.data.tgtNov },
              { x: "Dec", y: target.data.tgtDec },
              { x: "Jan", y: target.data.tgtJan },
              { x: "Feb", y: target.data.tgtFeb },
              { x: "Mar", y: target.data.tgtMar },
            ]);
          }
          console.log("target.data", mntargetgraph);
        });
    } else if (authority.includes(1)) {
      let formdata = new FormData();
      formdata.append(
        "salesSpoc",
        salesspocid.toString() ? salesspocid.toString() : manageremp.toString()
      );
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(`${window.baseUrl}salesTarget/getSpocTargets`, formdata, config)
        .then(target => {
          setMonthwisetar(target.data);
          if (targets == "h1") {
            setMntargetgraph([
              { x: "Apr", y: target.data.tgtApr },
              { x: "May", y: target.data.tgtMay },
              { x: "Jun", y: target.data.tgtJun },
              { x: "Jul", y: target.data.tgtJul },
              { x: "Aug", y: target.data.tgtAug },
              { x: "Sep", y: target.data.tgtSep },
            ]);
          } else if (targets == "h2") {
            setMntargetgraph([
              { x: "Oct", y: target.data.tgtOct },
              { x: "Nov", y: target.data.tgtNov },
              { x: "Dec", y: target.data.tgtDec },
              { x: "Jan", y: target.data.tgtJan },
              { x: "Feb", y: target.data.tgtFeb },
              { x: "Mar", y: target.data.tgtMar },
            ]);
          } else if (targets == "q1") {
            setMntargetgraph([
              { x: "Apr", y: target.data.tgtApr },
              { x: "May", y: target.data.tgtMay },
              { x: "Jun", y: target.data.tgtJun },
            ]);
          } else if (targets == "q2") {
            setMntargetgraph([
              { x: "Jul", y: target.data.tgtJul },
              { x: "Aug", y: target.data.tgtAug },
              { x: "Sep", y: target.data.tgtSep },
            ]);
          } else if (targets == "q3") {
            setMntargetgraph([
              { x: "Oct", y: target.data.tgtOct },
              { x: "Nov", y: target.data.tgtNov },
              { x: "Dec", y: target.data.tgtDec },
            ]);
          } else if (targets == "q4") {
            setMntargetgraph([
              { x: "Jan", y: target.data.tgtJan },
              { x: "Feb", y: target.data.tgtFeb },
              { x: "Mar", y: target.data.tgtMar },
            ]);
          } else {
            setMntargetgraph([
              { x: "Apr", y: target.data.tgtApr },
              { x: "May", y: target.data.tgtMay },
              { x: "Jun", y: target.data.tgtJun },
              { x: "Jul", y: target.data.tgtJul },
              { x: "Aug", y: target.data.tgtAug },
              { x: "Sep", y: target.data.tgtSep },
              { x: "Oct", y: target.data.tgtOct },
              { x: "Nov", y: target.data.tgtNov },
              { x: "Dec", y: target.data.tgtDec },
              { x: "Jan", y: target.data.tgtJan },
              { x: "Feb", y: target.data.tgtFeb },
              { x: "Mar", y: target.data.tgtMar },
            ]);
          }
          console.log("target.data", mntargetgraph);
        });
    }
  }

  useEffect(() => {
    fetch(`${window.baseUrl}salesreports/getsalesspocReports`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }).then(result => result.json());
  }, []);

  useEffect(() => {
    if (localStorage.getItem("user_authority") != 2) {
      fetch(`${window.baseUrl}user/get/reportees`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
        .then(result => result.json())
        .then(salesSpocList => setSalesSpocList(salesSpocList));
    }
  }, []);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/");
    }
  }, []);

  const handleChange = event => {
    let value = event.target.value;
    setTargets(value);
    setperiod(value);
    console.log("Parameter:", value);
  };

  function annualtarget() {
    if (authority.includes(3)) {
      let salesArray = [];
      salesArray.push(salesspocid.toString());
      console.log(salesArray);
      let formdata = new FormData();
      formdata.append("salesSpocs", salesArray);
      console.log("formdata", formdata);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(`${window.baseUrl}dashBoard/salesTargetByYear`, formdata, config)
        .then(res => res.data)
        .then(target => {
          setannual(target);
          console.log("AnnualTarget:", target);
          setapicall("annual");
          console.log("tar", target);
        });
    } else if (authority.includes(5)) {
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(`${window.baseUrl}dashBoard/salesTargetByYear`, null, config)
        .then(res => res.data)
        .then(target => {
          setannual(target);
          console.log("AnnualTarget:", target);
          setapicall("annual");
          console.log("tar", target);
        });
    }
  }

  function salesrevenuebyyear() {
    if (authority.includes(3)) {
      let salesArray = [];
      salesArray.push(salesspocid.toString());
      console.log(salesArray);
      let formdata = new FormData();
      formdata.append("salesSpocs", salesArray);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/yearlyRevenueByMonth`,
          formdata,
          config
        )
        .then(res => res.data)
        .then(target => {
          for (; graphdata.length > 0; ) {
            graphdata.pop();
          }
          let calmonths = {
            1: "Jan",
            2: "Feb",
            3: "Mar",
            4: "Apr",
            5: "May",
            6: "Jun",
            7: "Jul",
            8: "Aug",
            9: "Sep",
            10: "Oct",
            11: "Nov",
            12: "Dec",
          };
          setannualgetrevenue(target);
          target.map(plot => {
            console.log("cl", calmonths[plot.month]);
            setgraphdata(old => [
              ...old,
              {
                x: calmonths[plot.month],

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(5)) {
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(`${window.baseUrl}dashBoard/yearlyRevenueByMonth`, null, config)
        .then(res => res.data)
        .then(target => {
          for (; graphdata.length > 0; ) {
            graphdata.pop();
          }
          let calmonths = {
            1: "Jan",
            2: "Feb",
            3: "Mar",
            4: "Apr",
            5: "May",
            6: "Jun",
            7: "Jul",
            8: "Aug",
            9: "Sep",
            10: "Oct",
            11: "Nov",
            12: "Dec",
          };
          setannualgetrevenue(target);
          target.map(plot => {
            console.log("cl", calmonths[plot.month]);
            setgraphdata(old => [
              ...old,
              {
                x: calmonths[plot.month],

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    } else if (authority.includes(1)) {
      let salesArray = [];
      salesArray.push(
        salesspocid.toString() ? salesspocid.toString() : manageremp.toString()
      );
      console.log(salesArray);
      let formdata = new FormData();
      formdata.append("salesSpocs", salesArray);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/yearlyRevenueByMonth`,
          formdata,
          config
        )
        .then(res => res.data)
        .then(target => {
          for (; graphdata.length > 0; ) {
            graphdata.pop();
          }
          let calmonths = {
            1: "Jan",
            2: "Feb",
            3: "Mar",
            4: "Apr",
            5: "May",
            6: "Jun",
            7: "Jul",
            8: "Aug",
            9: "Sep",
            10: "Oct",
            11: "Nov",
            12: "Dec",
          };
          setannualgetrevenue(target);
          target.map(plot => {
            console.log("cl", calmonths[plot.month]);
            setgraphdata(old => [
              ...old,
              {
                x: calmonths[plot.month],

                y: Number(plot.revenue),
              },
            ]);
          });
        });
    }
  }

  useEffect(() => {
    console.log("getrevenue", getquarterrevenue);
    let calmonths = {
      1: "Jan",
      2: "Feb",
      3: "Mar",
      4: "Apr",
      5: "May",
      6: "Jun",
      7: "Jul",
      8: "Aug",
      9: "Sep",
      10: "Oct",
      11: "Nov",
      12: "Dec",
    };

    console.log("print");

    if (gethalfrevenue) {
      gethalfrevenue.map(plot => {
        console.log("cl", calmonths[plot.month]);
        setgraphdata(old => [
          ...old,
          {
            x: calmonths[plot.month],

            y: Number(plot.revenue),
          },
        ]);
        console.log("grp", graphdata);
      });
    }
  }, [gethalfrevenue]);
  function halfYearlyRevenueByMonth(val) {
    if (authority.includes(3)) {
      let salesArray = [];
      salesArray.push(salesspocid.toString());
      // salesArray.push("GKT071");
      console.log(salesArray);
      let formdata = new FormData();
      formdata.append("salesSpocs", salesArray);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/halfYearlyRevenueByMonth?halfYear=${val}`,
          formdata,
          config
        )
        .then(res => res.data)
        .then(target => {
          for (; graphdata.length > 0; ) {
            graphdata.pop();
          }
          sethalfgetrevenue(target);
        });
    } else if (authority.includes(5)) {
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/halfYearlyRevenueByMonth?halfYear=${val}`,
          null,
          config
        )
        .then(res => res.data)
        .then(target => {
          for (; graphdata.length > 0; ) {
            graphdata.pop();
          }
          sethalfgetrevenue(target);
        });
    } else if (authority.includes(1)) {
      let salesArray = [];
      salesArray.push(
        salesspocid.toString() ? salesspocid.toString() : manageremp.toString()
      );
      console.log(salesArray);
      let formdata = new FormData();
      formdata.append("salesSpocs", salesArray);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/halfYearlyRevenueByMonth?halfYear=${val}`,
          formdata,
          config
        )
        .then(res => res.data)
        .then(target => {
          for (; graphdata.length > 0; ) {
            graphdata.pop();
          }
          sethalfgetrevenue(target);
        });
    }
  }

  useEffect(() => {
    console.log("getrevenue", getquarterrevenue);
    let calmonths = {
      1: "Jan",
      2: "Feb",
      3: "Mar",
      4: "Apr",
      5: "May",
      6: "Jun",
      7: "Jul",
      8: "Aug",
      9: "Sep",
      10: "Oct",
      11: "Nov",
      12: "Dec",
    };

    console.log("print");

    if (getquarterrevenue) {
      getquarterrevenue.map(plot => {
        console.log("cl", calmonths[plot.month]);
        setgraphdata(old => [
          ...old,
          {
            x: calmonths[plot.month],

            y: Number(plot.revenue),
          },
        ]);
        console.log("grp", graphdata);
      });
    }
  }, [getquarterrevenue]);

  function quarterlyRevenueByMonth(val) {
    if (authority.includes(3)) {
      let salesArray = [];
      // salesArray.push(salesspocid.toString());
      salesArray.push(
        salesspocid.toString() ? salesspocid.toString() : manageremp.toString()
      );
      console.log(salesArray);
      let formdata = new FormData();
      formdata.append("salesSpocs", salesArray);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/quarterlyRevenueByMonth?quarter=${val}`,
          formdata,
          config
        )
        .then(res => res.data)
        .then(target => {
          for (; graphdata.length > 0; ) {
            graphdata.pop();
          }
          setquartergetrevenue(target);
        });
    } else if (authority.includes(5)) {
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/quarterlyRevenueByMonth?quarter=${val}`,
          null,
          config
        )
        .then(res => res.data)
        .then(target => {
          for (; graphdata.length > 0; ) {
            graphdata.pop();
          }
          setquartergetrevenue(target);
        });
    } else if (authority.includes(1)) {
      let salesArray = [];
      salesArray.push(
        salesspocid.toString() ? salesspocid.toString() : manageremp.toString()
      );

      console.log(salesArray);
      let formdata = new FormData();
      formdata.append("salesSpocs", salesArray);
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      axios
        .post(
          `${window.baseUrl}dashBoard/quarterlyRevenueByMonth?quarter=${val}`,
          formdata,
          config
        )
        .then(res => res.data)
        .then(target => {
          for (; graphdata.length > 0; ) {
            graphdata.pop();
          }
          setquartergetrevenue(target);
        });
    }
  }
  console.log("Revenue", graphdata);
  function selectchange(e) {
    console.log(roleId);
    let selectedManagerIndex = e.target.options.selectedIndex - 1;
    setmanagerid(selectedManagerIndex);
    setmanageremp(Manager[e.target.options.selectedIndex - 1].employeeId);
    setselchange(true);
    console.log("event", selectedManagerIndex);
    console.log("manager", Manager);
    axios
      .get(
        `${window.baseUrl}user/get/reporteesfrom?employeeId=${
          Manager[e.target.options.selectedIndex - 1].employeeId
        }`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      )
      .then(result => {
        console.log(result.data);
        setSalesSpocList(result.data);
        console.log("rowdata", salesSpocList);
        result.json();
      });

    console.log("rowdata", setSalesSpocList);
  }

  const saleschange = e => {
    console.log(e.target.value);
    setSalesSpocId(e.target.value);
    axios
      .get(
        `${window.baseUrl}salesreports/getsaleswithoutdateReports?salesspoc=${e.target.value}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      )
      .then(result => {
        console.log(result);
      });
  };
  const apply = event => {
    console.log("Parameter:", targets);
    console.log("Parametertarget:", sumT);
    console.log("Parameterrevenue", sumR);

    if (
      targets === "q1" ||
      targets === "q2" ||
      targets === "q3" ||
      targets === "q4"
    ) {
      quarterlyRevenueByMonth(targets);
      quarterlyclientwise(targets);
      quarterlytechwise(targets);
      getSpocTargets();
    } else if (targets === "h1" || targets === "h2") {
      halfYearlyRevenueByMonth(targets);
      halfyearlyclientwise(targets);
      getSpocTargets();
      halfyearlytechwise(targets);
    } else if (targets == "annual") {
      annualclientwise();
      salesrevenuebyyear(targets);
      annualtechwise();
      getSpocTargets();
      annualtarget();
    }
  };

  const getData = percent => {
    console.log("per", percent);
    return [
      { x: 1, y: percent },
      { x: 2, y: 100 - percent },
    ];
  };
  console.log("graphnew", graphdata);
  return (
    <div>
      <SageNMenu />
      <div>
        <div className="row ">
          <div className="col-md mt-3">
            <h4>Sales Report</h4>
          </div>

          <div class="col mt-3">
            <select class="form-select" onChange={handleChange} value={targets}>
              <option value="Select">--Select--</option>
              <option value="h1">Half yearly H1</option>
              <option value="h2">Half yearly H2</option>
              <option value="q1">Quarterly Q1</option>
              <option value="q2">Quarterly Q2 </option>
              <option value="q3">Quarterly Q3</option>
              <option value="q4">Quarterly Q4</option>
              <option value="annual">Annual </option>
            </select>
          </div>
          <div className="col-md mt-3">
            <div className="input-group">
              {roleId == 1 ? (
                <select
                  className="form-select"
                  style={{ position: "static" }}
                  onChange={e => selectchange(e)}
                >
                  <option label="--Select Manager--"></option>
                  {Manager.map(lead => (
                    <option value={lead.employeeId}>{lead.userName}</option>
                  ))}
                </select>
              ) : null}
            </div>
          </div>
          <div className="col-md mt-3">
            <div className="input-group">
              {roleId.includes(3) || roleId.includes(1) ? (
                <select
                  className="form-select"
                  style={{ position: "static" }}
                  onChange={e => saleschange(e)}
                >
                  <option label="--Select SalesSpoc--"></option>
                  {salesSpocList.map(lead => (
                    <option value={lead.employeeId}>{lead.userName}</option>
                  ))}
                </select>
              ) : null}
            </div>
          </div>

          <div class="col-md-4 mt-3">
            <button type="button" class="btn btn-primary" onClick={apply}>
              Get Data
            </button>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row mt-3 col-gapps">
          <div className="col-md-8 shadow-lg bg-body rounded-4">
            <div className="col mt-3">
              <h5>Target</h5>
              {/* {apicall === "annual"
                ? "Annual Target"
                : apicall === "halfyearly"
                ? "Halfyearly Target"
                : "Quarterly target"} */}
            </div>
            <h3>{"₹" + sumT.toLocaleString("en-IN")}</h3>
            <div className="col-md">
              <VictoryChart
                minDomain={-1}
                width={900}
                height={300}
                containerComponent={<VictoryVoronoiContainer />}
              >
                <VictoryLegend
                  x={650}
                  y={1}
                  title="Legend"
                  centerTitle
                  orientation="horizontal"
                  gutter={20}
                  style={{
                    border: { stroke: "black" },
                    title: { fontSize: 20 },
                  }}
                  data={[
                    { name: "Target", symbol: { fill: "rgb(196, 58, 49)" } },
                    { name: "Revenue", symbol: { fill: "rgb(82, 82, 82)" } },
                  ]}
                />
                <VictoryGroup
                  color="#c43a31"
                  labels={({ datum }) => `Target: ${datum.y}`}
                  labelComponent={<VictoryTooltip style={{ fontSize: 10 }} />}
                  data={mntargetgraph}
                >
                  <VictoryLine />
                  <VictoryScatter size={({ active }) => (active ? 8 : 3)} />
                </VictoryGroup>
                <VictoryGroup
                  labels={({ datum }) => `Revenue: ${datum.y}`}
                  labelComponent={<VictoryTooltip style={{ fontSize: 10 }} />}
                  data={graphdata}
                >
                  <VictoryLine />
                  <VictoryScatter size={({ active }) => (active ? 8 : 3)} />
                </VictoryGroup>
              </VictoryChart>
            </div>
          </div>
          <div className="col-md-3 shadow-lg bg-body rounded-4">
            <h5 className="col mt-3">Remaining target</h5>

            <h5 className="col mt-4">
              {sumR > sumT
                ? "Revenue is more than target"
                : "₹" + sumRT.toLocaleString("en-IN")}
            </h5>
            <div>
              <svg viewBox="0 0 400 400" width="100%" height="100%">
                <VictoryPie
                  standalone={false}
                  animate={{ duration: 1000 }}
                  width={400}
                  height={400}
                  data={progresspercent.data}
                  innerRadius={120}
                  cornerRadius={25}
                  labels={() => null}
                  style={{
                    data: {
                      fill: ({ datum }) => {
                        const color = datum.y > 30 ? "red" : "green";
                        return datum.x === 1 ? color : "transparent";
                      },
                    },
                  }}
                />
                <VictoryAnimation duration={1000} data={progresspercent}>
                  {newProps => {
                    return (
                      <VictoryLabel
                        textAnchor="middle"
                        verticalAnchor="middle"
                        x={200}
                        y={200}
                        text={`${Math.round(newProps.percent)}%`}
                        style={{ fontSize: 45 }}
                      />
                    );
                  }}
                </VictoryAnimation>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row mt-4 col-gapps">
          <div className="col-md-6 shadow-lg bg-body rounded-4">
            <h5 style={{ marginTop: 7 + "px" }}>Client wise</h5>
            <div style={{ marginTop: 10 + "px" }}>
              <VictoryPie
                labels={({ datum }) => ["₹" + datum.y, datum.x]}
                colorScale={["Orange", "pink", "blue", "cyan", "navsy"]}
                height={390}
                width={670}
                padAngle={2}
                labelRadius={150}
                innerRadius={100}
                data={clientpie}
              />
            </div>
          </div>
          <div className="col-md-5 shadow-lg bg-body rounded-4">
            <h5 style={{ marginTop: 7 + "px" }}>Tech Wise</h5>
            <div>
              <VictoryPie
                labels={({ datum }) => ["₹" + datum.y, datum.x]}
                colorScale={[
                  "tomato",
                  "blue",
                  "gold",
                  "cyan",
                  "navy",
                  "red",
                  "yellow",
                ]}
                height={250}
                labelRadius={82}
                data={piedata}
                angle={360}
                labelPlacement="parallel"
                labelComponent={<VictoryLabel style={{ fontSize: "10px" }} />}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
