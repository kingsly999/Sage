// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// // Bootstrap Menu related
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';
// import NavDropdown from 'react-bootstrap/NavDropdown';
// import Offcanvas from 'react-bootstrap/Offcanvas';
// import { BsBoxArrowRight } from "react-icons/bs";

// import axios from 'axios';

// import SageBrandingImg from '../../images/sage.png';
// import SageBrandingBlkImg from '../../images/sageblacktxt.png';
// import './sageMenu.css';


// const BasicExample = () => {
//   const navigate = useNavigate();

//   // let mnuColor = "#4765CB"
//   // const [menuColor,setMenuColor] = useState(mnuColor);
//   const [data, setData] = useState([]);
//   const config = {
//     headers : {'Authorization': `Bearer ${localStorage.getItem("token")}`}
//   }

//   let user_name = localStorage.getItem('user_name');
//   let date = new Date().toDateString();
//   let time = new Date().toLocaleTimeString();
//   const[ctime,setCtime] = useState(time);
//   const UpdateTime = () => {
//     time = new Date().toLocaleTimeString();
//     setCtime(time);
//   };
//   setInterval(UpdateTime,1000);

//   useEffect(() => {
//   axios
//     .get(`${window.baseUrl}menu/getMenuData`,config)
//     .then((res) => {
//       setData(res.data);
//     })
//     .catch((error) => {
//       console.log(error);
//     });
//   }, []);

//   const cssAsJs = {
//     gear: {
//       color: 'pink',
//       padding: '24px'
//     },
//     menuContent: {
//       backgroundColor: 'pink',
//       padding: '24px'
//     },
//     separator: {
//       width: '100%',
//       borderTop: '1px solid #FF0000'
//     }
//   }
//   return (
//     <Navbar expand="lg" className="bg-color">
//       <Container fluid>
//         <Navbar.Brand href="/home"><img  className='d-inline-block align-top' src={SageBrandingImg} width="70" height="30"  alt="React Logo" /></Navbar.Brand>
//         <Navbar.Toggle aria-controls="basic-navbar-nav" />
//         <Navbar.Offcanvas id="basic-navbar-nav"  placement="end">
//         <Offcanvas.Header closeButton>
//                 <Offcanvas.Title id={'sageMnuOffcanvas'}>
//                 <img  className='d-inline-block align-top' src={SageBrandingBlkImg} width="55" height="30"  alt="React Logo" />
//                 </Offcanvas.Title>
//               </Offcanvas.Header>
//         <Offcanvas.Body>
//           {/* <Nav className="me-auto">
//             {data.map((menu, index) => {
//                 if(menu.child.length>0){
//                   return <NavDropdown title={menu.name} id="basic-nav-dropdown">
//                     {menu.child.map((smenu,smenuIndx) => {
//                      if(localStorage.getItem("Id") !== null ){
//                       if(smenu.name !== "New Requirement"){
//                         return <NavDropdown.Item href={smenu.url}>{smenu.name}</NavDropdown.Item>
//                       }
//                      }
//                      else{
//                       return <NavDropdown.Item href={smenu.url}>{smenu.name}</NavDropdown.Item>
//                      }
//                     })}
//                    </NavDropdown> 
//                 }else{
//                   return <Nav.Link href={menu.url}>{menu.name}</Nav.Link>
//                 }
//             })}

//           </Nav> */}
//           <Nav className="me-auto">
//               {data.map((menu, index) => {
//                 if (menu.child.length > 0) {
//                   return (
//                     <NavDropdown title={menu.name} id="basic-nav-dropdown">
//                       {menu.child.map((smenu, smenuIndx) => {
//                         if (smenu.child) {
//                           return (
//                             <NavDropdown
//                               title={smenu.name}
//                               id="basic-nav-dropdown"

//                             >
//                               {smenu.child.map((cmenu, cmenuIndx) => {
//                                 if(localStorage.getItem("Id") !== null ){
//                                   if(cmenu.name !== "New Requirement"){
//                                     return (

