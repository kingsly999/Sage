import ArrowDropDownCircleIcon from "@mui/icons-material/ArrowDropDownCircle";
import ArrowCircleUpIcon from "@mui/icons-material/ArrowCircleUp";
import React from "react";
import { useEffect } from "react";
import axios from "axios";
import "./Accordion.css";

export default function AccordionList({ accordionData, handleToggle, toggle }) {
  window.id = localStorage.getItem("empid");
  useEffect(() => {
    console.log("windowsss", window.id);
    if (window.id != 0) {
      axios
        .get(`${window.baseUrl}user/get/${window.id}`,{
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`
          }
        })
        .then(res => {
          console.log("data", res.data);
        });
    }
  });
  return accordionData.map(value => {
    const { qn, ans } = value;

    return (
      <div key={qn}>
        <div onClick={() => handleToggle(qn)} style={{ cursor: "pointer" }}>
          <b>
            {qn === toggle ? (
              <ArrowDropDownCircleIcon className="MuiSvgIcon-roott" />
            ) : (
              <ArrowCircleUpIcon className="MuiSvgIcon-roott" />
            )}
            {qn}
          </b>
        </div>
        {qn === toggle ? <div>{ans}</div> : ""}
      </div>
    );
  });
}
