import AccordionList from "./AccordionList";
import AccordionData from "./AccordionData";
import React, { useState, show, setShow } from "react";
import "./Accordion.css";

function Accordion() {
  const [toggle, setToggle] = useState(null);
  let handleToggle = qn => {
    if (toggle === qn) {
      setToggle(null);
      return false;
    }
    setToggle(qn);
  };

  return (
    <div>
      <div className="container11"> </div>
      <span className="useracc" onClick={() => setShow(false)}>
        User Profile
      </span>
      <div>
        <AccordionList
          accordionData={AccordionData}
          handleToggle={handleToggle}
          toggle={toggle}
        />
      </div>

      <br />
      <br />
    </div>
  );
}

export default Accordion;
