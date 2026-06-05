import React,{useState} from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Modal } from 'react-bootstrap';
import { MdEmail } from "react-icons/md";
import axios from 'axios';
import { toast } from "react-toastify";


function SendEmail({show,onHide,leadDetails}) {

  SendEmail.modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      [{ 'font': [] }],
      [{ 'size': ['small', false, 'large', 'huge'] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ 'align': '' }, { 'align': 'center' }, { 'align': 'right' }, { 'align': 'justify' }],
      [{ 'list': 'ordered' }, { 'list': 'bullet' },
      { 'indent': '-1' }, { 'indent': '+1' }],
      ['link', 'image', 'video'],
      [{ 'color': [] }, { 'background': [] }],
     
     
    ],
  };
  SendEmail.formats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike', 'blockquote',
    'list', 'bullet', 'indent',
    'link', 'image', 'video', 'color', 'background' ,'align'
  ];
      const [editorContent, setEditorContent] = useState();
      const[subject,setSubject] = useState();
      const[fileUpload,setFileUpload] = useState(null);

      const handleChangeEmail = (value) => {
        setEditorContent(value);
      };

      function clearAllFields(){
        setEditorContent();
        setSubject();
        setFileUpload(null);
      }


      function handleEmailSubmit(e){
        e.preventDefault();
        console.log(editorContent);
        if(!subject){
            toast.warn("Please enter mail subject");
            return
        }
        if(!editorContent){
          toast.warn("Please enter mail body");
          return
        }

        const id = toast.loading("Please wait...", {});

        let json = JSON.stringify({
          from : leadDetails.leads[0].ownerEmail,
          to : leadDetails.emailId,
          body : editorContent,
          subject : subject,
          prospectId : leadDetails.leads[0].prospectId
        })

        let formData = new FormData();
        formData.append("mailObj",json);
        if(fileUpload){
          formData.append("attchmntFile",fileUpload);
        }

        axios.post(`${window.baseUrl}customer/lead/sendMail`,formData,{
          headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "multipart/form-data"
          },
      })
      .then((res) => {
        if(res.status === 200){
          toast.update(id, {
            render: "Mail Sent sucessfully",
            type: "success",
            isLoading: false,
            autoClose: true,
            closeButton: true,
            theme: "colored",
          });
          clearAllFields();
          onHide();
        }
      })
      .catch((err) => {
        toast.update(id, {
          render: "Error while sending Mail",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      })

      }
     
  return (
    <Modal show={show} onHide={()=> {onHide();clearAllFields();}} size="xl" style={{height:"100vh"}}>
        <Modal.Header closeButton>
          <div className="row" style={{ textAlign: "start" }}>
            <span
              style={{
                color: "dimgray",
                fontSize: "20px",
                fontWeight: "bolder",
              }}
            >
              E-Mail{" "}
              <MdEmail style={{ fontSize: "23px", marginBottom: "5px" }} />
            </span>
          </div>
        </Modal.Header>
        <Modal.Body style={{ height: "400px" }}>
          <div className="row">
            {/* <div className="col col-md-5" style={{ textAlign: "end" }}>
              <span style={{ fontWeight: "bolder" }}>From :</span>
              <input
                type="email"
                style={{
                  border: "none",
                  width: "17rem",
                  height: "5vh",
                  marginLeft: "14px",
                  outline: "none",
                }}
                value={leadDetails?.leads[0].ownerEmail}
                disabled
              ></input>
            </div> */}
            <div className="col-3 col-md-2">
              <span style={{ fontWeight: "bolder" }}>To</span>
              </div>
              <div className='col '>
              <input
                type="email"
                style={{
                  border: "none",
                  width: "17rem",
                  height: "5vh",
                  marginLeft: "14px",
                  outline: "none",
                }}
                value={leadDetails?.emailId}
                disabled
              ></input>
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-3 col-md-2" style={{ textAlign: "start" }}>
              <span style={{ fontWeight: "bolder" }}>
                Subject<span style={{ color: "red" }}> *</span>
              </span>
            </div>
            <div className="col">
              {" "}
              <input
                type="email"
                style={{
                  borderRadius: "5px",
                  border: "1.5px solid dimgray",
                  width:"100%",
                  height: "5vh",
                  marginLeft: "-10px",
                  outline: "none",
                }}
                value={subject}
                onChange={e => setSubject(e.target.value)}
              ></input>
            </div>
          </div>
          <div className="row mt-2" style={{height:"265px"}}>
            <div className="col-3 col-md-2" style={{ textAlign: "start" }}>
              <span style={{ fontWeight: "bolder" }}>
                Body<span style={{ color: "red" }}> *</span>
              </span>
            </div>
            <div className="col">
              <ReactQuill
                value={editorContent}
                onChange={handleChangeEmail}
                modules={SendEmail.modules}
                formats={SendEmail.formats}
                style={{ height: "35vh", marginLeft: "-10px" }}
              />
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-3 col-md-2" style={{ textAlign: "start" }}>
              <span style={{fontWeight:"bolder"}}>File Upload</span>
            </div>
            <div className="col">
             
              <input
                type="file"
                style={{
                  width: "17rem",
                  marginLeft: "-10px",
                }}
                onChange={e => setFileUpload(e.target.files[0])}
              ></input>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button type="button" class="btn btn-primary" onClick={e => handleEmailSubmit(e)}>
            Send Email
          </button>
        </Modal.Footer>
      </Modal>
  )
}

export default SendEmail