//                                       <NavDropdown.Item href={cmenu.url} >
//                                         {cmenu.name}
//                                       </NavDropdown.Item>

//                                     );
//                                   }
//                                 }
//                                 else{
//                                   return <NavDropdown.Item href={cmenu.url}>{cmenu.name}</NavDropdown.Item>
//                                  }

//                               })}
//                             </NavDropdown>
//                           );
//                         } else {
//                           return (
//                             <NavDropdown.Item href={smenu.url}>
//                               {smenu.name}
//                             </NavDropdown.Item>
//                           );
//                         }
//                       })}
//                     </NavDropdown>
//                   );
//                 } else {
//                   return <Nav.Link href={menu.url}>{menu.name}</Nav.Link>;
//                 }
//               })}
//             </Nav>
//           {/* <Nav className="colorBgwhite">
//             <Nav.Link className="menuColorBubble classPrimary rounded-circle" onClick={ e => {setMenuColor("primary"); sessionStorage.setItem("themeColor","primary")}}></Nav.Link>
//             <Nav.Link className="menuColorBubble classSecondary rounded-circle" onClick={ e => {setMenuColor("secondary"); sessionStorage.setItem("themeColor","secondary")}}></Nav.Link>
//             <Nav.Link className="menuColorBubble classInfo rounded-circle" onClick={ e => {setMenuColor("info"); sessionStorage.setItem("themeColor","info")}}></Nav.Link>
//             <Nav.Link className="menuColorBubble classSuccess rounded-circle" onClick={ e => {setMenuColor("success"); sessionStorage.setItem("themeColor","success")}}></Nav.Link>
//             <Nav.Link className="menuColorBubble classWarning rounded-circle" onClick={ e => {setMenuColor("warning"); sessionStorage.setItem("themeColor","warning")}}></Nav.Link>
//             <Nav.Link className="menuColorBubble classDark rounded-circle" onClick={ e => {setMenuColor("dark"); sessionStorage.setItem("themeColor","dark")}}></Nav.Link>
//             <Nav.Link className="menuColorBubble classLight rounded-circle" onClick={ e => {setMenuColor("light"); sessionStorage.setItem("themeColor","light")}}></Nav.Link>
//           </Nav> */}
//           <Nav>

//             {/* <Navbar.Text className="username"></Navbar.Text> */}
//             <NavDropdown title={user_name} id="collasible-nav-dropdown">
//               <NavDropdown.Item href="/changePwd">Change Password</NavDropdown.Item>
//             </NavDropdown>
//             <Navbar.Text className="dtTime username" >
//               {date}
//               <br/>
//               {ctime}
//             </Navbar.Text>
//             <Nav.Link onClick={ e => {localStorage.clear();navigate("/")}}>
//                 <BsBoxArrowRight className="logout-ico"/>
//             </Nav.Link>
//           </Nav>
//           </Offcanvas.Body>
//         </Navbar.Offcanvas>
//       </Container>
//     </Navbar>
//   );
// }

// export default BasicExample;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// Bootstrap Menu related
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { BsBoxArrowRight } from "react-icons/bs";
import { toast } from "react-toastify";

import axios from 'axios';

import SageBrandingImg from '../../images/sage.png';
import SageBrandingBlkImg from '../../images/sageblacktxt.png';
import './sageMenu.css';


