import React, { useState, useEffect } from "react";
import { Modal } from "react-bootstrap";
import axios from "axios";
import { FaRegUserCircle } from "react-icons/fa";
import { toast } from "react-toastify";

function UpdateLeadDetails({ show, onHide, leadId }) {
  const [leadData, setLeadData] = useState();
  useEffect(() => {
    console.log(typeof(leadId));


    if (leadId) {
      axios
        .get(`${window.baseUrl}customer/leads/id/${leadId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
        .then((res) => {
          setLeadData(res.data);
        })
        .catch((error) => {
          console.error("Error fetching lead data:", error);
        });
    }
  }, [leadId]);

  const [toggle, setToggle] = useState(false);
  const handleUpdate = (e) => {
    e.preventDefault();
    console.log(leadData);

    if(leadData.emailId === leadData.altEmailId){
      toast.warn("Email and Alt Email cannot be same");
      return;
    }

    if(leadData.phNumber === leadData.altPhNumber){
      toast.warn("Mobile# and Alt Mobile# cannot be same");
      return;
    }

    const id = toast.loading("Please wait...", {});

    let activityData = JSON.stringify({
      actvtyCmnt: "",
      actvtyType: "Lead Update",
    });
    const formData = new FormData();
    formData.append("csLead", JSON.stringify(leadData));
    formData.append("actvty", activityData);

    axios
      .post(`${window.baseUrl}customer/updateLead`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        if (res.status === 200) {
          toast.update(id, {
            render: "Lead Updated Succesfully",
            type: "success",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
          });
          setToggle(false);
          onHide()
        }
        console.log(res.data);
      })
      .catch((err) => {
        toast.update(id, {
          render: "Error while Updating Lead",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      })
  };

  return (
    <Modal show={show} onHide={()=>{onHide();setToggle(false)}}>
      <Modal.Header closeButton>
        <Modal.Title>
          <div className="row">
            <div
              className="col"
              style={{ color: "dimgray", display: "flex", gap: "5px" }}
            >
              <FaRegUserCircle
                style={{
                  color: "#4ed4ff",
                  fontSize: "30px",
                  marginTop: "4px",
                }}
              />{" "}
              {leadData?.firstName + " " + leadData?.lastName}
            </div>
          </div>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
      <div className="row">
          <div
            className="col-6 col-md-3 mt-2"
            style={{ textAlign: "start", color: "dimgray", fontWeight: "bold" }}
          >
            {" "}
            <span>First Name</span>
          </div>
          <div className="col-6 col-md-8">
            <input
              type="email"
              value={leadData?.firstName}
              onChange={(e) =>
                setLeadData({ ...leadData, firstName: e.target.value })
              }
              className="form-control"
            />
          </div>
        </div>
        <div className="row mt-1">
          <div
            className="col-6 col-md-3 mt-2"
            style={{ textAlign: "start", color: "dimgray", fontWeight: "bold" }}
          >
            {" "}
            <span>Last Name</span>
          </div>
          <div className="col-6 col-md-8">
            <input
              type="email"
              value={leadData?.lastName}
              onChange={(e) =>
                setLeadData({ ...leadData, lastName: e.target.value })
              }
              className="form-control"
            />
          </div>
        </div>
        <div className="row mt-1">
          <div
            className="col-6 col-md-3 mt-2"
            style={{ textAlign: "start", color: "dimgray", fontWeight: "bold" }}
          >
            {" "}
            <span>Email-Id</span>
          </div>
          <div className="col-6 col-md-8">
            <input
              type="email"
              value={leadData?.emailId}
              onChange={(e) =>
                setLeadData({ ...leadData, emailId: e.target.value })
              }
              className="form-control"
            />
          </div>
        </div>
        <div className="row mt-1">
          <div
            className="col-6 col-md-3 mt-2"
            style={{ textAlign: "start", color: "dimgray", fontWeight: "bold" }}
          >
            {" "}
            <span>Mobile #</span>
          </div>
          <div className="col-6 col-md-8">
            <input
              type="tel"
              className="form-control"
              value={leadData?.phNumber}
              onChange={(e) =>
                setLeadData({ ...leadData, phNumber: e.target.value })
              } 
              maxLength={10}
              onKeyDown={(e) => {

                if (

                  [46, 8, 9, 27, 13].indexOf(e.keyCode) !== -1 ||

                  (e.keyCode === 65 && (e.ctrlKey === true || e.metaKey === true)) ||

                  (e.keyCode >= 35 && e.keyCode <= 40)

                ) {

                  // Let it happen, don't do anything

                  return;

                }

                // Prevent input if already 10 digits

                if (mobile.length >= 10 && (e.keyCode >= 48 && e.keyCode <= 57)) {

                  e.preventDefault();

                }

                // Ensure that it is a number and stop the keypress if it's not

                if (

                  (e.shiftKey || e.keyCode < 48 || e.keyCode > 57) &&
                  (e.keyCode < 96 || e.keyCode > 105)

                ) {

                  e.preventDefault();

                }

              }}
            />
          </div>
        </div>
        <div className="row mt-1">
          <div
            className="col-6 col-md-3 mt-2"
            style={{ textAlign: "start", color: "dimgray", fontWeight: "bold" }}
          >
            {" "}
            <span>Company</span>
          </div>
          <div className="col-6 col-md-8">
            <input
              type="text"
              className="form-control"
              value={leadData?.companyName}
              onChange={(e) =>
                setLeadData({ ...leadData, companyName: e.target.value })
              }
            />
          </div>
        </div>
        <div className="row mt-1">
          <div
            className="col-6 col-md-3 mt-2"
            style={{ textAlign: "start", color: "dimgray", fontWeight: "bold" }}
          >
            {" "}
            <span>year of Exp</span>
          </div>
          <div className="col-6 col-md-8">
            <input
              type="text"
              className="form-control"
              value={leadData?.yrsExp}
              onChange={(e) =>
                setLeadData({ ...leadData, yrsExp: e.target.value })
              }
            />
          </div>
        </div>
        <div className="row mt-1">
          <div
            className="col-6 col-md-3 mt-2"
            style={{ textAlign: "start", color: "dimgray", fontWeight: "bold" }}
          >
            {" "}
            <span>Domain</span>
          </div>
          <div className="col-6 col-md-8">
            <input
              type="text"
              className="form-control"
              value={leadData?.domain}
              onChange={(e) =>
                setLeadData({ ...leadData, domain: e.target.value })
              }
            />
          </div>
        </div>
        <div className="row mt-1">
          <div
            className="col-6 col-md-3 mt-2"
            style={{ textAlign: "start", color: "dimgray", fontWeight: "bold" }}
          >
            {" "}
            <span>Department</span>
          </div>
          <div className="col-6 col-md-8">
            <input
              type="text"
              className="form-control"
              value={leadData?.dept}
              onChange={(e) =>
                setLeadData({ ...leadData, dept: e.target.value })
              }
            />
          </div>
        </div>
        {toggle ? (
          <div>
            <div className="row mt-1">
              <div
                className="col-6 col-md-3 mt-2"
                style={{
                  textAlign: "start",
                  color: "dimgray",
                  fontWeight: "bold",
                }}
              >
                {" "}
                <span>Alt Email-Id</span>
              </div>
              <div className="col-6 col-md-8">
                <input
                  type="text"
                  className="form-control"
                  value={leadData?.altEmailId}
                  onChange={(e) =>
                    setLeadData({ ...leadData, altEmailId: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="row mt-1">
              <div
                className="col-6 col-md-3 mt-2"
                style={{
                  textAlign: "start",
                  color: "dimgray",
                  fontWeight: "bold",
                }}
              >
                {" "}
                <span>Alt Mobile #</span>
              </div>
              <div className="col-6 col-md-8">
                <input
                  type="text"
                  className="form-control"
                  value={leadData?.altPhNumber}
                  onChange={(e) =>
                    setLeadData({ ...leadData, altPhNumber: e.target.value })
                  }
                  onKeyDown={(e) => {

                    if (
  
                      [46, 8, 9, 27, 13].indexOf(e.keyCode) !== -1 ||
  
                      (e.keyCode === 65 && (e.ctrlKey === true || e.metaKey === true)) ||
  
                      (e.keyCode >= 35 && e.keyCode <= 40)
  
                    ) {
  
                      // Let it happen, don't do anything
  
                      return;
  
                    }
  
                    // Prevent input if already 10 digits
  
                    if (mobile.length >= 10 && (e.keyCode >= 48 && e.keyCode <= 57)) {
  
                      e.preventDefault();
  
                    }
  
                    // Ensure that it is a number and stop the keypress if it's not
  
                    if (
  
                      (e.shiftKey || e.keyCode < 48 || e.keyCode > 57) &&
                      (e.keyCode < 96 || e.keyCode > 105)
  
                    ) {
  
                      e.preventDefault();
  
                    }
  
                  }}
                />
              </div>
            </div>
            <div className="row mt-1">
              <div
                className="col-6 col-md-3 mt-2"
                style={{
                  textAlign: "start",
                  color: "dimgray",
                  fontWeight: "bold",
                }}
              >
                {" "}
                <span>Languages Known</span>
              </div>
              <div className="col-6 col-md-8">
                <input
                  type="text"
                  className="form-control"
                  value={leadData?.languages}
                  onChange={(e) =>
                    setLeadData({ ...leadData, languages: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="row mt-1">
              <div
                className="col-6 col-md-3 mt-2"
                style={{
                  textAlign: "start",
                  color: "dimgray",
                  fontWeight: "bold",
                }}
              >
                {" "}
                <span>City</span>
              </div>
              <div className="col-6 col-md-8">
                <input
                  type="text"
                  className="form-control"
                  value={leadData?.city}
                  onChange={(e) =>
                    setLeadData({ ...leadData, city: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="row mt-1">
              <div
                className="col-6 col-md-3 mt-2"
                style={{
                  textAlign: "start",
                  color: "dimgray",
                  fontWeight: "bold",
                }}
              >
                {" "}
                <span>State</span>
              </div>
              <div className="col-6 col-md-8">
                <input
                  type="text"
                  className="form-control"
                  value={leadData?.state}
                  onChange={(e) =>{
                    setLeadData({ ...leadData, state: e.target.value });}
                  }
                />
              </div>
            </div>
            <div className="row mt-1">
              <div
                className="col-6 col-md-3 mt-2"
                style={{
                  textAlign: "start",
                  color: "dimgray",
                  fontWeight: "bold",
                }}
              >
                {" "}
                <span>Country</span>
              </div>
              <div className="col-6 col-md-8">
                <input
                  type="text"
                  className="form-control"
                  value={leadData?.country}
                  onChange={(e) =>
                    setLeadData({ ...leadData, country: e.target.value })
                  }
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="row">
            <div className="col col-md-6 mt-2">
              <button
                className="btn"
                style={{
                  color: "dimgray",
                  fontSize: "10px",
                  fontWeight: "bolder",
                }}
                onClick={() => setToggle(!toggle)}
              >
                <u>Additional fields</u> +
              </button>
            </div>
          </div>
        )}
      </Modal.Body>
      <Modal.Footer>
        <button
          className="btn btn-sm"
          style={{
            backgroundColor: "#4ed4ff",
            fontWeight: "bolder",
            color: "dimgray",
          }}
          onClick={(e) => handleUpdate(e)}
        >
          Update
        </button>
      </Modal.Footer>
    </Modal>
  );
}

export default UpdateLeadDetails;
