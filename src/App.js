import './App.css';
import React from "react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import RequirementList from "./pages/RequirementList/RequirementList";
import Login from './pages/login/Login';
import Tabs from './Component/featuredinfo/Tabs';
import ForgotPassword from './pages/login/ForgotPassword';
import SageDashboard from './pages/SageDashboard/SageDashboard';
import 'bootstrap/dist/css/bootstrap.min.css';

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

   </Routes>
     </div>
     </Router>

    </div>
  );
}

export default App;
