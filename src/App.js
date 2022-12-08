import './App.css';
import React from "react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import RequirementList from "./pages/RequirementList/RequirementList";
import Login from './pages/login/Login';
import Tabs from './Component/featuredinfo/Tabs';
import ForgotPassword from './pages/login/ForgotPassword';
import SageDashboard from './pages/SageDashboard/SageDashboard';
import 'bootstrap/dist/css/bootstrap.min.css';
import Table from "./pages/userList/Table";
import NewUser from './pages/newUser/NewUser';
import SalesManagerTable from './pages/RequirementList/SalesManagerTable';

function App() {
  return (
    <div className="App">
      <Router>
   <div className="main">
   <Routes>
    
    <Route exact path="/gksage" element={<Login />} />
    <Route exact path="/home" element={<SageDashboard />} />
    <Route exact path="/tabs" element={<Tabs />} />
    <Route exact path="/logout" element={<Login />} />
    <Route exact path="/Requirementt" element={<RequirementList/>}/>
    <Route exact path="/Forgot" element={<ForgotPassword />} />
    <Route exact path="/userlist" element={<Table />} />
    <Route exact path="/newUser" element={<NewUser />} />
    <Route exact path="/ConsentTable" element={<SalesManagerTable/>} />

   </Routes>
     </div>
     </Router>

    </div>
  );
}

export default App;
