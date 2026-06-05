import React, { useState } from 'react'
import { Modal } from 'react-bootstrap';
import DateTimePicker from "react-datetime-picker";
import axios from 'axios';
import { toast } from "react-toastify";
import { utcToZonedTime } from "date-fns-tz";

function FollowUp({ show, onHide, leadData }) {

  const [date, setDate] = useState();
  const [taskId, setTaskId] = useState(null);
  const [content, setContent] = useState("");

  function clearAllFields(){
    setDate();
    setContent();
} 
    const handleSubmit = async () => {
    const id = toast.loading("Please wait...", {});
    const nyDate = utcToZonedTime(date, "Asia/Kolkata");

    const dueDate = new Date(nyDate);
    // dueDate.setHours(dueDate.getHours() - 1);
    let data = {
      taskId: taskId,
      "dueDateTime": {
        "dateTime": nyDate.toISOString(),
        "timeZone": "Asia/Kolkata"
      },
      reminderDateTime: {
        dateTime: dueDate.toISOString(),
        timeZone: "Asia/Kolkata",
      },
      importance: "high",
      body: {
        content: content,
      },
      isRemainderOn: true,
      "ownerId": leadData.leads[0].ownerId,
      "subject": content,
      "leadNumber": leadData.leads[0].leadNumber
    };

    console.log(leadData);
    const config = {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    };
    try {
      if (nyDate - new Date() <= 36000) {
        toast.update(id, {
          render:
            "Please select the time with atleast 1 hour interval to current time",
          type: "alert",
          isLoading: false,
          autoClose: true,
          closeButton: true,
        });
      } else {
        await axios
          .post(`${window.baseUrl}followUp/registerTask`, data, config)
          .then(() => {
            toast.update(id, {
              render: "Reminder set Successfully",
              type: "success",
              isLoading: false,
              autoClose: true,
              closeButton: true,
              theme: "colored",
            });
            onHide();
            clearAllFields();
          });
      }
    } catch (e) {
      toast.update(id, {
        render: "Error while setting reminder",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
      });
    }
  };

  return (

    <Modal show={show} onHide={()=> {onHide();clearAllFields();}} size="md">
      <Modal.Header closeButton>
        <Modal.Title>
          <div className="row">
            <div className="col">
              <span style={{ color: "dimgray" }}>Follow Up</span>
            </div>
          </div>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className='row'>
          <div className='row'>
            <div className="col" style={{ display: "flex", gap: "30px" }}><span>Owner</span>
              <input type="text" style={{ borderRadius: "5px", border: "1.5px solid dimgray", width: "17rem", height: "5vh", marginLeft: "14px", outline: "none" }} disabled value={leadData?.leads[0].ownerName}></input></div>
          </div>
          <div className='row mt-2'>
            <div className="col" style={{ display: "flex" }}><span>Associated<br /> Lead</span>
              <input type="text" style={{ borderRadius: "5px", border: "1.5px solid dimgray", width: "17rem", height: "5vh", marginLeft: "14px", outline: "none" }} disabled value={leadData?.firstName + " " + leadData?.lastName}></input></div>
          </div>
          <div className="row mt-2">
            <div className="col" style={{ display: "flex", gap: "24px" }}><span>Subject</span>
              <input type="text" style={{ borderRadius: "5px", border: "1.5px solid dimgray", width: "17rem", height: "5vh", marginLeft: "14px", outline: "none" }} value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                }}></input></div>
          </div>
          <div className="row mt-2">
            <div className="col" style={{ display: "flex", gap: "11px" }}>
              <span>Reminder</span>
              <input
                type="datetime-local"
                class=""
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                }}
                minDate={new Date()}
                style={{ borderRadius: "5px", border: "1.5px solid dimgray", width: "10rem", height: "5vh", marginLeft: "3px", outline: "none" }}
              ></input>
              {/* <input type="time" style={{ borderRadius: "5px", border: "1.5px solid dimgray", width: "5rem", marginLeft: "3px", height: "5vh" }}></input> */}
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <button type="button" class="btn btn-primary" onClick={() => { handleSubmit(); }}>
          Submit
        </button>
      </Modal.Footer>
    </Modal>
  )
}

export default FollowUp