const BasicExample = () => {
  const navigate = useNavigate();

  // let mnuColor = "#4765CB"
  // const [menuColor,setMenuColor] = useState(mnuColor);
  const [data, setData] = useState([]);
  const config = {
    headers: { 'Authorization': `Bearer ${localStorage.getItem("token")}` }
  }

  let user_name = localStorage.getItem('user_name');
  let date = new Date().toDateString();
  let time = new Date().toLocaleTimeString();
  const [ctime, setCtime] = useState(time);
  const UpdateTime = () => {
    time = new Date().toLocaleTimeString();
    setCtime(time);
  };
  setInterval(UpdateTime, 1000);

  useEffect(() => {
    axios
      .get(`${window.baseUrl}menu/getMenuData`, config)
      .then((res) => {
        setData(res.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const handleButtonClick = () => {
    if(localStorage.getItem("user_company") === "GKCS"){
      navigate("/Dashboard")
    }
    else{
      navigate("/home")
    }
  }

  function handleLogOut(e){
    e.preventDefault();
    let log = JSON.parse(sessionStorage.getItem("log"));
    log["logoutDateTime"] = Date.now();
    const timeDifference = Date.now() - log["actionDateTime"] ;
    const minutesSpent = Math.floor((timeDifference / 1000)/60);
    log["sessionTime"] = minutesSpent;

    axios.post(`${window.baseUrl}auth/logout`,log)
    .then((res)=>{
      if(res.status === 200){
        localStorage.clear(); 
        sessionStorage.clear();
        navigate("/");
        toast.success("Logged Out Successfully");
      }
    })
    .catch((err)=>{
      toast.error("Error while logging out");
    })
    
  }

  const cssAsJs = {
    gear: {
      color: 'pink',
      padding: '24px'
    },
    menuContent: {
      backgroundColor: 'pink',
      padding: '24px'
    },
    separator: {
      width: '100%',
      borderTop: '1px solid #FF0000'
    }
  }
  return (
    <Navbar expand="lg" className="bg-color">
      <Container fluid>
        <Navbar.Brand onClick={e => { handleButtonClick() }}  /*href="/home"*/><img className='d-inline-block align-top' src={SageBrandingImg} style={{cursor:"pointer"}} width="70" height="30" alt="React Logo" /></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Offcanvas id="basic-navbar-nav" placement="end">
          <Offcanvas.Header closeButton>
            <Offcanvas.Title id={'sageMnuOffcanvas'}>
              <img className='d-inline-block align-top' src={SageBrandingBlkImg} width="55" height="30" alt="React Logo" />
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Nav className="me-auto">
              {data.map((menu, index) => {
                if (menu.child.length > 0) {
                  return (
                    <NavDropdown title={menu.name} id="basic-nav">
                      {menu.child.map((smenu, smenuIndx) => {
                        if (smenu.child) {
                          return (
                            <NavDropdown
                              title={smenu.name}
                              id="basic-nav-dropdown"

                            >
                              {smenu.child.map((cmenu, cmenuIndx) => {
                                if (localStorage.getItem("Id") !== null) {
                                  if (cmenu.name !== "New Requirement") {
                                    return (

                                      <NavDropdown.Item onClick={e => navigate(cmenu.url)} /*href={cmenu.url}*/ >
                                        {cmenu.name}
                                      </NavDropdown.Item>

                                    );
                                  }
                                }
                                else {
                                  return <NavDropdown.Item onClick={e => navigate(cmenu.url)} /*href={cmenu.url}*/>{cmenu.name}</NavDropdown.Item>
                                }

                              })}
                            </NavDropdown>
                          );
                        } else {
                          return (
                            <NavDropdown.Item onClick={e => navigate(smenu.url)} /*href={smenu.url}*/>
                              {smenu.name}
                            </NavDropdown.Item>
                          );
                        }
                      })}
                    </NavDropdown>
                  );
                } else {
                  return <Nav.Link onClick={e => navigate(menu.url)} /*href={menu.url}*/>{menu.name}</Nav.Link>;
                }
              })}
            </Nav>
            <Nav>

              <NavDropdown title={user_name} id="collasible-nav-dropdown">
                <NavDropdown.Item onClick={e => { navigate("/changePwd") }} /*href="/changePwd"*/>Change Password</NavDropdown.Item>
              </NavDropdown>
              <Navbar.Text id="nav-datetime" className="dtTime username" >
                {date}
                <br />
                {ctime}
              </Navbar.Text>
              <Nav.Link onClick={e => { handleLogOut(e) }}>
                <BsBoxArrowRight className="logout-ico" />
              </Nav.Link>
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}

export default BasicExample;