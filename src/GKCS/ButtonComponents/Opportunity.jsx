import React,{useState,useEffect} from 'react'
import {Modal} from "react-bootstrap";
function Opportunity({show,onHide}) {
  return (
    <Modal show={show} onHide={onHide} size="lg">
    <Modal.Header closeButton><span  style={{
            color: "dimgray",
            fontSize: "20px",
            fontWeight: "bolder",
          }}>Add Program</span></Modal.Header>
    <Modal.Body>
      <div className="row">
        <div className="col">
          <div className="row">
            <div className="col col-md-3">Opportunity Type</div>
            <div className="col col-md-9">
              <select style={{width:"100%"}}>
                <option></option>
              </select>
            </div>
          </div>
          <div className="row mt-2">
            <div className="col col-md-3">Enquiry</div>
            <div className="col col-md-9"><input type="text" style={{width:"100%"}}></input></div>
          </div>
          <div className="row mt-2">
            <div className="col col-md-6">
              <div className="row">
                <div className="col col-md-6">Expected Deal Size</div>
                <div className="col col-md-6"><input type="number" style={{width:"100%"}}></input></div>
              </div>
            </div>
            <div className="col col-md-6">
            <div className="row" style={{gap:"16px"}}>
                <div className="col col-md-4">Expected Closure Date</div>
                <div className="col col-md-4"><input type="date" ></input></div>
                <div className="col col-md-3"><input type="time" ></input></div>
              </div>
            </div>
          </div>
          <div className="row mt-2">
            <div className="col col-md-6">
              <div className="row">
                <div className="col col-md-6">Owner</div>
                <div className="col col-md-6"><select style={{width:"100%"}}><option></option></select></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal.Body>
    <Modal.Footer>
    <div className="row">
        <div className="col" style={{gap:"10px"}}>
          <button className="btn btn-secondary" onClick={onHide}>Cancel</button>
        </div>
        <div className="col">
          <button className="btn btn-primary">Add</button>
        </div>
      </div>
    </Modal.Footer>
  </Modal>
  )
}

export default Opportunity