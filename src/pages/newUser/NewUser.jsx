import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./newUser.css";
import { Toggle } from "rsuite";
import SageMenu from '../../Component/sageNMenu/sageMenu'
export default function NewUser() {
  const navigate = useNavigate();
  const [company, setCompany] = useState([]);
  const [password, setPassword] = useState("");
  const [exit_date, setExit_date] = useState("");
  const [comp, setcompany] = useState([]);
  const [role, setrole] = useState([]);
  const [usrrole, setUsrrole] = useState([]);
  const [uname, setUname] = useState("");
  const [mobileNo, setmobileNo] = useState("");
  const [email1, setemail1] = useState("");
  const [Role, setRole] = useState("");
  const [department1, setdepartment1] = useState("");
  const [designation1, setdesignation1] = useState("");
  const [userid, setUserid] = useState([]);
  const [companies1, setcompanies1] = useState("");
  const [reportingToName, setreportingToName] = useState("");
  const [reportingTo, setreportingTo] = useState("");
  const [location1, setlocation1] = useState("");
  const [dateofBirth, setdateofBirth] = useState("");
  const [joiningDate, setjoiningDate] = useState("");
  const [updbtn, setupdbtn] = useState("");

  useEffect(() => {
    fetch("http://localhost:8082/gktsage/role/get")
      .then(res => res.json())

      .then(records => {
        console.log("Records:", records);

        setrole(records);
      });
  }, []);

  useEffect(() => {
    fetch("http://localhost:8082/gktsage/utility/get/company")
      .then(res => res.json())
      .then(records => {
        setcompany(records);
      });
  }, []);

  useEffect(() => {
    console.log("windowsss", window.id);
    if (window.id) {
      axios
        .get(`http://localhost:8082/gktsage/user/get/${window.id}`)
        .then(res => {
          setupdbtn("show");
          console.log("data", res.data);
          console.log("window", window.id);
          window.id = localStorage.removeItem("empid");
          setUserid(res.data.employeeId);
          setUname(res.data.userName);
          setemail1(res.data.email);
          setmobileNo(res.data.mobileNo);
          setdepartment1(res.data.department);
          setdesignation1(res.data.designation);
          setcompanies1(res.data.companies);
          setreportingTo(res.data.reportingTo);
          setreportingToName(res.data.reportingToName);
          setlocation1(res.data.location);
          setjoiningDate(res.data.joiningDate);
          setdateofBirth(res.data.dateOfBirth);
          let usrAsgndRoles = [];
          res.data.userRoles.map(i => {
            usrAsgndRoles.push(i.roleCode);
          })
          setUsrrole(usrAsgndRoles);
          debugger;
          console.log(res.data.userRoles[0].roleCode);
        });
    }
  });

  let handleChange = event => {
    let value = Array.from(
      event.target.selectedOptions,
      option => option.value
    );
    debugger;
    setUsrrole(value);
  };
  let handleChange1 = event => {
    console.log("user comapnies");
    console.log(event.target.value);
    setcompanies1(event.target.value);
  };
  

  

  const handleupdate = async e => {
    let data1 = JSON.stringify({
      employeeId: userid,
      userName: uname,
      designation: designation1,
      reportingTo: reportingTo,
      reportingToName: reportingToName,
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
        headers: { "Content-Type": "application/json" },
      };
      let res = await axios.put(
        "http://localhost:8082/gktsage/user/updateUser",
        data1,
        config
      );
      if (res.status === 200) {
        alert("User Updated Successfully");
        navigate("/userlist");
      } else {
        alert("Some error occured");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    let data = JSON.stringify({
      employeeId: userid,
      userName: uname,
      designation: designation1,
      reportingTo: reportingTo,
      reportingToName: reportingToName,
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
        headers: { "Content-Type": "application/json" },
      };
      let res = await axios.post(
        "http://localhost:8082/gktsage/user/registerUser",
        data,
        config
      );
      if (res.status === 200) {
        alert("User Creatd Successfully");
      } else {
        alert("Some error occured");
      }
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div>
      <SageMenu/>
    <div>
      <div className="count">User Creation</div>
      <div className="containerrr"></div>
      <label className="l1">Employee ID</label>
      <input
        className="i1"
        type="text"
        placeholder="GKTXXX"
        value={userid}
        onChange={e => setUserid(e.target.value)}
      />

      <label className="l2">Employee Name</label>
      <input
        value={uname}
        className="i2"
        type="text"
        
        onChange={e => setUname(e.target.value)}
      />

      <label className="l3">Designation</label>
      <input
        className="i3"
        type="text"
        
        value={designation1}
        onChange={e => setdesignation1(e.target.value)}
      ></input>

      <label className="l4">User Role</label>
      <select multiple={true} className="i4" value={usrrole} onChange={handleChange}>
        {role.map(lead => (
          <option value={lead.roleCode}> {lead.roleCode}</option>
        ))}
      </select>

      
      <label className="l5">Department</label>
      <input
        className="i5"
        type="text"
        
        value={department1}
        onChange={e => setdepartment1(e.target.value)}
      />

      <label className="l6">Company</label>
      <select className="i6" value={companies1} name="active" id="active" onChange={handleChange1}>
        <option></option>
        {comp.map(lead => (
          <option value={lead.value}>{lead.value}</option>
        ))}
      </select>

      

      <label className="l8">Date of Birth</label>
      <input
        className="i8"
        type="date"
        value={dateofBirth}
        onChange={e => setdateofBirth(e.target.value)}
      />

      <label className="l9">Location</label>
      <input
        className="i9"
        type="text"
       
        value={location1}
        onChange={e => setlocation1(e.target.value)}
      />

      <label className="l7">Reporting to</label>
      <input
        className="i7"
        type="text"
        placeholder="GKTXXX"
        value={reportingTo}
        onChange={e => setreportingTo(e.target.value)}
      />


      <label className="l10">Reporting to Name</label>
      <input
        className="i10"
        type="text"
        
        value={reportingToName}
        onChange={e => setreportingToName(e.target.value)}
      />

      <label className="l11">Email</label>
      <input
        className="i11"
        type="email"
        
        value={email1}
        onChange={e => setemail1(e.target.value)}
      />

      <label className="l12">Phone</label>
      <input
        className="i12"
        type="text"
        
        value={mobileNo}
        onChange={e => setmobileNo(e.target.value)}
      />

      <label className="l13">Date of Joining</label>
      <input
        className="i13"
        type="date"
        value={joiningDate}
        onChange={e => setjoiningDate(e.target.value)}
      />

      {/* <label className="l14">Date of Exit</label>
      <input
        className="i14"
        type="date"
        value={exit_date}
        onChange={e => setExit_date(e.target.value)}
      /> */}

      <label className="l15">Password</label>
      <input
        className="i15"
        type="password"
        
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <label className="l14">Status</label>
      <div className="toggle">
        <Toggle
          size="lg"
          checkedChildren="Active"
          unCheckedChildren="InActive"
        />
      </div>
      {updbtn ? (
        <button className="create" onClick={handleupdate}>
          Update
        </button>
      ) : (
        <button className="create" onClick={handleSubmit}>
          Save
        </button>
      )}
    </div>
    </div>
  );
}
