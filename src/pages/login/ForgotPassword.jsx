import React, { useState } from "react";
import axios from "axios";
import { makeStyles, createStyles } from "@material-ui/core/styles";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import { useNavigate } from "react-router-dom";
import {
  Typography,
  Button,
  Stepper,
  Step,
  StepLabel,
  TextField,
} from "@material-ui/core";
import { Link } from "react-router-dom";
import "./forgotpassword.css";
import PropTypes from "prop-types";
import { styled } from "@mui/material/styles";
import DoneIcon from "@mui/icons-material/Done";
import EmailIcon from "@mui/icons-material/Email";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import LockResetIcon from "@mui/icons-material/LockReset";
import StepConnector, {
  stepConnectorClasses,
} from "@mui/material/StepConnector";
import { toast} from 'react-toastify';

const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        "linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)",
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        "linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)",
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 6,
    border: 0,
    backgroundColor:
      theme.palette.mode === "dark" ? theme.palette.grey[800] : "#009EEF",
    borderRadius: 1,
  },
}));

const ColorlibStepIconRoot = styled("div")(({ theme, ownerState }) => ({
  backgroundColor:
    theme.palette.mode === "dark" ? theme.palette.grey[700] : "#ccc",
  zIndex: 1,
  color: "#fff",
  width: 50,
  height: 50,
  display: "flex",
  borderRadius: "50%",
  justifyContent: "center",
  alignItems: "center",
  ...(ownerState.active && {
    backgroundImage:
      "linear-gradient( 136deg, rgb(0, 158, 239) 0%, rgb(0, 158, 239) 50%, rgb(0, 158, 239) 100%)",
  }),
  ...(ownerState.completed && {
    backgroundImage:
      "linear-gradient( 136deg, rgb(0, 158, 239) 0%, rgb(0, 158, 239) 50%, rgb(0, 158, 239) 100%)",
  }),
}));

function ColorlibStepIcon(props) {
  const { active, completed, className } = props;

  const icons = {
    1: <EmailIcon />,
    2: <VpnKeyIcon />,
    3: <LockResetIcon />,
    4: <DoneIcon />,
  };

  return (
    <ColorlibStepIconRoot
      ownerState={{ completed, active }}
      className={className}
    >
      {icons[String(props.icon)]}
    </ColorlibStepIconRoot>
  );
}

ColorlibStepIcon.propTypes = {
  /**
   * Whether this step is active.
   * @default false
   */
  active: PropTypes.bool,
  className: PropTypes.string,
  /**
   * Mark the step as completed. Is passed to child components.
   * @default false
   */
  completed: PropTypes.bool,
  /**
   * The label displayed in the step icon.
   */
  icon: PropTypes.node,
};

