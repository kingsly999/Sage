import React, {

  useState,

  useRef,

  useEffect,

  useMemo,

  useCallback,

} from "react";

import DatePicker from "react-datepicker";

import "./sales.css";

import { BsDownload } from "react-icons/bs";

import SageNMenu from "../../Component/sageNMenu/sageMenu";

import personFilter from "./personFilter";

import "react-datepicker/dist/react-datepicker.css";

import "react-date-range/dist/styles.css";

import { AgGridReact } from "ag-grid-react"; // the AG Grid React Component

import "ag-grid-community/styles/ag-grid.css"; // Core grid CSS, always needed

import "ag-grid-community/styles/ag-theme-alpine.css"; // Optional theme CSS

import axios from "axios";

import format from "date-fns/format";




const GridExamples = () => {

  //window.baseUrl = `http://localhost:8082/gktsage/`;

  const gridRef = useRef();

  const [rowData, setRowData] = useState(); // Set rowData to Array of Objects, one Object per Row

  const [salesSpocList, setSalesSpocList] = useState([]); // Set rowData to Array of Objects, one Object per Row

  const [managerid, setmanagerid] = useState();

  const [salesspocid, setSalesSpocId] = useState("");

  const [salesspoc, setSalesSpoc] = useState([]);

  const [Manager, setManager] = useState([]);

  const [showdata, setshowdata] = useState("");

  const [Managerss, setManagerss] = useState("");

  const [dateRange, setDateRange] = useState([null, null]);

  const [startDate, endDate] = dateRange;

  const [fltrStartDate, setFltrStartDate] = useState(null);

  const [fltrEndDate, setFltrEndDate] = useState(null);

  const [selchange, setselchange] = useState(false);

  const roleId = localStorage.getItem("user_authority");

  console.log("roleId", roleId);

  const userid = localStorage.getItem("user_id");

  console.log("user id", userid);

  const [columnDefs, setColumnDefs] = useState([

    // using default ColDe

    { field: "salesSpocId", hide: "true" },

    { field: "salesSpocName", filter: personFilter },

    { field: "customerName" },

    { field: "participantsCount", filter: "agNumberColumnFilter" },

    // { field: "reqId" },

    { field: "reqSqnNumber" },

    { field: "trainerName" },

    { field: "trainingDays" },

    { field: "poValue" },

    { field: "totalExpense" },

  ]);




  const onBtnExport = useCallback(() => {

    gridRef.current.api.exportDataAsCsv();

  }, []);




  const onBtnget = () => {

    setRowData(showdata);

    console.log(showdata);

    console.log("hello");

  };

  const defaultColDef = useMemo(() => ({

    sortable: true,

  }));




  const selectchange = e => {

    console.log(roleId);

    let selectedManagerIndex = e.target.options.selectedIndex - 1;

    setmanagerid(selectedManagerIndex);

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

  };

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

        setshowdata(result.data);

      });

  };




  // Example of consuming Grid Event

  const cellClickedListener = useCallback(event => {

    console.log("cellClicked", event);

  }, []);




  // Example load data from sever

  useEffect(() => {

    fetch(`${window.baseUrl}salesreports/getReports`, {

      headers: {

        Authorization: `Bearer ${localStorage.getItem("token")}`,

      },

    }).then(result => result.json());

    // .then(rowData => setRowData(rowData));

  }, []);




  useEffect(() => {

    fetch(`${window.baseUrl}salesreports/getsalesspocReports`, {

      headers: {

        Authorization: `Bearer ${localStorage.getItem("token")}`,

      },

    })

      .then(result => result.json())

      .then(rowData => setRowData(rowData));

  }, []);




  useEffect(() => {

    fetch(`${window.baseUrl}user/get/reportees`, {

      headers: {

        Authorization: `Bearer ${localStorage.getItem("token")}`,

      },

    })

      .then(result => result.json())

      .then(salesSpocList => setSalesSpocList(salesSpocList));

  }, []);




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




  const change = async update => {

    let fltrDts = [null, null];

    const [start, end] = update;

    console.log(format(start, "dd/MM/yyyy"));

    console.log("after assign");

    if (start != null) {

      fltrDts[0] = format(start, "yyyy/MM/dd");

    }

    if (end != null) {

      fltrDts[1] = format(end, "yyyy/MM/dd");

    }

    console.log(fltrDts);

    setDateRange(update);

    const config = {

      headers: {

        Authorization: `Bearer ${localStorage.getItem("token")}`,

      },

    };

    if (fltrDts[0] != null && fltrDts[1] != null) {

      alert("done " + fltrDts);




      let qryJson = {};

      qryJson.dates = fltrDts;

      let form = new FormData();

      form.append("dates", fltrDts);

      if (salesspocid == "") {

        await axios

          .post(

            `${window.baseUrl}salesreports/getParticularReportswithid?SalesSpoc=${userid}`,

            form,

            config

          )

          .then(res => {

            setshowdata(res.data);

            console.log(res.data);

            console.log("show", showdata);

          });

      } else {

        await axios

          .post(

            `${window.baseUrl}salesreports/getParticularReportswithid?SalesSpoc=${salesspocid}`,

            form,

            config

          )

          .then(res => {

            setshowdata(res.data);

            console.log(res.data);

            console.log("show", showdata);

          });

      }

    }

  };




  return (

    <div>

      <SageNMenu />

      <div className="container-fluid">

        <div className="row mt-3">

          <div className="col-md-3 mt-3 rs">

            <h4>Sales Report Download</h4>

          </div>

        </div>

        <div className="row">

          <div className=" col-md-9">

            <div className="row">

              <div className="col-sm-6 col-md-4 mt-1">

                <div className="input-group">

                  {/* <span className="col-5 input-group-text"> Sales Manager</span> */}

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

              <div className="col-sm-6 col-md-4 mt-1">

                <div className="input-group">

                  {/* <span className="col-5 input-group-text">Sales Spoc</span> */}

                  {roleId == 3 || roleId == 1 ? (

                    <select

                      className="form-select"

                      style={{ position: "static" }}

                      onChange={e => saleschange(e)}

                    >

                      <option label="--Select SalesSpoc--"></option>

                      {salesSpocList.map(lead => (

                        <option

                          // onClick={event => handleClick(event, lead)}

                          value={lead.employeeId}

                        >

                          {lead.userName}

                        </option>

                      ))}

                    </select>

                  ) : null}

                </div>

              </div>

              <div className="col-md-4 mt-2">

                <div className="row">

                  <DatePicker

                    className="form-control"

                    placeholderText="date range"

                    selectsRange={true}

                    startDate={startDate}

                    endDate={endDate}

                    dateFormat="dd/MM/yyyy"

                    locale="en-IN"

                    onChange={update => {

                      console.log("update", update);

                      change(update);

                    }}

                    withPortal

                  />

                </div>

              </div>

            </div>

          </div>

          <div className="col-md-3">

            <div className="row">

              <div className="col mt-1">

                <button

                  type="button"

                  class="btn btn-primary"

                  onClick={onBtnget}

                >

                  Get Data

                </button>

              </div>

              <div className="col mt-1">

                <button

                  type="button"

                  class="btn btn-primary"

                  onClick={onBtnExport}

                  filename={"exportdata.csv"}

                >

                  Download <BsDownload />

                </button>

              </div>

            </div>

          </div>

        </div>

        {/* On div wrapping Grid a) specify theme CSS Class Class and b) sets Grid size */}

        <div className="ag-theme-alpine" style={{ width: 1250, height: 660 }}>

          <AgGridReact

            ref={gridRef} // Ref for accessing Grid's API

            rowData={rowData} // Row Data for Rows

            columnDefs={columnDefs} // Column Defs for Columns

            defaultColDef={defaultColDef} // Default Column Properties

            animateRows={true} // Optional - set to 'true' to have rows animate when sorted

            rowSelection="multiple" // Options - allows click selection of rows

            onCellClicked={cellClickedListener} // Optional - registering for Grid Event

          />

        </div>

      </div>

    </div>

  );

};




export default GridExamples;