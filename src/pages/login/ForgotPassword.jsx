import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { makeStyles, Theme, createStyles } from "@material-ui/core/styles";
import Stepper from "@material-ui/core/Stepper";
import Step from "@material-ui/core/Step";
import StepLabel from "@material-ui/core/StepLabel";
import StepContent from "@material-ui/core/StepContent";
import Button from "@material-ui/core/Button";
import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";
import axios from "axios";
import "./forgotpassword.css";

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

function getSteps() {
  return [
    <b style={{ color: "#2D62ED" }}>Enter Your Email</b>,
    <b style={{ color: "#2D62ED" }}>Enter the OTP</b>,
    <b style={{ color: "#2D62ED" }}>Enter the New Password</b>,
  ];
}
function getStepContent(step) {
  switch (step) {
    case 0:
      return (
        <form class="emailid">
          {/* <label>Email</label> */}
          <input
            name="email"
            type="text"
            id="emailid"
            placeholder="Email"
          ></input>
          <br></br>
        </form>
      );
    case 1: {
      return (
        <form class="form-group">
          {/* <label>OTP</label> */}
          <input
            type="text"
            name="otp"
            maxLength="4"
            id="emailid1"
            // key={index}
            // value={data}
            placeholder="Enter the OTP"
            // onChange={e => handleChange(e.target, index)}
            // onFocus={e => e.target.select()}
          ></input>
          <br></br>
        </form>
      );
    }
    case 2:
      return (
        <form class="form-group">
          {/* <label>New Password</label> */}
          <input
            type="password"
            id="newpss"
            name="password"
            placeholder="New Password"
            // value={input.password}
            // onChange={onInputChange}
            // onBlur={validateInput}
          ></input>
          <br></br>
          {/* <label>Confirm Password</label> */}
          <input
            // pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2, 3}$"
            type="password"
            id="conpss"
            name="password"
            placeholder="Confirm Password"
            // value={input.password}
            // onChange={onInputChange}
            // onBlur={validateInput}
          ></input>
        </form>
      );
    default:
      return "Unknown step";
  }
}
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

  // const handleSendOtp = () => {
  //   setActiveStep(prevActiveStep => prevActiveStep + 1);
  // };
  // const handleSubmit = () => {
  //   setActiveStep(prevActiveStep => prevActiveStep + 2);
  // };
  const handleNext = async () => {
    if (activeStep === steps.length - 2) {
      console.log("submit");
      let emailid12 = document.getElementById("emailid1").value;
      let emid = localStorage.getItem("emailid");
      const config = {
        headers: { "Content-Type": "application/json" },
      };
      let data = JSON.stringify({
        to: emid,
        otp: emailid12,
      });
      let res = await axios.post(
        `${window.baseUrl}user/verifyOTP`,
        data,
        config,
        emid
      );
      if (res.status === 200) {
        setActiveStep(prevActiveStep => prevActiveStep + 1);
      }
    } else if (activeStep === steps.length - 1) {
      console.log("finish");
      let newpass = document.getElementById("newpss").value;
      let conpass = document.getElementById("conpss").value;
      let emid1 = localStorage.getItem("emailid");

      if (newpass === conpass) {
        // setActiveStep(prevActiveStep => prevActiveStep + 1);
        console.log("password match");
        let jspass = JSON.stringify({
          changePassword: newpass,
          to: emid1,
        });
        const config = {
          headers: { "Content-Type": "application/json" },
        };
        
        let res = await axios.put(
          `${window.baseUrl}user/changePassword`,

          jspass,
          config
        );
        console.log("res");
        console.log(res);
        
        if (res.status === 200) {
          setActiveStep(prevActiveStep => prevActiveStep + 1);
          alert("password changed successfully");
          navigate("/gksage");
          console.log("put success");
        }else if(res.status === 400){
          setActiveStep(prevActiveStep => prevActiveStep + 1);
          alert("Current password is same as previous");
          navigate("/gksage");
         
        } 
        else {
          console.log("not put");
        }
      
      } else {
        console.log("wrong");
        alert("Password didn't match");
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
      let res = await axios.post(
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
      console.log("next");
    }
  };

  const handleBack = () => {
    setActiveStep(prevActiveStep => prevActiveStep - 1);
  };

  const handleReset = () => {
    // setActiveStep(0);
    navigate("/gksage");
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
  return (
    <div className={classes.root}>
      <h3 className="vh3">
        Reset Password -{" "}
        <a className="backlog" href="/gksage">
          Back to Sage Login
        </a>
      </h3>

      <Stepper activeStep={activeStep} orientation="vertical">
        {steps.map((label, index) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
            <StepContent>
              <Typography>{getStepContent(index)}</Typography>
              <div className={classes.actionsContainer}>
                <div>
                  {/* <Button onClick={resend}>resend OTP</Button> */}
                  {/* <Button
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    className={classes.button}
                  >
                    Back
                  </Button> */}

                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleNext}
                    className={classes.button}
                  >
                    {activeStep === steps.length - 1
                      ? "Update Password"
                      : activeStep === steps.length - 2
                      ? "Verify OTP"
                      : "Send OTP"}

                    {/* {activeStep === steps.length - 2 ? "Next" : "Submit"} */}
                  </Button>
                </div>
              </div>
            </StepContent>
          </Step>
        ))}
      </Stepper>
      {activeStep === steps.length && (
        <Paper square elevation={0} className={classes.resetContainer}>
          <Typography>The Password has been Changed</Typography>
          <Button onClick={handleReset} className={classes.button}>
            Back to Login
          </Button>
        </Paper>
      )}
    </div>
  );
}
