import React from 'react';
import {Modal} from "react-bootstrap";
import { MdOutlineCurrencyRupee } from "react-icons/md";


function SalesActivity({show,onHide}) {
  return (
    <Modal show={show}  onHide={onHide} size="md">
        <Modal.Header closeButton>
          <div className="row" style={{ textAlign: "start" }}>
            <span
              style={{
                color: "dimgray",
                fontSize: "20px",
                fontWeight: "bolder",
              }}
            >
              Add Sales Activity
            </span>
          </div>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col" style={{textAlign:"end"}}>
              <span>Transcation #</span>
             
            </div>
            <div className="col"> <input
                type="text"
                style={{
                  borderRadius: "5px",
                  border: "1.5px solid dimgray",
                  width: "17rem",
                  height: "5vh",
                  marginLeft: "14px",
                  outline: "none",
                }}
              ></input></div>
          </div>
          <div className="row mt-1">
            <div className="col"  style={{textAlign:"end"}}>
              <span>Payment Mode</span>
           
            </div>
            <div className="col">  <input
                type="text"
                style={{
                  borderRadius: "5px",
                  border: "1.5px solid dimgray",
                  width: "17rem",
                  height: "5vh",
                  marginLeft: "14px",
                  outline: "none",
                }}
              ></input></div>
          </div>
          <div className="row mt-1">
            <div className="col" style={{textAlign:"end"}} >
              <span>Order Value (<MdOutlineCurrencyRupee />)</span>
             
            </div>
            <div className="col"><input
                type="text"
                style={{
                  borderRadius: "5px",
                  border: "1.5px solid dimgray",
                  width: "17rem",
                  height: "5vh",
                  marginLeft: "14px",
                  outline: "none",
                }}
                onKeyDown={(e) => {
                  // Allow: backspace, delete, tab, escape, enter
                  if (
                    [46, 8, 9, 27, 13].indexOf(e.keyCode) !== -1 ||
                    // Allow: Ctrl+A, Command+A
                    (e.keyCode === 65 &&
                      (e.ctrlKey === true || e.metaKey === true)) ||
                    // Allow: home, end, left, right, down, up
                    (e.keyCode >= 35 && e.keyCode <= 40)
                  ) {
                    // let it happen, don't do anything
                    return;
                  }
                  // Ensure that it is a number and stop the keypress
                  if (
                    (e.shiftKey || e.keyCode < 48 || e.keyCode > 57) &&
                    (e.keyCode < 96 || e.keyCode > 105)
                  ) {
                    e.preventDefault();
                  }
                }}
              ></input></div>
          </div>
          <div className="row mt-1">
            <div className="col"  style={{textAlign:"end"}}>
              <span>Program</span>
           
            </div>
            <div className="col">  <input
                type="text"
                style={{
                  borderRadius: "5px",
                  border: "1.5px solid dimgray",
                  width: "17rem",
                  height: "5vh",
                  marginLeft: "14px",
                  outline: "none",
                }}
              ></input></div>
          </div>
          <div className="row mt-1">
            <div className="col"  style={{textAlign:"end"}}>
              <span>Date & Time</span>
           
            </div>
            <div className="col"> <input
                        type="datetime-local"
                        class=""
                        minDate={new Date()}
                        style={{
                          borderRadius: "5px",
                          border: "1.5px solid dimgray",
                          width: "17rem",
                          height: "5vh",
                          marginLeft: "14px",
                          outline: "none",
                        }}
                      ></input></div>
          </div>
          <div className="row mt-1">
            <div className="col"  style={{textAlign:"end"}}>
              <span>File Upload</span>
           
            </div>
            <div className="col">  <input
                type="file"
                style={{
                  // borderRadius: "5px",
                  // border: "transparent",
                  width: "17rem",
                  height: "5vh",
                  marginLeft: "14px",
                  // outline: "none",
                }}
              ></input></div>
          </div>
        </Modal.Body>
        <Modal.Footer>
        <button type="button" class="btn btn-primary" >
            Submit
          </button>
        </Modal.Footer>
      </Modal>
  )
}

export default SalesActivity