import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// Bootstrap Menu related
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Offcanvas from 'react-bootstrap/Offcanvas';
// import icons
import { BsBoxArrowRight } from "react-icons/bs";

import axios from 'axios';

import SageBrandingImg from '../../images/sage.png';
import SageBrandingBlkImg from '../../images/sageblacktxt.png';
import './sageMenu.css';
const BasicExample = () => {
  const navigate = useNavigate();
  let mnuColor = "primary"
  const [menuColor,setMenuColor] = useState(mnuColor);
  const [data, setData] = useState([]);
  const config = {
    headers : {'Authorization' : 'Bearer '+ window.token}
  }
  
  let user_name = localStorage.getItem('user_name');
  let date = new Date().toLocaleDateString();
  let time = new Date().toLocaleTimeString();
  const[ctime,setCtime] = useState(time);
  const UpdateTime = () => {
    time = new Date().toLocaleTimeString();
    setCtime(time);
  };
  setInterval(UpdateTime,1000);

  useEffect(() => {
  axios
    .get(`${window.baseUrl}menu/getMenuData`,config)
    .then((res) => {
      setData(res.data);
    })
    .catch((error) => {
      console.log(error);
    });
  }, []);
  return (
    <Navbar bg={menuColor} expand="lg">
      <Container fluid>
        <Navbar.Brand href="/home"><img  className='d-inline-block align-top' src={SageBrandingImg} width="70" height="30"  alt="React Logo" /></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Offcanvas id="basic-navbar-nav"  placement="end">
        <Offcanvas.Header closeButton>
                <Offcanvas.Title id={'sageMnuOffcanvas'}>
                <img  className='d-inline-block align-top' src={SageBrandingBlkImg} width="55" height="30"  alt="React Logo" />
                </Offcanvas.Title>
              </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="me-auto">
            {data.map((menu, index) => {
                if(menu.child.length>0){
                  return <NavDropdown title={menu.name} id="basic-nav-dropdown">
                    {menu.child.map((smenu,smenuIndx) => {
                      // '/gksage'+
                      return <NavDropdown.Item href={smenu.url}>{smenu.name}</NavDropdown.Item>
                    })}
                   </NavDropdown> 
                }else{
                  return <Nav.Link href={menu.url}>{menu.name}</Nav.Link>
                }
            })}
            {/* <Nav.Link href="/gksage/reqCollWrkFlo">New Requirement</Nav.Link> */}
          </Nav>
          {/* <Nav className="colorBgwhite">
            <Nav.Link className="menuColorBubble classPrimary rounded-circle" onClick={ e => {setMenuColor("primary"); sessionStorage.setItem("themeColor","primary")}}></Nav.Link>
            <Nav.Link className="menuColorBubble classSecondary rounded-circle" onClick={ e => {setMenuColor("secondary"); sessionStorage.setItem("themeColor","secondary")}}></Nav.Link>
            <Nav.Link className="menuColorBubble classInfo rounded-circle" onClick={ e => {setMenuColor("info"); sessionStorage.setItem("themeColor","info")}}></Nav.Link>
            <Nav.Link className="menuColorBubble classSuccess rounded-circle" onClick={ e => {setMenuColor("success"); sessionStorage.setItem("themeColor","success")}}></Nav.Link>
            <Nav.Link className="menuColorBubble classWarning rounded-circle" onClick={ e => {setMenuColor("warning"); sessionStorage.setItem("themeColor","warning")}}></Nav.Link>
            <Nav.Link className="menuColorBubble classDark rounded-circle" onClick={ e => {setMenuColor("dark"); sessionStorage.setItem("themeColor","dark")}}></Nav.Link>
            <Nav.Link className="menuColorBubble classLight rounded-circle" onClick={ e => {setMenuColor("light"); sessionStorage.setItem("themeColor","light")}}></Nav.Link>
          </Nav> */}
          <Nav>
            
            <Navbar.Text className="username">{user_name}</Navbar.Text>
            <Navbar.Text className="dtTime username" >
              {date}
              <br/>
              {ctime}
            </Navbar.Text>
            <Nav.Link onClick={ e => {localStorage.clear();navigate("/gksage")}}>
                <BsBoxArrowRight color="white"/>
            </Nav.Link>
          </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}

export default BasicExample;