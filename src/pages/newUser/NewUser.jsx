

// // 20-06-2023 user creation changes

import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import SageMenu from "../../Component/sageNMenu/sageMenu";
import { toast } from "react-toastify";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Switch from "@mui/material/Switch";
import { styled } from "@mui/material/styles";
import { MultiSelect } from "react-multi-select-component";


const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 40,
  height: 16,
  padding: 0,
  display: "flex",
  "&:active": {
    "& .MuiSwitch-thumb": {
      width: 15,
    },
    "& .MuiSwitch-switchBase.Mui-checked": {
      transform: "translateX(9px)",
    },
  },
  "& .MuiSwitch-switchBase": {
    padding: 2,
    "&.Mui-checked": {
      transform: "translateX(23px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: theme.palette.mode === "dark" ? "#177ddc" : "#1890ff",
      },
    },
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "0 2px 4px 0 rgb(0 35 11 / 20%)",
    width: 12,
    height: 12,
    borderRadius: 6,
    transition: theme.transitions.create(["width"], {
      duration: 200,
    }),
  },
  "& .MuiSwitch-track": {
    borderRadius: 16 / 2,

    opacity: 1,

    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(255,255,255,.35)"
        : "rgba(0,0,0,.25)",

    boxSizing: "border-box",
  },
}));

