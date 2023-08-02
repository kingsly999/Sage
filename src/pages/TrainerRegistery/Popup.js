
import React from 'react';
import "./popup.css"
import 'bootstrap/dist/css/bootstrap.min.css';


const Popup = props =>{
  return(<div className='popup-box'>
      <div className='box'>
          <button className='row  mt-1 px-2 closebutton' onClick={props.handleClose}>x</button>
     {props.content}
      </div>
  </div>)
}
export default Popup;

