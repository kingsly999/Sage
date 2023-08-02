import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { useState, useEffect } from "react";
import DownloadIcon from "@mui/icons-material/Download";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { FaRegPlusSquare } from "react-icons/fa";
import BootstrapTable from "react-bootstrap-table-next";
import paginationFactory from "react-bootstrap-table2-paginator";
import { Form } from "react-bootstrap";
import CertificateTable from "../TrainerRegistery/CertificateTable";
import Popup from "../TrainerRegistery/Popup";
import "./TrainerDetails.css";
import SageNMenu from "../../Component/sageNMenu/sageMenu";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

//Pagination
const pagination = paginationFactory({
  sizePerPage: 5,
  lastPageText: ">>",
  firstPageText: "<<",
  nextPageText: ">",
  prePageText: "<",
  pageStartIndex: 1,
  showTotal: true,
  alwaysShowAllBtns: true,
  onPageChange: function (page, sizePerPage) {
    console.log("page", page);
    console.log("sizePerPage", sizePerPage);
  },
  onSizePerPageChange: function (page, sizePerPage) {
    console.log("page", page);
    console.log("sizePerPage", sizePerPage);
  },
});

export default function Trainer() {
  //Trainer form
  const [trainer_name, setTrainername] = useState();
  const [trainerEmpId, setTrainerempId] = useState();
  const [technology, setTechnology] = useState();
  const [experience, setExperience] = useState();
  const [location, setLocation] = useState();
  const [profile, setProfile] = useState();
  const [trainer_type, setTrainertype] = useState("");
  const [brand, setBrand] = useState();
  const [passport_no, setPassportno] = useState();
  const [costing_india, setCostingIndia] = useState();
  const [nda, setNda] = useState();
  const [phone_no, setPhoneno] = useState();
  const [email, setEmail] = useState();
  const [passport_val, setpassportval] = useState();
  const [costing_abroad, setCostingAbroad] = useState();
  //Certificate
  const [certificate_name, setCertificatename] = useState();
  const [upload_certificate, setUploadcertificate] = useState();
  const [certificatesNames] = useState([]);
  const [uploadCertificates] = useState([]);
  const [technologies, setTechnologies] = useState();
  const [issuer, setIssuer] = useState();
  const [issue_date, setIssuedate] = useState();
  const [expiry_date, setExpirydate] = useState();
  const [id, setId] = useState("");
  //pop-up , certificated
  const [vhide, SetVHide] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [hide, setHide] = useState(false);
  const [trType, setTrType] = useState([]);
  const [profileName, setProfileName] = useState("");
  const [ndaName, setNdaName] = useState("");
  //page navigation
  const navigate = useNavigate();

  //pop-up show hide
  const optionpopup = () => {
    if (trainer_type.toLocaleLowerCase() === "vendor") {
      togglePopup();

      setHide(true);

      SetVHide(true);
    } else if (trainer_type.toLocaleLowerCase() !== "vendor") {
      setTrainertype(trainer_type);

      console.log("TrainerType:" + trainer_type);

      setHide(false);

      SetVHide(false);

      setIsOpen(null);
    }
  };

  const togglePopup = () => {
    console.log("vendor type :" + trainer_type);
    setTrainertype("Vendor" || "VENDOR");
    console.log(trainer_type);
    setIsOpen(!isOpen);
  };
  //add profile
  function addProfileDocs() {
    uploadCertificates.push(profile);
    if (profileName != null) {
      certificatesNames.push(
        profileName.substring(0, profileName.lastIndexOf(".pdf"))
      );
    }
  }
  //add nda
  function addNDADocs() {
    uploadCertificates.push(nda);
    if (ndaName != null) {
      certificatesNames.push(ndaName.substring(0, ndaName.lastIndexOf(".pdf")));
    }
  }
  //vendor table
  const [tableData, setTableData] = useState([]);
  const [mystyle, setmystyle] = useState(false);
  const [mystyle1, setmystyle1] = useState(false);
  const [vendorId] = useState([]);

  //Bootstrap Table Columns
  const columns = [
    { dataField: "id", text: "ID" },
    { dataField: "vendorCompName", text: "VENDOR" },
    { dataField: "contactPersonName", text: "VENDOR CONTACT NAME" },
    { dataField: "vendorPhNo", text: "PHONE NUMBER" },
    { dataField: "vendorLocation", text: "LOCATION" },

    {
      dataField: "remove",
      text: "",
      formatter: (cellContent, row) => {
        return (
          <button
            onClick={e => {
              vendor(row);
              togglePopup();
            }}
          >
            +
          </button>
        );
      },
    },
  ];

  localStorage.getItem("id");

  //Get and set update Data
  useEffect(() => {
    if (window.id) {
      axios
        .get(`${window.baseUrl}trainerdetails/get/${window.id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })
        .then(res => {
          console.log(res.data);
          window.id = localStorage.removeItem("id");
          setId(res.data.id);
          setTrainername(res.data.name);
          setTechnology(res.data.technologies);
          setExperience(res.data.experience);
          setTrainerempId(res.data.trainerEmpId);
          setLocation(res.data.baseLocation);
          setTrainertype(res.data.type);
          setBrand(res.data.brand);
          setPassportno(res.data.passport);
          setCostingIndia(
            Number(res.data.costingIndia).toLocaleString("en-IN")
          );
          setPhoneno(res.data.phone);
          setEmail(res.data.emailId);
          setpassportval(res.data.passport_val);
          setCostingAbroad(
            Number(res.data.costingAbroad).toLocaleString("en-IN")
          );
          setProfileName(res.data.profile);
          setNdaName(res.data.nda);
          localStorage.setItem("id", id);
          window.id = localStorage.getItem("id");
        });
    }
  });

  //email validation
  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }
  //phone number validation
  function isValidPhone(phone_no) {
    return /^\d{10}$/.test(phone_no);
  }

  const lowercaseTrainerType = trainer_type.toLowerCase();
  const lowercaseComparisonValues = ["freelancer", "vendor", "consultant"];

  //Save
  const handleSubmit = async e => {
    const id = toast.loading("Please wait...", {});
    e.preventDefault();
    let data = JSON.stringify({
      name: trainer_name,
      brand: brand,
      baseLocation: location,
      technologies: technology,
      experience: experience,
      type: trainer_type,
      passport: passport_no,
      costingIndia: costing_india,
      costingAbroad: costing_abroad,
      phone: phone_no,
      emailId: email,
      passport_val: passport_val,
      profile: profileName,
      nda: ndaName,
      vendor: vendorId,
      trainerEmpId: ["freelancer", "vendor", "consultant"].includes(
        trainer_type.toLowerCase()
      )
        ? ""
        : trainerEmpId,
    });
    try {
      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };

      const formData = new FormData();
      formData.append("trainer", data);
      addProfileDocs();
      addNDADocs();
      for (let i = 0; i < uploadCertificates.length; i++) {
        formData.append("files", uploadCertificates[i]);
      }
      formData.append("fileNames", certificatesNames);

      if (trainer_name == null || trainer_name.trim() === "") {
        toast.update(id, {
          render: "Trainer Name field is mandatory",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!trainer_type || trainer_name.trim() === "") {
        toast.update(id, {
          render: "Trainer Type field is mandatory",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (phone_no == null || phone_no.trim() === "") {
        toast.update(id, {
          render: "Enter Valid Phone number",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!isValidPhone(phone_no)) {
        toast.update(id, {
          render: "Enter valid Phone number",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (brand == null || brand.trim() === "") {
        toast.update(id, {
          render: "Brand field is mandatory",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (technology == null || technology.trim() === "") {
        toast.update(id, {
          render: "Technology field is mandatory",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (email == null || email.trim() === "") {
        toast.update(id, {
          render: "Email is Mandatory",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!isValidEmail(email)) {
        toast.update(id, {
          render: "Enter valid Email",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (experience == null || experience.trim() === "") {
        toast.update(id, {
          render: "Experience field  is mandatory",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!profileName || profileName.trim() === "") {
        toast.update(id, {
          render: "Please Upload a profile",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (
        !["freelancer", "vendor", "consultant"].includes(
          trainer_type.toLowerCase()
        ) &&
        (!trainerEmpId || trainerEmpId.trim() === "")
      ) {
        toast.update(id, {
          render: "Employee Id field is mandatory",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else {
        let res = await axios.post(
          `${window.baseUrl}trainerdetails/registerTrainer`,
          formData,
          config
        );
        if (res.status === 200) {
          toast.update(id, {
            render: "Trainer Created Successfully",
            type: "success",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
          });
          navigate("/TrainerTable");
        } else {
          toast.update(id, {
            render: "Error while creating Trainer",
            type: "error",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
          });
        }
      }
    } catch (err) {
      console.log("Error:", err);
      toast.update(id, {
        render: "Error while creating Trainer",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    }
  };

  //update
  const handleUpdate = async e => {
    const Id = toast.loading("Please wait...", {});
    e.preventDefault();
    let data = JSON.stringify({
      id: id,
      name: trainer_name,
      brand: brand,
      baseLocation: location,
      technologies: technology,
      experience: experience,
      type: trainer_type,
      passport: passport_no,
      costingIndia: Number(costing_india.replace(/,/g, "")),
      costingAbroad: Number(costing_abroad.replace(/,/g, "")),
      phone: phone_no,
      emailId: email,
      passport_val: passport_val,
      profile: profileName,
      nda: ndaName,
      vendor: vendorId,
      trainerEmpId: ["freelancer", "vendor", "consultant"].includes(
        trainer_type.toLowerCase()
      )
        ? ""
        : trainerEmpId,
    });
    try {
      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };

      console.log(data);

      let formData = new FormData();
      formData.append("trainer", data);
      addProfileDocs();
      addNDADocs();
      for (let i = 0; i < uploadCertificates.length; i++) {
        formData.append("files", uploadCertificates[i]);
      }

      console.log(uploadCertificates);
      formData.append("fileNames", certificatesNames);

      if (!trainer_name) {
        toast.update(Id, {
          render: "Trainer Name field is mandatory",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!trainer_type) {
        toast.update(Id, {
          render: "Trainer Type field is mandatory",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!phone_no) {
        toast.update(Id, {
          render: "Enter Valid Phone number",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!isValidPhone(phone_no)) {
        toast.update(Id, {
          render: "Enter valid Phone number",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!brand) {
        toast.update(Id, {
          render: "Brand field is mandatory",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!technology) {
        toast.update(Id, {
          render: "Technology field is mandatory",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!isValidEmail(email)) {
        toast.update(Id, {
          render: "Enter valid Email",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!email) {
        toast.update(Id, {
          render: "Enter valid Email",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!experience) {
        toast.update(Id, {
          render: "Experience field  is mandatory",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else if (!profileName) {
        toast.update(Id, {
          render: "Please Upload a profile",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      } else {
        let res = await axios.post(
          `${window.baseUrl}trainerdetails/updateTrainer`,
          formData,
          config
        );
        if (res.status === 200) {
          toast.update(Id, {
            render: "Trainer updated Successfully",
            type: "success",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
          });
          navigate("/TrainerTable");
        } else {
          toast.update(Id, {
            render: "Error while updating trainer",
            type: "error",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
          });
        }
      }
    } catch (err) {
      toast.update(Id, {
        render: "Error while updating trainer",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    }
  };

  localStorage.getItem("id");

  //certificate form in update
  async function Addcertificate() {
    const Id = toast.loading("Please wait...", {});
    let data = JSON.stringify({
      id: id,
      certifications: [
        {
          cName: certificate_name,
          issuer: issuer,
          technologies: technologies,
          issuedate: issue_date,
          expirydate: expiry_date,
        },
      ],
    });
    certificatesNames.push(certificate_name);
    uploadCertificates.push(upload_certificate);

    try {
      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      const formData = new FormData();
      formData.append("certificate", data);
      for (let i = 0; i < uploadCertificates.length; i++) {
        formData.append("file", uploadCertificates[i]);
      }
      formData.append("fileName", certificatesNames);
      let res = await axios.post(
        `${window.baseUrl}trainerdetails/updateCertificates`,
        formData,
        config
      );
      if (res.status === 200) {
        toast.update(Id, {
          render: "Certificates uploaded successfully",
          type: "success",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
          progress: undefined,
        });
        navigate("/TrainerTable");
      } else {
        toast.update(Id, {
          render: "Error while uploading certificates",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
          progress: undefined,
        });
      }
    } catch (err) {
      toast.update(Id, {
        render: "Error while uploading certificates",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
        progress: undefined,
      });
    }
  }

  //pop up vendor list
  useEffect(() => {
    axios({
      method: "get",
      url: `${window.baseUrl}vendor/get`,
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }).then(function (response) {
      setTableData(response.data);
      console.log("Vendor Details:", response.data);
    });
  }, []);

  //displaying vendor pop up form
  const vendor = e => {
    vendorId.push(e.id);
    console.log(vendorId);
    document.getElementById("vname").value = e.vendorCompName;
    document.getElementById("vcname").value = e.contactPersonName;
    document.getElementById("vphone").value = e.vendorPhNo;
    document.getElementById("vloc").value = e.vendorLocation;
  };

  //vendor delete from pop
  function deletevendor(vendorId) {
    setTrainertype("");
    vendorId.pop();
    setHide(false);
  }

  //download profile from vendor update
  function profiledownload(id, profile) {
    console.log("PROFILEFiledownload", profile);

    window.open(
      `${window.baseUrl}trainerdetails/download/oneDrive/certs?id=${id}&fileName=${profile}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  }
  //download nda from vendor update
  function editdownload(id, nda) {
    console.log("NDAFileName:", nda);
    window.open(
      `${window.baseUrl}trainerdetails/download/oneDrive/certs?id=${id}&fileName=${nda}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  }
  //delete profile from vendor update
  async function profiledelete(id, profile) {
    const Id = toast.loading("Please wait...", {});
    let res = await axios.post(
      `${window.baseUrl}trainerdetails/deleteData/oneDrive/certs?trainerId=${id}&fileName=${profile}&certId=0`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    if (res.status === 200) {
      toast.update(Id, {
        render: "Profile deleted successfully",
        type: "success",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
      setProfileName("");
    } else {
      toast.update(Id, {
        render: "Error while deleting profile",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    }
  }

  //delete nda from vendor update
  async function editdelete(id, nda) {
    const Id = toast.loading("Please wait...", {});
    let res = await axios.post(
      `${window.baseUrl}trainerdetails/deleteData/oneDrive/certs?trainerId=${id}&fileName=${nda}&certId=0`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    if (res.status === 200) {
      toast.update(Id, {
        render: "NDA deleted successfully",
        type: "success",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
      setNdaName("");
    } else {
      toast.update(Id, {
        render: "Error while deleting NDA",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    }
  }

  //getting trainer type in dropdown
  useEffect(() => {
    axios({
      method: "get",
      url: `${window.baseUrl}utility/get/trnrtyp`,

      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }).then(function (response) {
      setTrType(response.data);
    });
  }, []);

  return (
    <div>
      <SageNMenu />
      <div>
        <div className="row col-gap  p-5">
          <div className="col-md-9 p-2  shadow-sm border bg-body rounded-4">
            <h4 className="mt-2">Trainer</h4>

            <div className="row mt-3">
              <div className="col">
                <div className="input-group">
                  <span className="input-group-text col-md-4">
                    Trainer Name<span style={{ color: "red" }}>*</span>
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="text"
                    pattern="[A-Za-z ]{3,30}"
                    value={trainer_name}
                    name="trainer_name"
                    id="trainer-name"
                    required
                    onChange={e => setTrainername(e.target.value)}
                    title="Trainer Name size should be 3-30 characters"
                  ></input>
                </div>
              </div>
              <div className="col">
                <div className="input-group">
                  <span className="input-group-text col-md-4">
                    Trainer Type<span style={{ color: "red" }}>*</span>
                  </span>
                  <select
                    class="form-control"
                    aria-label="Default select example"
                    onClick={optionpopup}
                    id="Trainer_type"
                    title="Please enter the Trainer Type"
                    required
                    value={trainer_type}
                    onChange={e => {
                      setTrainertype(e.target.value);
                    }}
                  >
                    {" "}
                    <option align="center"></option>
                    {trType.map(lead => (
                      <option value={lead.value}>{lead.value}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="col">
                <div className="input-group">
                  <span className="input-group-text col-md-4">
                    Phone No<span style={{ color: "red" }}>*</span>
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="contact"
                    minLength={10}
                    maxLength={10}
                    value={phone_no}
                    name="phone_no"
                    id="phn"
                    placeholder="XXXXX XXXXX"
                    required
                    title="Please enter the valid number"
                    onChange={e => setPhoneno(e.target.value)}
                  ></input>
                </div>
              </div>
            </div>

            <div className="row mt-3">
              <div className="col">
                <div className="input-group">
                  <span className="input-group-text col-md-4">
                    Brand<span style={{ color: "red" }}>*</span>
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    pattern="[A-Za-z ]{3,30}"
                    title="Brand size should be 3-30  characters"
                    type="text"
                    value={brand}
                    name="brand"
                    id="brand"
                    required
                    onChange={e => setBrand(e.target.value)}
                  ></input>
                </div>
              </div>
              <div className="col">
                <div className="input-group">
                  <span className="input-group-text col-md-4">
                    Technology<span style={{ color: "red" }}>*</span>
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    pattern="[A-Za-z ]{2,30}"
                    title="Please Enter the valid course"
                    type="text"
                    value={technology}
                    name="technology"
                    id="trtechnology"
                    required
                    onChange={e => setTechnology(e.target.value)}
                  ></input>
                </div>
              </div>
              <div className="col">
                <div className="input-group">
                  <span className="input-group-text col-md-4">
                    Email<span style={{ color: "red" }}>*</span>
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    pattern="[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,63}$"
                    title="Please enter the valid email"
                    type="email"
                    value={email}
                    name="email"
                    id="email"
                    placeholder="sales@globalknowledgetech.com"
                    required
                    onChange={e => setEmail(e.target.value)}
                  ></input>
                </div>
              </div>
            </div>
            <div className="row mt-3">
              <div className="col">
                <div className="input-group">
                  <span className="input-group-text col-md-4">
                    Experience<span style={{ color: "red" }}>*</span>
                  </span>
                  <input
                    className="form-control"
                    aria-label="Default select example"
                    type="number"
                    value={experience}
                    name="experience"
                    id="experience"
                    title="Please enter the Experience"
                    minlength="10"
                    required
                    onChange={e => setExperience(e.target.value)}
                  ></input>
                </div>
              </div>
              <div className="col">
                <div className="input-group">
                  <span className="input-group-text col-md-4">Passport No</span>
                  <input
                    className="form-control"
                    aria-label="Default select example"
                    pattern="[A-Z]{1}[0-9]{7}"
                    title="Please enter valid passport number"
                    type="text"
                    value={passport_no}
                    name="passport_no"
                    id="passport_no"
                    onChange={e => setPassportno(e.target.value)}
                  ></input>
                </div>
              </div>
              <div className="col">
                <div className="input-group">
                  <span className="input-group-text col-md-4">
                    Passport Val
                  </span>
                  <input
                    className="form-control"
                    aria-label="Default select example"
                    type="text"
                    value={passport_val}
                    name="passport_val"
                    id="passportval"
                    title="Please enter the  Passport Val"
                    onChange={e => setpassportval(e.target.value)}
                  ></input>
                </div>
              </div>
            </div>
            <div className="row mt-3">
              <div className="col">
                <div className="input-group">
                  <span className="input-group-text col-md-4">Location</span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="text"
                    value={location}
                    name="location"
                    id="location"
                    title="Please enter the Location"
                    onChange={e => setLocation(e.target.value)}
                  ></input>
                </div>
              </div>

              <div className="col">
                <div className="input-group">
                  <span className="input-group-text col-md-4">
                    Costing India
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="text"
                    value={costing_india}
                    style={{ textAlign: "right" }}
                    name="costing_india"
                    id="costing_india"
                    title="please enter the Costing India"
                    onChange={e => setCostingIndia(e.target.value)}
                  ></input>
                </div>
              </div>
              <div className="col">
                <div className="input-group">
                  <span className="input-group-text col-md-4">
                    Costing Abroad
                  </span>
                  <input
                    class="form-control"
                    aria-label="Default select example"
                    type="text"
                    value={costing_abroad}
                    style={{ textAlign: "right" }}
                    name="costing_abroad"
                    id="costing"
                    title="please enter the Costing Abroad"
                    onChange={e => setCostingAbroad(e.target.value)}
                  ></input>
                </div>
              </div>
            </div>

            {window.id != null ? (
              !lowercaseComparisonValues.includes(lowercaseTrainerType) ? (
                <div className="row mt-3">
                  <div className="col">
                    <div className="input-group">
                      <span className="input-group-text col-md-4">
                        Employee Id<span style={{ color: "red" }}>*</span>
                      </span>
                      <input
                        className="form-control"
                        aria-label="Default select example"
                        type="text"
                        value={trainerEmpId}
                        name="trainerEmpId"
                        id="trainerEmpId"
                        readOnly
                        required
                        onChange={e => setTrainerempId(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col"></div>
                  <div className="col"></div>
                </div>
              ) : null
            ) : !lowercaseComparisonValues.includes(lowercaseTrainerType) ? (
              <div className="row mt-3">
                <div className="col">
                  <div className="input-group">
                    <span className="input-group-text col-md-4">
                      Employee Id<span style={{ color: "red" }}>*</span>
                    </span>
                    <input
                      className="form-control"
                      aria-label="Default select example"
                      type="text"
                      value={trainerEmpId}
                      name="trainerEmpId"
                      id="trainerEmpId"
                      required
                      onChange={e => setTrainerempId(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col"></div>
                <div className="col"></div>
              </div>
            ) : null}

            <div className="row mt-3 p-2">
              <div className="col">
                {window.id != null ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={e => {
                      handleUpdate(e);
                    }}
                  >
                    Update
                  </button>
                ) : null}
              </div>
            </div>

            <div className="row">
              {window.id == null ? (
                <div>
                  <button
                    className="btn btn-primary"
                    type="button"
                    onClick={handleSubmit}
                  >
                    Save
                  </button>
                </div>
              ) : null}
            </div>
          </div>
          <div className="col-12 col-md-2 boxshadow">
            <div className="row">
              <div className="col-12 col-md-12">
                <h6> File Uploads </h6>
              </div>
            </div>

            <div className="row">
              {window.id == null ? (
                <div className="col-12 col-md-12 thTextLeft">
                  Profile<span style={{ color: "red" }}>*</span>
                  <Form.Group controlId="formFileSm" className="mb-3">
                    <Form.Control
                      style={{ color: mystyle1 ? "white" : "black" }}
                      type="file"
                      size="sm"
                      name="profile"
                      id="profile"
                      title="Please Upload a profile"
                      required
                      onChange={e => {
                        if (e.target.files[0].size > 5242880) {
                          setmystyle1(true);
                          toast.update(id, {
                            render: "choose file less than 5 mb",
                            type: "alert",
                            isLoading: false,
                            autoClose: true,
                            closeButton: true,
                          });
                          localStorage.removeItem("ProfileName");
                          console.log("sizertn", e.target.files[0]);
                          console.log(localStorage.getItem("ProfileName"));
                          return false;
                        } else {
                          setmystyle1(false);
                          toast.update(id, {
                            render: "file choosen",
                            type: "alert",
                            isLoading: false,
                            autoClose: true,
                            closeButton: true,
                          });

                          setProfile(e.target.files[0]);
                          setProfileName(e.target.files[0].name);
                        }
                      }}
                    />
                  </Form.Group>
                </div>
              ) : null}
            </div>

            {window.id == null ? (
              <div className="row">
                <div className="col-12 col-md-12 thTextLeft">
                  NDA
                  <Form.Group controlId="formFileSm" className="mb-3">
                    <Form.Control
                      style={{ color: mystyle }}
                      type="file"
                      size="sm"
                      name="nda"
                      id="nda"
                      onChange={e => {
                        if (e.target.files[0].size > 5242880) {
                          setmystyle(true);
                          toast.update(id, {
                            render: "choose file less than 5 mb",
                            type: "alert",
                            isLoading: false,
                            autoClose: true,
                            closeButton: true,
                          });

                          localStorage.removeItem("NdaName");
                          console.log("sizertn", e.target.files[0]);
                          console.log(localStorage.getItem("NdaName"));
                          return false;
                        } else {
                          setmystyle1(false);
                          toast.update(id, {
                            render: "file choosen",
                            type: "alert",
                            isLoading: false,
                            autoClose: true,
                            closeButton: true,
                          });

                          setNda(e.target.files[0]);
                          setNdaName(e.target.files[0].name);
                        }
                      }}
                    />
                  </Form.Group>
                </div>
              </div>
            ) : null}

            {window.id != null ? (
              <div>
                <div className="row mt-3">
                  <div className="col-12 col-md-7  thTextLeft">
                    Profile<span style={{ color: "red" }}>*</span>
                  </div>
                  <div className="col-12 col-md-5  thTextLeft">
                    <DownloadIcon
                      className="profileicon"
                      onClick={e => {
                        profiledownload(id, profileName);
                      }}
                    />
                    <DeleteOutlineIcon
                      className="profileicon"
                      onClick={e => {
                        profiledelete(id, profileName);
                      }}
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        type="file"
                        name="profile"
                        id="profile"
                        required
                        onChange={e => {
                          if (e.target.files[0].size > 5242880) {
                            setmystyle1(true);
                            toast.update(id, {
                              render: "choose file less than 5 mb",
                              type: "alert",
                              isLoading: false,
                              autoClose: true,
                              closeButton: true,
                            });
                            localStorage.removeItem("ProfileName");
                            console.log("sizertn", e.target.files[0]);
                            console.log(localStorage.getItem("ProfileName"));
                            return false;
                          } else {
                            setmystyle1(false);
                            toast.update(id, {
                              render: "file choosen",
                              type: "alert",
                              isLoading: false,
                              autoClose: true,
                              closeButton: true,
                            });

                            setProfile(e.target.files[0]);
                            setProfileName(e.target.files[0].name);
                            localStorage.setItem(
                              "ProfileName",
                              e.target.files[0].name
                            );
                          }
                        }}
                      ></input>
                      <FaRegPlusSquare
                        className="addfile"
                        icon="fa-sharp fa-solid fa-face-awesome"
                      />
                    </label>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 col-md-12  thTextLeft">
                    <input
                      type="text"
                      className="form-control"
                      value={profileName}
                      id="profile"
                      required
                    ></input>
                  </div>
                </div>
              </div>
            ) : null}
            {window.id != null ? (
              <div>
                <div className="row mt-5">
                  <div className="col-12 col-md-7  thTextLeft">NDA</div>
                  <div className="col-12 col-md-5  thTextLeft">
                    <DownloadIcon
                      className="profileicon"
                      onClick={e => {
                        editdownload(id, ndaName);
                      }}
                    />
                    <DeleteOutlineIcon
                      className="profileicon"
                      onClick={e => {
                        editdelete(id, ndaName);
                      }}
                    />
                    <label>
                      <input
                        style={{ display: "none" }}
                        className="form-control"
                        type="file"
                        name="nda"
                        id="nda"
                        onChange={e => {
                          if (e.target.files[0].size > 5242880) {
                            setmystyle(true);
                            toast.update(id, {
                              render: "choose file less than 5 mb",
                              type: "alert",
                              isLoading: false,
                              autoClose: true,
                              closeButton: true,
                            });

                            localStorage.removeItem("NdaName");
                            console.log("sizertn", e.target.files[0]);
                            console.log(localStorage.getItem("NdaName"));
                            return false;
                          } else {
                            setmystyle(false);
                            setNda(e.target.files[0]);
                            setNdaName(e.target.files[0].name);
                            localStorage.setItem(
                              "NdaName",
                              e.target.files[0].name
                            );
                            toast.update(id, {
                              render: "file choosen",
                              type: "alert",
                              isLoading: false,
                              autoClose: true,
                              closeButton: true,
                            });
                            console.log("file", e.target.files[0]);
                          }
                        }}
                      ></input>
                      <FaRegPlusSquare
                        className="addfile"
                        icon="fa-sharp fa-solid fa-face-awesome"
                      />
                    </label>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 col-md-12  thTextLeft">
                    <input
                      type="text"
                      className="form-control"
                      value={ndaName}
                      id="nda"
                      required
                      onChange={e => {
                        if (e.target.files[0].size > 5242880) {
                          return false;
                        } else {
                          setNda(e.target.value);
                        }
                      }}
                    ></input>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
          <br />
          {hide ? (
            <div className="row">
              {vhide ? (
                <div className="col-10 col-md-9 mt-3 boxshadow vendortable">
                  <div className="row px-5 mt-2 column-width-trainer">
                    <div className="text-center">
                      <h5> Vendor Details </h5>
                    </div>
                    <div className="row mt-1 px-2">
                      <div className="col-md input-group">
                        <span className="col-md-4 col-sm-2 input-group-text">
                          Vendor name{" "}
                        </span>
                        <input
                          className=" col-md form-control"
                          type="text"
                          name="vname"
                          id="vname"
                        ></input>
                      </div>
                      <div className="col-md input-group">
                        <span className="col-md-4 col-sm-2 input-group-text">
                          {" "}
                          Vendor contact name
                        </span>
                        <input
                          className="col-md form-control"
                          type="text"
                          name="vcname"
                          id="vcname"
                        ></input>
                      </div>
                    </div>
                    <div className="row mt-2 px-2">
                      <div className="col-md input-group">
                        <span className="col-md-4 col-sm-2 input-group-text ">
                          Phone Number
                        </span>
                        <input
                          className="col-md form-control"
                          type="contact"
                          minLength={10}
                          maxLength={10}
                          name="vphone"
                          id="vphone"
                        ></input>
                      </div>
                      <div className="col-md input-group">
                        <span className="col-md-4 col-sm-2 input-group-text">
                          Location
                        </span>
                        <input
                          className="col-md form-control"
                          type="text"
                          name="vloc"
                          id="vloc"
                        ></input>
                      </div>
                    </div>

                    <div className="col-6 col-md-2 mt-3 ms-auto">
                      <DeleteOutlineIcon
                        onClick={() => {
                          deletevendor(vendorId);
                          SetVHide(!vhide);
                        }}
                      />
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {window.id != null ? (
            <div className="row">
              <div className="row px-4 column-gap-trainer">
                <div className="col-12  text-center">
                  <h3> Certificate </h3>
                </div>
              </div>

              <div className="row col-gap column-width-trainer">
                <div className="col-12 col-md-3 boxshadow">
                  <div>
                    <div className="row mt-1 px-2">
                      <div className="input-group">
                        <span className=" col col-sm-2 col-md-5 input-group-text">
                          Certificate Name
                        </span>

                        <input
                          className="form-control"
                          type="text"
                          value={certificate_name}
                          name="c_name"
                          id="c_name"
                          required
                          onChange={e => setCertificatename(e.target.value)}
                        ></input>
                      </div>
                    </div>
                    <div className="row mt-1 px-2">
                      <div className="input-group">
                        <span className=" col col-sm-2 col-md-5 input-group-text">
                          Technology
                        </span>
                        <input
                          className="form-control"
                          type="text"
                          value={technologies}
                          name="certechnology"
                          id="certechnology"
                          required
                          onChange={e => setTechnologies(e.target.value)}
                        ></input>
                      </div>
                    </div>

                    <div className="row mt-1 px-2">
                      <div className="input-group">
                        <span className=" col col-sm-2 col-md-5 input-group-text">
                          Issuer
                        </span>
                        <input
                          className="form-control"
                          type="text"
                          value={issuer}
                          name="issuer"
                          id="issuer"
                          required
                          onChange={e => setIssuer(e.target.value)}
                        ></input>
                      </div>
                    </div>

                    <div className="row mt-1 px-2">
                      <div className="input-group">
                        <span className=" col col-sm-2 col-md-5 input-group-text">
                          Issue Date
                        </span>
                        <input
                          className="form-control"
                          type="date"
                          value={issue_date}
                          name="issuedate"
                          id="issuedate"
                          required
                          onChange={e => setIssuedate(e.target.value)}
                        ></input>
                      </div>
                    </div>

                    <div className="row mt-1 px-2">
                      <div className="input-group">
                        <span className=" col col-sm-2 col-md-5 input-group-text">
                          Expiry Date
                        </span>
                        <input
                          className="form-control"
                          type="date"
                          value={expiry_date}
                          name="expirydate"
                          id="expirydate"
                          required
                          onChange={e => setExpirydate(e.target.value)}
                        ></input>
                      </div>
                    </div>

                    <div className="row mt-1 px-2">
                      <div className="input-group">
                        <span className=" col col-sm-2 col-md-5 input-group-text">
                          Upload Certificate
                        </span>
                        <Form.Control
                          type="file"
                          name="cer-upload-certificate"
                          id="cer-upload-certificate"
                          required
                          onChange={e =>
                            setUploadcertificate(e.target.files[0])
                          }
                        ></Form.Control>
                      </div>

                      <div>
                        <button
                          className="btn btn-primary"
                          onClick={() => {
                            Addcertificate();
                          }}
                        >
                          SUBMIT
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-8 boxshadow">
                  <CertificateTable className="table-responsive-sm" />
                </div>
              </div>
            </div>
          ) : null}
          <br />
          <div className="row ">
            {isOpen && (
              <Popup
                handleClose={togglePopup}
                content={
                  <div>
                    <h4 className="vendorlist">VENDOR LIST</h4>
                    <BootstrapTable
                      true
                      keyField="id"
                      data={tableData}
                      columns={columns}
                      pagination={pagination}
                      noDataIndication="Table is Empty"
                    />
                  </div>
                }
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
