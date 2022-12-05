import "./SageDashboard.css";
import SageMenu from "../../Component/sageNMenu/sageMenu";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function SageHome() {
    const navigate = useNavigate();
    useEffect( () => {
        if(!(localStorage.getItem("token"))){
           navigate('/gksage');
          }
        },[]);
        let user_name = localStorage.getItem('user_name');
    return (
        <div>
            <SageMenu/>
            <div className="welcomeMsg1">
                Hello <u><b> {user_name}</b></u>. Welcome to SAGE.
                <br/>We are working on your customized dashboard.
                <br/>Meanwhile, Kindly explore the Menu options available for you.
            </div>
        </div>
    );

}