export default function NewUser() {
  const navigate = useNavigate();
  const [password, setPassword] = useState(null);
  const [exit_date, setExit_date] = useState("");
  const [comp, setcompany] = useState([]);
  const [role, setrole] = useState([]);
  const [reportingToo, setreportingToo] = useState([]);
  const [usrrole, setUsrrole] = useState([]);
  const [uname, setUname] = useState("");
  const [EMLdomain, setemldomain] = useState([]);
  const [idename, setidename] = useState("");
  const [mobileNo, setmobileNo] = useState("");
  const [email1, setemail1] = useState("");
  const [Role, setRole] = useState("");
  const [department1, setdepartment1] = useState("");
  const [designation1, setdesignation1] = useState("");
  const [userid, setUserid] = useState("");
  const [companies1, setcompanies1] = useState("");
  const [reportingToName, setreportingToName] = useState("");
  const [reportingTo, setreportingTo] = useState("");
  const [location1, setlocation1] = useState("");
  const [dateofBirth, setdateofBirth] = useState("");
  const [joiningDate, setjoiningDate] = useState("");
  const [updbtn, setupdbtn] = useState("");
  const [status, setStatus] = useState(true);
  const [userReportingTo, setUserReportingTo] = useState("");
  const [check, Setcheck] = useState(false);
  const [usercheck, setusercheck] = useState(false);
  const user_authority = localStorage.getItem("user_authority");
  useEffect(() => {
    fetch(`${window.baseUrl}role/getRole`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(records => {
        setrole(records);
      });
  }, []);

  useEffect(() => {
    fetch(`${window.baseUrl}utility/get/company`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(records => {
        setcompany(records);
      });
  }, []);

  useEffect(() => {
    fetch(`${window.baseUrl}utility/get/EMLDOMAIN`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(records => {
        const mappedDomainArray = records.map(item => item.value);
        setemldomain(mappedDomainArray);
        console.log("domainvalues", mappedDomainArray);
      });
  }, []);

  useEffect(() => {
    fetch(`${window.baseUrl}user/get/Allroles`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(records => {
        setreportingToo(records);
      });
  }, []);

  useEffect(() => {
    console.log("windowsss", window.id);
    if (window.id) {
      axios
        .get(`${window.baseUrl}user/get/${window.id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
        .then(res => {
          setupdbtn("show");
          console.log("data", res.data);
          console.log("window", window.id);
          window.id = localStorage.removeItem("empid");
          setUserid(res.data.employeeId);
          setidename(res.data.identityName);
          if (user_authority.length === 1 && user_authority.includes(2)) {
            setusercheck(false);
          } else {
            setusercheck(true);
          }
          Setcheck(true);
          setUname(res.data.userName);
          setemail1(res.data.email);
          setmobileNo(res.data.mobileNo);
          setdepartment1(res.data.department);
          setdesignation1(res.data.designation);
          setcompanies1(res.data.companies);
          setreportingTo(res.data.reportingTo);
          setreportingToName(res.data.reportingToName);
          setUserReportingTo(
            res.data.reportingTo + "-" + res.data.reportingToName
          );
          setlocation1(res.data.location);
          setjoiningDate(res.data.joiningDate);
          setdateofBirth(res.data.dateOfBirth);
          setStatus(res.data.status == "Active" ? true : false);
          let usrAsgndRoles = [];
          res.data.userRoles.map(i => {
            usrAsgndRoles.push(i.roleCode);
          });
          setUsrrole(usrAsgndRoles);
          console.log(res.data.userRoles[0].roleCode);
        });
    }
  });

  // function handleChange(selectedList) {
  //   debugger;
  //   setUsrrole(selectedList);
  // }

  let handleChange = event => {
    let value = Array.from(
      event.target.selectedOptions,
      option => option.value
    );
    setUsrrole(value);
    console.log("user", usrrole);
  };

  // let handleChange = event => {
  //   let value = Array.from(
  //     event.target.selectedOptions,
  //     option => option.value
  //   );
  //   setUsrrole(value);
  //   console.log("user", usrrole);
  // };

  let handleChange1 = event => {
    console.log("user comapnies");
    console.log(event.target.value);
    setcompanies1(event.target.value);
  };

  function emailvalid(event) {
    console.log(event.target.value);
    setemail1(event.target.value);
  }
  function isValidPhone(mobileNo) {
    return /^\d{10}$/.test(mobileNo);
  }

  //Update 
  const handleupdate = async e => {
    const id = toast.loading("Please wait...", {});
    let formdata = new FormData();
    console.log("employeeId", userid);
    formdata.append("employee_id", userid);
    if (usrrole.includes("Sales Manager") || usrrole.includes("Sales Spoc")) {
      if (idename !== "") {
        axios
          .post(
            `${window.baseUrl}user/get/validateSalesUserIdentity?identityName=${idename}`,
            formdata,
            {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
            }
          )
          .then(async res => {
            debugger;
            if (res.status === 200) {
              let data = JSON.stringify({
                employeeId: userid,
                userName: uname,
                identityName: idename,
                designation: designation1,
                reportingTo: userReportingTo.split("-")[0],
                reportingToName: userReportingTo.split("-")[1],
                mobileNo: mobileNo,
                dateOfBirth: dateofBirth,
                email: email1,
                userCompanies: companies1,
                location: location1,
                joiningDate: joiningDate,
                exitDate: exit_date,
                department: department1,
                userRoles: usrrole,
                password: password,
                status : status ? "Active" : "InActive"
              });

              try {
                const config = {
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                  },
                };

                let emlDmnVlu = email1.substring(email1.indexOf("@") + 1);
                if (EMLdomain.includes(emlDmnVlu)) {
                  console.log("value2", EMLdomain[0].value);
                  let res = await axios.post(
                    `${window.baseUrl}user/updateUser`,
                    data,
                    config
                  );

                  if (res.status === 200) {
                    toast.update(id, {
                      render: "User Updated Successfully",
                      type: "success",
                      isLoading: false,
                      autoClose: true,
                      closeButton: true,
                      theme: "colored",
                    });
                    navigate("/userlist");
                  } else {
                    toast.update(id, {
                      render: "Error while updating User !",
                      type: "error",
                      isLoading: false,
                      autoClose: true,
                      closeButton: true,
                      theme: "colored",
                    });
                  }
                } else {
                  toast.update(id, {
                    render: "Email Domain does not exist",
                    type: "error",
                    isLoading: false,
                    autoClose: true,
                    closeButton: true,
                    theme: "colored",
                    progress: undefined,
                  });
                }
              } catch (err) {
                toast.update(id, {
                  render: err.response.data.message,
                  type: "error",
                  isLoading: false,
                  autoClose: true,
                  closeButton: true,
                  theme: "colored",
                });
              }
            }
          })

          .catch(error => {
            if (error.response.status === 409) {
              toast.update(id, {
                render: idename.toUpperCase() + " is already assigned ",
                type: "alert",
                isLoading: false,
                autoClose: true,
                closeButton: true,
              });
            }
          });
      } else if (!idename) {
        toast.update(id, {
          render: "Please Enter the Identity Name",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      }
    } else if (!userid) {
      toast.update(id, {
        render: "Employee Id field is mandatory",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    } else if (!uname) {
      toast.update(id, {
        render: "Employee Name field is mandatory",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    } else if (!companies1) {
      toast.update(id, {
        render: "Company field is mandatory",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    } else if (!mobileNo) {
      toast.update(id, {
        render: "Phone number field is mandatory",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    } else if (!isValidPhone(mobileNo)) {
      toast.update(id, {
        render: "Enter valid Phone number",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    } else {
      let data = JSON.stringify({
        employeeId: userid,
        userName: uname,
        identityName: idename,
        designation: designation1,
        reportingTo: userReportingTo.split("-")[0],
        reportingToName: userReportingTo.split("-")[1],
        mobileNo: mobileNo,
        dateOfBirth: dateofBirth,
        email: email1,
        userCompanies: companies1,
        location: location1,
        joiningDate: joiningDate,
        exitDate: exit_date,
        department: department1,
        userRoles: usrrole,
        password: password,
        status : status ? "Active" : "InActive"
      });

      try {
        const config = {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
        let emlDmnVlu = email1.substring(email1.indexOf("@") + 1);
        if (EMLdomain.includes(emlDmnVlu)) {
          console.log("value2", EMLdomain[0].value);
          let res = await axios.post(
            `${window.baseUrl}user/updateUser`,
            data,
            config
          );

          if (res.status === 200) {
            toast.update(id, {
              render: "User Updated Successfully",
              type: "success",
              isLoading: false,
              autoClose: true,
              closeButton: true,
              theme: "colored",
            });

            navigate("/userlist");
          } else if (mobileNo.trim() === "") {
            toast.update(id, {
              render: "Phone number field is mandatory",
              type: "error",
              isLoading: false,
              autoClose: true,
              closeButton: true,
              theme: "colored",
            });
          } else if (!isValidPhone(mobileNo)) {
            toast.update(id, {
              render: "Enter valid Phone number",
              type: "error",
              isLoading: false,
              autoClose: true,
              closeButton: true,
              theme: "colored",
            });
          } else {
            toast.update(id, {
              render: "Error while Updating User !",
              type: "error",
              isLoading: false,
              autoClose: true,
              closeButton: true,
              theme: "colored",
            });
          }
        } else {
          toast.update(id, {
            render: "Email Domain does not exist",
            type: "error",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
            progress: undefined,
          });
        }
      } catch (err) {
        toast.update(id, {
          render: err.response.data.message,
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      }
    }
  };


  //save 
  const handleSubmit = async e => {
    const id = toast.loading("Please wait...", {});
    if (usrrole.includes("Sales Manager") || usrrole.includes("Sales Spoc")) {
      if (idename !== "") {
        axios
          .post(`${window.baseUrl}user/get/verify?identityName=${idename}`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          })

          .then(async res => {
            if (res.status === 200) {
              let data = JSON.stringify({
                employeeId: userid,
                userName: uname,
                identityName: idename,
                designation: designation1,
                reportingTo: userReportingTo.split("-")[0],
                reportingToName: userReportingTo.split("-")[1],
                mobileNo: mobileNo,
                dateOfBirth: dateofBirth,
                email: email1,
                userCompanies: companies1,
                location: location1,
                joiningDate: joiningDate,
                exitDate: exit_date,
                department: department1,
                userRoles: usrrole,
                password: password,
              });
              try {
                const config = {
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                  },
                };
                let emlDmnVlu = email1.substring(email1.indexOf("@") + 1);
                if (EMLdomain.includes(emlDmnVlu)) {
                  console.log("value2", EMLdomain[0].value);
                  let res = await axios.post(
                    `${window.baseUrl}user/registerUser`,
                    data,
                    config
                  );
                  if (res.status === 200) {
                    toast.update(id, {
                      render: "User Created Successfully",
                      type: "success",
                      isLoading: false,
                      autoClose: true,
                      closeButton: true,
                      theme: "colored",
                    });
                    navigate("/userlist");
                  } else {
                    toast.update(id, {
                      render: "Error while creating User !",
                      type: "error",
                      isLoading: false,
                      autoClose: true,
                      closeButton: true,
                      theme: "colored",
                    });
                  }
                } else {
                  toast.update(id, {
                    render: "Email Domain does not exist",
                    type: "error",
                    isLoading: false,
                    autoClose: true,
                    closeButton: true,
                    theme: "colored",
                    progress: undefined,
                  });
                }
              } catch (err) {
                toast.update(id, {
                  render: err.response.data.message,
                  type: "error",
                  isLoading: false,
                  autoClose: true,
                  closeButton: true,
                  theme: "colored",
                });
              }
            }
          })
          .catch(error => {
            if (error.response.status === 409) {
              toast.update(id, {
                render: "Identity name "+idename.toUpperCase() + " is already assigned ",
                type: "alert",
                isLoading: false,
                autoClose: true,
                closeButton: true,
              });
            }
          });
      } else if (idename === "") {
        toast.update(id, {
          render: "Please Enter the Identity Name",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      }
    } else if (!userid || userid.trim() === "") {
      toast.update(id, {
        render: "Employee Id field is mandatory",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    } else if (!uname || uname.trim() === "") {
      toast.update(id, {
        render: "Employee Name field is mandatory",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    } else if (!companies1 || companies1.trim() === "") {
      toast.update(id, {
        render: "Company field is mandatory",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    } else if (!email1 || email1.trim() === "") {
      toast.update(id, {
        render: "Email field is mandatory",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    } else if (mobileNo.trim() === "") {
      toast.update(id, {
        render: "Phone number field is mandatory",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    } else if (!isValidPhone(mobileNo)) {
      toast.update(id, {
        render: "Enter valid Phone number",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    } else if (!password || password.trim() === "") {
      toast.update(id, {
        render: "Password field is mandatory",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    } else {
      let data = JSON.stringify({
        employeeId: userid,
        userName: uname,
        identityName: idename,
        designation: designation1,
        reportingTo: userReportingTo.split("-")[0],
        reportingToName: userReportingTo.split("-")[1],
        mobileNo: mobileNo,
        dateOfBirth: dateofBirth,
        email: email1,
        userCompanies: companies1,
        location: location1,
        joiningDate: joiningDate,
        exitDate: exit_date,
        department: department1,
        userRoles: usrrole,
        password: password,
      });
      try {
        const config = {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
        let emlDmnVlu = email1.substring(email1.indexOf("@") + 1);
        if (EMLdomain.includes(emlDmnVlu)) {
          console.log("value2", EMLdomain[0].value);
          let res = await axios.post(
            `${window.baseUrl}user/registerUser`,
            data,
            config
          );
          if (res.status === 200) {
            toast.update(id, {
              render: "User Created Successfully",
              type: "success",
              isLoading: false,
              autoClose: true,
              closeButton: true,
              theme: "colored",
            });
            navigate("/userlist");
          } else {
            toast.update(id, {
              render: "Error while creating User !",
              type: "error",
              isLoading: false,
              autoClose: true,
              closeButton: true,
              theme: "colored",
            });
          }
        } else {
          console.log("value", email1.includes(EMLdomain[0].value));
          console.log("value", email1.includes(EMLdomain[1].value));
          console.log("value", email1.includes(EMLdomain[2].value));
          toast.update(id, {
            render: "Email Domain does not exist",
            type: "error",
            isLoading: false, 
            autoClose: true,
            closeButton: true,
            theme: "colored",
            progress: undefined,
          });
        }
      } catch (err) {
        toast.update(id, {
          render: err.response.data.message,
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      }
    }
  };

  return (
    <div>
      {/* <SageMenu /> */}
      <div>
        <div className="container-fluid shadow-sm border bg-body rounded-3">
          <div className="row mt-3 shadow-lg3 p-2 rounded-4 ">
            <h3>User Creation</h3>
            <div className="row mt-4">
              <div className="col-sm-12 col-md-4 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">
                    Employee ID<span style={{ color: "red" }}>*</span>
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="text"
                    required
                    placeholder="GKTXXX"
                    readOnly={check}
                    value={userid}
                    onChange={e => setUserid(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-sm-12 col-md-4 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">
                    Employee Name<span style={{ color: "red" }}>*</span>
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    value={uname}
                    required
                    type="text"
                    onChange={e => setUname(e.target.value)}
                  />

                  <div>
                    {usrrole.includes("Sales Manager") ||
                    usrrole.includes("Sales Spoc") ? (
                      <div class="input-group-text" id="btnGroupAddon2">
                        <input
                          style={{ width: "40px" }}
                          value={idename}
                          maxLength={3}
                          type="text"
                          onChange={e => setidename(e.target.value)}
                        />
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="col-sm-12 col-md-4 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5  input-group-text">
                    Company<span style={{ color: "red" }}>*</span>
                  </span>
                  <select
                    class="form-select"
                    aria-label="Default select example"
                    value={companies1}
                    required
                    name="active"
                    id="active"
                    onChange={handleChange1}
                  >
                    <option></option>
                    {comp.map(lead => (
                      <option value={lead.value}>{lead.value}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="row mt-2">
              <div className="col-sm-12 col-md-4 mt-1">
                <div className=" input-group ">
                  <span className="col col-sm-2 col-md-5  input-group-text  ">
                    Reporting to
                  </span>
                  <select
                    class="form-select"
                    aria-label="Default select example"
                    type="text"
                    value={userReportingTo}
                    onChange={e => setUserReportingTo(e.target.value)}
                  >
                    <option></option>
                    {reportingToo.map(lead => (
                      <option value={[lead.employeeId] + "-" + [lead.userName]}>
                        {[lead.employeeId]}

                        {"-"}

                        {[lead.userName]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="col-sm-12 col-md-4 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5  input-group-text">
                    Email<span style={{ color: "red" }}>*</span>
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="email"
                    required
                    value={email1}
                    onChange={emailvalid}
                  />
                </div>
              </div>

              <div className="col-sm-12 col-md-4 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5  input-group-text">
                    Phone<span style={{ color: "red" }}>*</span>
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="tel"
                    minLength={10}
                    maxLength={10}
                    value={mobileNo}
                    onChange={e => setmobileNo(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="row mt-2">
              <div className="col-sm-12 col-md-4 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5  input-group-text">
                    User Role <br></br>
                    (Click Ctrl +, Select)
                  </span>
                  <select
                    class="form-select"
                    aria-label="Default select example"
                    multiple={true}
                    value={usrrole}
                    onChange={handleChange}
                  >
                    {role.map(lead => (
                      <option value={lead.roleCode}> {lead.roleCode}</option>
                    ))}
                  </select>

                  {/* <MultiSelect
                  className="form-select"
                    options={role}
                    value={usrrole}
                    onChange={handleChange}
                    labelledBy={"Select"}
                  /> */}
                </div>
              </div>

              <div className="col-sm-12 col-md-4 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5  input-group-text">
                    Date of Birth
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="date"
                    value={dateofBirth}
                    onChange={e => setdateofBirth(e.target.value)}
                  />
                </div>

                <div className=" input-group mt-4">
                  <span className="col col-sm-2 col-md-5  input-group-text">
                    Designation
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="text"
                    value={designation1}
                    onChange={e => setdesignation1(e.target.value)}
                  ></input>
                </div>
              </div>

              <div className="col-sm-12 col-md-4 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5  input-group-text">
                    Date of Joining
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="date"
                    value={joiningDate}
                    onChange={e => setjoiningDate(e.target.value)}
                  />
                </div>

                <div className=" input-group mt-4">
                  <span className="col col-sm-2 col-md-5  input-group-text">
                    Department
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="text"
                    value={department1}
                    onChange={e => setdepartment1(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="row mt-2">
              <div className="col-sm-12 col-md-4 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5  input-group-text">
                    Password<span style={{ color: "red" }}>*</span>
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="text"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-sm-12 col-md-4 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5  input-group-text">
                    Location
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="text"
                    value={location1}
                    onChange={e => setlocation1(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-sm-12 col-md-4 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5  input-group-text">
                    Status
                  </span>
                  <div className="form-control">
                    <Stack direction="row" spacing={3} alignItems="center">
                      <Typography>InActive</Typography>
                      <AntSwitch
                        inputProps={{ "aria-label": "ant design" }}
                        name="Venue"
                        checked={status}
                        onChange={e => {
                          setStatus(e.target.checked);
                        }}
                      />
                      <Typography>Active</Typography>
                    </Stack>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {updbtn ? (
            <button class="btn btn-primary btn-sm mt-2" onClick={handleupdate}>
              Update
            </button>
          ) : (
            <button class="btn btn-primary btn-sm mt-2" onClick={handleSubmit}>
              Save
            </button>
          )}
        </div>
      </div>
    </div>
  );
}







