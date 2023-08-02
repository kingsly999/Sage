import './popup.css';
import React from 'react';




const Popup = props =>{
    return(<div className="popup-box"  style={{zIndex: '10000'}} >
        <div className='box'>
        <button className='popbutton'onClick={props.handleclose} >x</button>
       {props.content}
        </div>
        
    </div>)
  }
  export default Popup;