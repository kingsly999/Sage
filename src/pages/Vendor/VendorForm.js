
import "bootstrap/dist/css/bootstrap.min.css";
import React from "react";
import { useState, useEffect } from "react";
import "./vendorForm.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import SageNMenu from "../../Component/sageNMenu/sageMenu";
import DownloadIcon from "@mui/icons-material/Download";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { FaRegPlusSquare } from "react-icons/fa";
import { toast } from "react-toastify";
import LaunchOutlinedIcon from '@mui/icons-material/LaunchOutlined';
import Form from "react-bootstrap/Form";

import InputGroup from "react-bootstrap/InputGroup";

import {
  BsFillPersonFill,
  BsFillEnvelopeFill,
  BsFillTelephoneFill,
} from "react-icons/bs";
import { FaToggleOff } from "react-icons/fa";
import { FaToggleOn } from "react-icons/fa";

export default function FormsBar() {
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const [vendor_comp_name, setVendor_comp_name] = useState("");
  const [vendor_address, setVendor_address] = useState("");
  const [vendor_location, setVendor_location] = useState("");
  const [reg_form, setReg_form] = useState(null);
  const [comp_doc, setComp_doc] = useState(null);
  const [NDA_attach, setNDA_attach] = useState(null);
  const [vendor_ph_no, setVendor_ph_no] = useState("");
  const [contact_person_name, setContact_person_name] = useState("");
  const [vendor_email, setVendor_email] = useState("");
  const [primaryContactName, setPrimaryContactName] = useState("");
  const [primaryContactMail, setPrimaryContactMail] = useState("");
  const [primaryContactPhone, setPrimaryContactPhone] = useState("");
  const [secondaryContactName, setSecondaryContactName] = useState("");
  const [secondaryContactMail, setSecondaryContactMail] = useState("");
  const [secondaryContactPhone, setSecondaryContactPhone] = useState("");
  const [hide, setHide] = useState(false);
  const [files, setfiles] = useState([]);
  const [filename, setFileName] = useState([]);
  const [style1, setstyle1] = useState(false);
  const [regFormName, setRegFormName] = useState('');
  const [compFormName, setCompFormName] = useState('');
  const [ndaFormName, setNdaFormName] = useState('');
  const [id, setId] = useState(0);
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const[vendorweb,setvendorWeb] = useState("");
  const[gstno,setgstno]=useState("");
  const[gstname,setgstname]=useState("");
  const [vatno, setVatno] = useState();
  const [showGSTFields, setShowGSTFields] = useState(true);

  const handleToggleChange = () => {
    setShowGSTFields((prevShowGSTFields) => !prevShowGSTFields);
    if (!showGSTFields) {
      // Switching from VAT to GST
      setVatno('');
    } else {
      // Switching from GST to VAT
      setgstno('');
      setgstname('');
      
    }
  };

  

  useEffect(() => {
    if (localStorage.getItem("VendorId")) {
      axios
        .get(
          `${window.baseUrl}vendor/get/${localStorage.getItem("VendorId")}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        )
        .then(res => {
          console.log(res.data);
          setHide(true);
          setId(res.data.id);
          setVendor_comp_name(res.data.vendorCompName);
          setVendor_address(res.data.vendorAddress);
          setVendor_email(res.data.vendorEmail);
          setVendor_ph_no(res.data.vendorPhNo);
          setVendor_location(res.data.vendorLocation);
          setContact_person_name(res.data.contactPersonName);
          setRegFormName(res.data.regForm);
          setCompFormName(res.data.compDoc);
          setNdaFormName(res.data.ndaAttach);
          setPrimaryContactName(res.data.primaryContactName);
          setPrimaryContactMail(res.data.primaryContactMail);
          setPrimaryContactPhone(res.data.primaryContactPhone);
          setSecondaryContactName(res.data.secondaryContactName);
          setSecondaryContactMail(res.data.secondaryContactMail);
          setSecondaryContactPhone(res.data.secondaryContactPhone);
          setgstname(res.data.gstName);
          setgstno(res.data. gstNumber);
          setvendorWeb(res.data.venWebLink);
          setVatno(res.data.vatNumber);
          if(res.data.vatNumber.length >0 ){
            setShowGSTFields(false);
          }
        });
    }
  }, []);

  let fileDownload = async fileName => {
    try {
      window.open(
        `${window.baseUrl}vendor/download/oneDrive/certs?id=${id}&fileName=${fileName}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
    } catch (e) {
      console.log(e);
    }
  };

  let fileDelete = async (fileName, fileType) => {
    const Id = toast.loading("Please wait...", {});
    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    };

    console.log(fileName);

    let formData = new FormData();
    formData.append("vendorId", id);
    formData.append("fileName", fileName);
    try {
      let res = await axios.post(
        `${window.baseUrl}vendor/deleteData/oneDrive/certs?vendorId=${id}&fileName=${fileName}&fileType=${fileType}`,
        config
      );
      if (res.status === 200) {
        toast.update(Id, {
          render: "File Deleted Successfully",
          type: "success",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
        if (fileType == "regForm") {
          setRegFormName("");
        }
        if (fileType == "company") {
          setCompFormName("");
        }
        if (fileType == "ndaAttach") {
          setNdaFormName("");
        }
      }
    } catch (e) {
      toast.update(Id, {
        render: "Error while Deleting the File !",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    }
  };

  let handleUpdate = async e => {
    const id = toast.loading("Please wait...", {});
    let data = JSON.stringify({
      id: localStorage.getItem("VendorId"),
      vendorCompName: vendor_comp_name,
      vendorAddress: vendor_address,
      vendorLocation: vendor_location,
      contactPersonName: contact_person_name,
      vendorPhNo: vendor_ph_no,
      vendorEmail: vendor_email,
      regForm: regFormName,
      compDoc: compFormName,
      ndaAttach: ndaFormName,
      primaryContactName: primaryContactName,
      primaryContactMail: primaryContactMail,
      primaryContactPhone: primaryContactPhone,
      secondaryContactName: secondaryContactName,
      secondaryContactMail: secondaryContactMail,
      secondaryContactPhone: secondaryContactPhone,
      gstNumber:gstno,
      gstName:gstname,
      venWebLink : vendorweb,
      vatNumber : vatno
    });
    try {
      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };

      const formData = new FormData();
      // files.push(reg_form);
      // files.push(comp_doc);
      // files.push(NDA_attach);
      // filename.push(
      //   regFormName
      // );
      // filename.push(
      //   compFormName
      // );
      // filename.push(
      //   ndaFormName
      // );
      if (reg_form != null) {
        files.push(reg_form);
      }
      if (comp_doc != null) {
        files.push(comp_doc);
      }
      if (NDA_attach != null) {
        files.push(NDA_attach);
      }
      if (reg_form != null) {
        filename.push(
           regFormName
        );
      }
      if (comp_doc != null) {
        filename.push(
           compFormName
        );
      }
      if (NDA_attach != null) {
        filename.push(
           ndaFormName
        );
      }
      formData.append("vendor", data);
      for (var i = 0; i < files.length; i++) {
        formData.append("files", files[i]);
      }
      formData.append("fileNames", filename);

      if (isValidEmail(vendor_email)) {

        if (
          primaryContactMail.length == 0 ||
          isValidEmail(primaryContactMail)
        ) {

          if (
            secondaryContactMail.length == 0 ||
            isValidEmail(secondaryContactMail)
          ) {

            let res = await axios.post(
              `${window.baseUrl}vendor/updateVendor`,
              formData,
              config
            );

            if (res.status === 200) {
              toast.update(id, {
                render: "Vendor Updated Successfully",
                type: "success",
                isLoading: false,
                autoClose: true,
                closeButton: true,
                theme: "colored",
                progress: undefined,
              });
              navigate("/VendorTable");
            } else {
              toast.update(id, {
                render: "Error while updating Vendor !",
                type: "error",
                isLoading: false,
                autoClose: true,
                closeButton: true,
                theme: "colored",
                progress: undefined,
              });
            }
          } else {
            toast.update(id, {
              render: "Enter valid Secodary Contact Email",
              type: "error",
              isLoading: false,
              autoClose: true,
              closeButton: true,
              theme: "colored",
              progress: undefined,
            });
          }
        } else {
          toast.update(id, {
            render: "Enter valid Primary Contact Email",
            type: "error",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
            progress: undefined,
          });
        }
      } else {
        toast.update(id, {
          render: "Enter valid Email",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
          progress: undefined,
        });
      }
    } catch (err) {
      toast.update(id, {
        render: "Error while updating Vendor !",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
      console.log(err);
    }
  };

  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);

  }




  let handleSubmit = async e => {
    const id = toast.loading("Please wait...", {});

    if (reg_form != null) {
      files.push(reg_form);
    }
    if (comp_doc != null) {
      files.push(comp_doc);
    }
    if (NDA_attach != null) {
      files.push(NDA_attach);
    }
    if (regFormName.length > 0) {
      filename.push(
         regFormName
      );
    }
    if (compFormName.length > 0) {
      filename.push(
         compFormName
      );
    }
    if (ndaFormName.length > 0) {
      filename.push(
         ndaFormName
      );
    }
    console.log(files);
    console.log(filename);
    e.preventDefault();

    let data = JSON.stringify({
      vendorCompName: vendor_comp_name,
      vendorAddress: vendor_address,
      vendorLocation: vendor_location,
      contactPersonName: contact_person_name,
      vendorPhNo: vendor_ph_no,
      vendorEmail: vendor_email,
      regForm: regFormName,
      compDoc: compFormName,
      ndaAttach: ndaFormName,
      primaryContactName: primaryContactName,
      primaryContactMail: primaryContactMail,
      primaryContactPhone: primaryContactPhone,
      secondaryContactName: secondaryContactName,
      secondaryContactMail: secondaryContactMail,
      secondaryContactPhone: secondaryContactPhone,
      gstNumber:gstno,
      gstName:gstname,
      venWebLink : vendorweb,
      vatNumber : vatno
    });


    try {
      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };

      const formData = new FormData();
      formData.append("jsondata", data);
      for (var i = 0; i < files.length; i++) {
        formData.append("files", files[i]);
      }
      formData.append("fileNames", filename);

      if (isValidEmail(vendor_email)) {

        if (primaryContactMail.length == 0 || isValidEmail(primaryContactMail)) {

          if (secondaryContactMail.length == 0 || isValidEmail(secondaryContactMail)) {

            let res = await axios.post(
              `${window.baseUrl}vendor/registerVendor`,
              formData,
              config
            );
            if (res.status === 200) {
              toast.update(id, {
                render: "Vendor Created Successfully",
                type: "success",
                isLoading: false,
                autoClose: true,
                closeButton: true,
                theme: "colored",
                progress: undefined,
              });
              navigate("/VendorTable");
            } else {
              toast.update(id, {
                render: "Error while saving Vendor !",
                type: "error",
                isLoading: false,
                autoClose: true,
                closeButton: true,
                theme: "colored",
                progress: undefined,
              });
            }
          } else {
            toast.update(id, {
              render: "Enter valid Secodary Contact Email",
              type: "error",
              isLoading: false,
              autoClose: true,
              closeButton: true,
              theme: "colored",
              progress: undefined,
            });
          }
        } else {
          toast.update(id, {
            render: "Enter valid Primary Contact Email",
            type: "error",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
            progress: undefined,
          });
        }
      } else {
        toast.update(id, {
          render: "Enter valid Email",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
          progress: undefined,
        });
      }
    } catch (err) {
      toast.update(id, {
        render: "Error while saving Vendor !",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
        progress: undefined,
      });
    }
  };

  return (
    <div>
      {/* <SageNMenu /> */}
      <div>
        <div className="files">Vendor Form</div>
        <div className="row column-gap vendor heightaln">
          <div className="col-12 col-md-8 boxshdow2">
            <div className="row heightaln">
              <div className="col-sm-12 col-md-6 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">
                    Vendor Name
                  </span>
                  <input
                    className="form-control"
                    value={vendor_comp_name}
                    name="vendor_comp_name"
                    id="vendor-name"
                    onChange={e => {
                      setVendor_comp_name(e.target.value);
                    }}
                  />
                </div>
              </div>
              <div className="col-sm-12 col-md-6 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">
                   Vendor Website
                  </span>
                  <input
                    className="form-control"
                    value={vendorweb}
                    name="vendorweb"
                    id="vendor-web"
                    onChange={e => {
                      setvendorWeb(e.target.value);
                    }}
                  ></input>
                  <button style={{border:"none"}}> <a href={vendorweb} target="_blank"><LaunchOutlinedIcon/></a> </button>
                </div>
              </div>
            </div>  
            <div className="row heightaln">
              <div className="col-sm-12 col-md-6 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">
                    Contact Name
                  </span>
                  <input
                    className="form-control"
                    value={contact_person_name}
                    name="contact_person_name"
                    id="contact-name"
                    onChange={e => {
                      setContact_person_name(e.target.value);
                    }}
                  ></input>
                </div>
              </div>
              <div className="col-sm-12 col-md-6 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">
                    Phone Number
                  </span>
                  <input
                    className="form-control"
                    type="tel"
                    value={vendor_ph_no}
                    name="vendor_ph_no"
                    id="vendor-contact"
                    maxLength="20"
                    minLength="10"
                    onChange={e => {
                      setVendor_ph_no(e.target.value);
                    }}
                  ></input>
                </div>
              </div>
            </div>
            <div className="row heightaln">
              <div className="col-sm-12 col-md-6 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">
                    Email ID
                  </span>
                  <input
                    className="form-control"
                    type="email"
                    value={vendor_email}
                    name="vendor_email"
                    id="vendor-email"
                    placeholder="Sales@globalknowledgetech.com"
                    onChange={e => {
                      setVendor_email(e.target.value);
                    }}
                  ></input>
                </div>
              </div>
              <div className="col-sm-12 col-md-6 mt-1">
                <div className=" input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">
                    Location
                  </span>
                  <input
                    className="form-control"
                    type="text"
                    value={vendor_location}
                    name="vendor_location"
                    id="vendor-location"
                    onChange={e => {
                      setVendor_location(e.target.value);
                    }}
                  ></input>
                </div>
              </div>
            </div>

            <div className="row heightaln">
              {/* <div className="col col-sm-12 col-md-4 mt-1"> */}
                <div className=" input-group mt-1">
                  <span className="col col-sm-3 col-md-2 input-group-text">
                    Address
                  </span>
                  <textarea
                    className="form-control"
                    value={vendor_address}
                    name="vendor_address"
                    id="vendor-address"
                    rows="2"
                    onChange={e => {
                      setVendor_address(e.target.value);
                    }}
                  ></textarea>
                </div>
              {/* </div> */}
              </div>

              <div className="row mt-3">
              <div className="col"> {(
                <button type="button" className="btn" style={{ width: "180px" }} onClick={handleToggleChange}>
                  {showGSTFields ? (
                    <>
 
                      GST <FaToggleOff style={{ fontSize: "25px" }} /> VAT
                    </>
                  ) : (
                    <>
                      GST <FaToggleOn style={{ fontSize: "25px" }} /> VAT
                    </>
                  )}
                </button>)}
              </div>
              <div className="col">
                {showGSTFields ? (
 
                  <div className="input-group">
                    <span className="input-group-text col-md-4">
                      GST Number
                    </span>
                    <input
                      className="form-control"
                      aria-label="Default select example"
                      type="text"
                      value={gstno}
                      // name="trainerEmpId"
                      // id="trainerEmpId"
                      // readOnly
                      required
                      onChange={(e) => setgstno(e.target.value)}
                    />
                  </div>) : (<div className="input-group">
                    <span className="input-group-text col-md-4">
                      VAT Number
                    </span>
                    <input
                      className="form-control"
                      aria-label="Default select example"
                      type="text"
                      value={vatno}
                      // name="trainerEmpId"
                      // id="trainerEmpId"
                      // readOnly
                      required
                      onChange={(e) => setVatno(e.target.value)}
                    />
                  </div>
          )}
              </div>
              <div className="col">
                {showGSTFields ? (
                  <div className="input-group">
                    <span className="input-group-text col-md-4">GST Name</span>
                    <input
                      className="form-control"
                      aria-label="Default select example"
                      type="text"
                      value={gstname}
                      // name="trainerEmpId"
                      // id="trainerEmpId"
                      // readOnly
                      required
                      onChange={(e) => setgstname(e.target.value)}
                    />
                  </div>) : (null
                )}
              </div>
            </div>
            <div className="row mt-2" style={{marginLeft:"2px"}}>
              <div className="col-8 col-md-3 bg-primary text-white primaryContactHd">
                Primary Contact
              </div>
            </div>

            <div className="row primaryContactDtaRow">
              <div className="col-12 col-md-4">
                <InputGroup className="mb-3">
                  <InputGroup.Text id="primary-name">
                    {" "}
                    <BsFillPersonFill />
                    Name
                  </InputGroup.Text>

                  <Form.Control
                    placeholder="contact name"
                    aria-label="Username"
                    aria-describedby="primary-name"
                    value={primaryContactName}
                    onChange={e => {
                      setPrimaryContactName(e.target.value);
                    }}
                  />
                </InputGroup>
              </div>

              <div className="col-12 col-md-4">
                <InputGroup className="mb-3">
                  <InputGroup.Text id="primary-email">
                    {" "}
                    <BsFillEnvelopeFill />
                    Email
                  </InputGroup.Text>

                  <Form.Control
                    placeholder="Email"
                    aria-label="Email"
                    aria-describedby="primary-email"
                    value={primaryContactMail}
                    onChange={e => {
                      setPrimaryContactMail(e.target.value);
                    }}
                  />
                </InputGroup>
              </div>

              <div className="col-12 col-md-4">
                <InputGroup className="mb-3">
                  <InputGroup.Text id="primary-phone">
                    {" "}
                    <BsFillTelephoneFill />
                    Phone#
                  </InputGroup.Text>

                  <Form.Control
                    placeholder="Phone #"
                    aria-label="Phone #"
                    aria-describedby="primary-phone"
                    value={primaryContactPhone}
                    type="tel"
                    minLength={10}
                    maxLength={10}
                    onChange={e => {
                      setPrimaryContactPhone(e.target.value);
                    }}
                  />
                </InputGroup>
              </div>
            </div>

            <div className="row" style={{marginLeft:"2px"}}>
              <div className="col-8 col-md-3 bg-primary text-white primaryContactHd">
                Secondary Contact
              </div>
            </div>

            <div className="row primaryContactDtaRow">
              <div className="col-12 col-md-4">
                <InputGroup className="mb-3">
                  <InputGroup.Text id="primary-name">
                    {" "}
                    <BsFillPersonFill />
                    Name
                  </InputGroup.Text>

                  <Form.Control
                    placeholder="contact name"
                    aria-label="Username"
                    aria-describedby="primary-name"
                    value={secondaryContactName}
                    onChange={e => {
                      setSecondaryContactName(e.target.value);
                    }}
                  />
                </InputGroup>
              </div>

              <div className="col-12 col-md-4">
                <InputGroup className="mb-3">
                  <InputGroup.Text id="primary-email">
                    {" "}
                    <BsFillEnvelopeFill />
                    Email
                  </InputGroup.Text>

                  <Form.Control
                    placeholder="Email"
                    aria-label="Email"
                    aria-describedby="primary-email"
                    value={secondaryContactMail}
                    onChange={e => {
                      setSecondaryContactMail(e.target.value);
                    }}
                  />
                </InputGroup>
              </div>

              <div className="col-12 col-md-4">
                <InputGroup className="mb-3">
                  <InputGroup.Text id="primary-phone">
                    {" "}
                    <BsFillTelephoneFill />
                    Phone#
                  </InputGroup.Text>

                  <Form.Control
                    placeholder="Phone #"
                    aria-label="Phone #"
                    aria-describedby="primary-phone"
                    type="tel"
                    minLength={10}
                    maxLength={10}
                    value={secondaryContactPhone}
                    onChange={e => {
                      setSecondaryContactPhone(e.target.value);
                    }}
                  />
                </InputGroup>
              </div>
            </div>
            <div className="row heightaln">
              {hide ? (
                <div className="col-12 col-md-12">
                  <button
                    className="btn btn-primary"
                    onClick={e => {
                      handleUpdate(e);
                    }}
                  >
                    Update
                  </button>{" "}
                </div>
              ) : (
                <div className="col-12 col-md-12">
                  <button
                    className="btn btn-primary"
                    onClick={e => {
                      handleSubmit(e);
                    }}
                  >
                    Save
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="col-12 col-md-3 boxshdow2 vendor1">
            <label className="files">File Uploads(PDF)</label>
            <div className="row heightaln thTxtLeft">
              {regFormName && hide ? (
                <div className="row heightaln">
                  <div className="col-12 col-md-7 thTxtLeft">Reg Form </div>
                  <div className="col-12 col-md-5 ">
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}}
                      onClick={e => fileDownload(regFormName)}
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                      onClick={e => fileDelete(regFormName, "regForm")}
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setReg_form(e.target.files[0]);
                          setRegFormName(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  </div>
                  <div>
                    <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={regFormName}
                      readOnly
                    ></input>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="files">Reg Form </div>
                  <input
                    type="file"
                    name="reg_form"
                    id="file-upload-reg"
                    onChange={e => {
                      setReg_form(e.target.files[0]);
                      setRegFormName(e.target.files[0].name);
                    }}
                  ></input>
                </div>
              )}
            </div>
            <div className="row heightaln thTxtLeft">
              {compFormName && hide ? (
                <div className="row heightaln">
                  <div className="col-12 col-md-7 thTxtLeft">
                    Company Document
                  </div>
                  <div className="col-12 col-md-5">
                    <DownloadIcon
                      className="profileicon" style={{cursor : "pointer"}}
                      onClick={e => fileDownload(compFormName)}
                    />
                    <DeleteOutlineIcon
                      className="profileicon" style={{cursor : "pointer"}}
                      onClick={e => fileDelete(compFormName, "company")}
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setComp_doc(e.target.files[0]);
                          setCompFormName(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  </div>
                  <div>
                    <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={compFormName}
                      readOnly
                    ></input>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="files">Company Document</div>
                  <input
                    type="file"
                    name="comp_doc"
                    id="file-upload-comp"
                    onChange={e => {
                      setComp_doc(e.target.files[0]);
                      setCompFormName(e.target.files[0].name);
                    }}
                  ></input>
                </div>
              )}
            </div>
            <div className="row  heightaln thTxtLeft">
              {ndaFormName && hide ? (
                <div className="row heightaln">
                  <div className="col-12 col-md-7 thTxtLeft">
                    NDA Attachment{" "}
                  </div>
                  <div className="col-12 col-md-5">
                    <DownloadIcon
                      className="profileicon"
                      style={{cursor : "pointer"}}
                      onClick={e => fileDownload(ndaFormName)}
                    />
                    <DeleteOutlineIcon
                      className="profileicon"
                      style={{cursor : "pointer"}}
                      onClick={e => fileDelete(ndaFormName, "ndaAttach")}
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type={"file"}
                        onChange={e => {
                          setNDA_attach(e.target.files[0]);
                          setNdaFormName(e.target.files[0].name);
                        }}
                      ></input>
                      <FaRegPlusSquare style={{cursor : "pointer"}} className="addfile" />
                    </label>
                  </div>
                  <div>
                    <input
                      className="inptTxtWdth"
                      type={"text"}
                      value={ndaFormName}
                      readOnly
                    ></input>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="files">NDA Attachment</div>
                  <input
                    type="file"
                    name="NDA_attach"
                    id="file-upload-nda"
                    onChange={e => {
                      setNDA_attach(e.target.files[0]);
                      setNdaFormName(e.target.files[0].name);
                    }}
                  ></input>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
