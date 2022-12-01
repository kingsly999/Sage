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
    return (
        <div>
            <SageMenu/>
        </div>
    );

}