const useStyles = makeStyles(theme =>
  createStyles({
    root: {
      width: "100%",
    },
    button: {
      marginTop: theme.spacing(1),
      marginRight: theme.spacing(1),
    },
    actionsContainer: {
      marginBottom: theme.spacing(2),
    },
    resetContainer: {
      padding: theme.spacing(3),
    },
  })
);
export default function ForgotPassword() {
 
  const [otp, setOtp] = useState(new Array(4).fill(""));
  const navigate = useNavigate();

  const handleChange = (element, index) => {
    
    if (isNaN(element.value)) return false;
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    //Focus next input
    if (element.nextSibling) {
      element.nextSibling.focus();
    }
  };
  const classes = useStyles();
  const [activeStep, setActiveStep] = React.useState(0);
  const steps = getSteps();

  const handleNext = async () => {
    
    if (activeStep === steps.length - 3) { 
      let emailid12 = document.getElementById("emailid1").value;
      let emid = localStorage.getItem("emailid");
      const config = {
        headers: { "Content-Type": "application/json" },
      };
      
      let data = JSON.stringify({
        to: emid,
        otp: emailid12,
      });
      try{
      let res1 = await axios.post(
      `${window.baseUrl}user/verifyOTP`,
        data,
        config,
        emid
      );
      if (res1.status === 200) {
        document.getElementById("emailid1").value = "";
        setActiveStep(prevActiveStep => prevActiveStep + 1);
      }
    }
    catch(e){
      alert(e.response.data);
      document.getElementById("emailid1").value = "";
    }
    } else if (activeStep === steps.length - 2) {
      const id = toast.loading("Please wait...",{ 
      })
      console.log("finish");
      let newpass = document.getElementById("newpss").value;
      let conpass = document.getElementById("conpss").value;
      let emid1 = localStorage.getItem("emailid");

      if (newpass === conpass) {
        console.log("current step "+{activeStep}+"\tMoving to: "+(activeStep+1));
        setActiveStep(prevActiveStep => prevActiveStep + 1);
        let jspass = JSON.stringify({
          changePassword: newpass,
          to: emid1,
        });
        const config = {
          headers: { "Content-Type": "application/json" },
        };
        try{
        let res2 = await axios.post(
          `${window.baseUrl}user/changePassword`,

          jspass,
          config
        );
        if (res2.status === 200) {
          toast.update(id, { render: "Password updated successfully", type: "success", isLoading: false, autoClose:true,closeButton:true});
          setActiveStep(prevActiveStep => prevActiveStep + 1);
          document.getElementById("forgotPgImg").className = "confirm";
          
        } else {
            toast.update(id, { render: "Error while updating password", type: "error", isLoading: false, autoClose:true,closeButton:true});
        }
      }catch(err){
        toast.update(id, { render: err.response.data, type: "error", isLoading: false, autoClose:true,closeButton:true});
      }
      } else {
        
        toast.update(id, { render: "Password did not match", type: "error", isLoading: false, autoClose:true,closeButton:true});alert("Updated");
      }
    } else {
      let email = document.getElementById("emailid").value;
      console.log(email);
      localStorage.setItem("emailid", email);
      let data = JSON.stringify({
        to: email,
      });

      const config = {
        headers: { "Content-Type": "application/json" },
      };
      const id = toast.loading("Please wait...",{ 
      })
      try{  
      let res3 = await axios.post(
        `${window.baseUrl}user/generateOTP`,
        data,
        config
      );
      console.log(res3);
      if (res3.status === 200) {
        console.log("correct");

        // next step put
        document.getElementById("emailid").value = "";
        setActiveStep(prevActiveStep => prevActiveStep + 1);
      }
      console.log("next");
    }
    catch(err){
      toast.update(id, { render: err.response.data, type: "error", isLoading: false, autoClose:true,closeButton:true});alert("Updated");
    }
    }
  };

  const handleBack = () => {
    setActiveStep(prevActiveStep => prevActiveStep - 1);
  };

  const handleReset = () => {
    navigate("/");
  };
  const resend = () => {
    let email = document.getElementById("emailid").value;
    console.log(email);
    localStorage.setItem("emailid", email);
    let data = JSON.stringify({
      to: email,
    });
    const config = {
      headers: { "Content-Type": "application/json" },
    };
    let res = axios.post(
      `${window.baseUrl}user/generateOTP`,
      data,
      config
    );
    console.log(res);
    if (res.status === 200) {
      console.log("correct");

      // next step put
      setActiveStep(prevActiveStep => prevActiveStep + 1);
    }
  };

  function getSteps() {
    return [
      <b style={{ color: "#009EEF" }}>Submit Email</b>,
      <b style={{ color: "#009EEF" }}>Verify OTP</b>,
      <b style={{ color: "#009EEF" }}>Reset Password</b>,
      <b style={{ color: "#009EEF" }}>Confirmation</b>,
    ];
  }
  function getStepContent(step) {
    switch (step) {
      case 0:
        return (
          
          <form class="emailid">
            <label className="labes">Enter Your Email</label>
            <TextField
              className="texto"
              name="email"
              variant="outlined"
              type="text"
              id="emailid"
        
            ></TextField>
          </form>
        );
      case 1: {
        return (
          <form class="form-group">
            <label className="labes">Enter Your OTP</label>
            <TextField
              className="texto"
              type="text"
              name="otp"
              maxLength="4"
              id="emailid1"
              variant="outlined"
              onChange={e => handleChange(step)}
            ></TextField>
            <br></br>
          </form>
        );
      }
      case 2:
        return (
          <form class="form-group">
            <label className="labes">New Password</label>
            <TextField
              className="texto"
              type="password"
              id="newpss"
              name="password"
              variant="outlined"
              
            ></TextField>
            <br></br>
            <br></br>
            <label className="labes1">Confirm Password</label>
            <TextField
              className="texto"
              type="password"
              id="conpss"
              name="password"
              variant="outlined"
          
            ></TextField>
          </form>
        );
    }
  }

  return (
    <Grid container>
      <Grid item columns={{ xs: 4, md: 12 }}>
        <div className="forgot" id="forgotPgImg"></div>
      </Grid>
      <Grid item columns={{ xs: 4, md: 12 }}>
        <div className="spacing"></div>
        <h3 className="fyp">Forgot </h3>
        <h3 className="fyp1">Your Password?</h3>
        <Stepper
          className="steppo"
          alternativeLabel
          activeStep={activeStep}
          StepConnector={ColorlibConnector}
        >
          {steps.map(label => (
            <Step key={label}>
              <StepLabel StepIconComponent={ColorlibStepIcon}>
                {label}
              </StepLabel>
              <div></div>
            </Step>
          ))}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              <h5> The Password has been Changed </h5>
              <br></br>
              <h5> Successfully</h5>
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Box sx={{ flex: "1 1 auto" }} />
              <Button variant="contained" color="primary" onClick={handleReset}>
                Back to Login
              </Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography>{getStepContent(activeStep)}</Typography>
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleNext}
                className={classes.button}
              >
                {activeStep === steps.length - 2
                  ? "Update Password"
                  : activeStep === steps.length - 3
                  ? "Verify OTP"
                  : "Send OTP"}
              </Button>
            </Box>
            <br></br>
            <h6 className="linked">
              back to
              <Link to={"/"}> Login?</Link>
            </h6>
          </React.Fragment>
        )}
      </Grid>
    </Grid>
  );
}