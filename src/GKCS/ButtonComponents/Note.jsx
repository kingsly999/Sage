import React, { useState, useRef } from 'react';
import { IoMdAttach } from "react-icons/io";
import { Modal } from "react-bootstrap";
import { toast } from "react-toastify";
import axios from 'axios';
import { MdOutlineDeleteOutline } from "react-icons/md";

function Note({show,onHide,leadNumber}) {
    const fileInputRef = useRef();
    const [notesFile, setNotesFile] = useState();
    const[noteDescription,setNoteDescription] = useState(null);
    const[noteFileName,setNoteFileName] = useState(null);

    function clearAllFields(){
        setNotesFile();
        setNoteDescription(null);
        setNoteFileName(null);
    }

    const handleNotesSubmit = async(e) => {
        e.preventDefault();
        

        if(!noteDescription){
            toast.warn("Please enter Description");
            return;
        }
        const id = toast.loading("Please wait...", {});
        let notesJson = JSON.stringify({
            description : noteDescription,
            fileName : noteFileName,
            leadNumber : leadNumber,
        })

        let fd = new FormData();
        fd.append("note",notesJson);
        if(notesFile){
        fd.append("noteDoc",notesFile);
        }

        await axios.post(`${window.baseUrl}Note/storeNote`,fd,{
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type"  :"multipart/form-data"
            },
          })
          .then((res)=>{
            if(res.status === 200){
                toast.update(id, {
                    render:
                      "Notes Added Successfully",
                    type: "success",
                    isLoading: false,
                    autoClose: true,
                    closeButton: true,
                  });
                  onHide();
                  clearAllFields();
            }
          })
          .catch((err)=>{
            toast.update(id, {
                render:
                  "Error while Adding Notes",
                type: "error",
                isLoading: false,
                autoClose: true,
                closeButton: true,
              });
          });


    }
    return (
        <Modal show={show} onHide={()=> {onHide();clearAllFields();}} size="lg">
            <Modal.Header closeButton>
                <div className="row"><span style={{
                    color: "dimgray",
                    fontSize: "20px",
                    fontWeight: "bolder",
                }}>Add notes to your lead!</span></div>
            </Modal.Header>
            <Modal.Body>
                <div className="row">
                    <div className="col">
                        <div className="row">
                            <div className="col col-md-2"></div>
                            <span>Description</span>
                            <div className="col col-md-12">
                                <textarea rows={6} value={noteDescription} onChange={e => setNoteDescription(e.target.value)} style={{ width: "100%", resize: "none",outline:"none"}}></textarea>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col" style={{padding:0}}>
                                <button className="btn " onClick={() => fileInputRef.current.click()} style={{ color: "#0a58ca",outline:"none",border:"none" }}> <IoMdAttach style={{ color: "black" }} /> Attach File</button>
                                <input type="file" onChange={e => { setNotesFile(e.target.files[0]);setNoteFileName(e.target.files[0].name) }} ref={fileInputRef} hidden></input>
                                {notesFile?.name && <span style={{position:"relative"}}>{notesFile?.name}<button className="btn" onClick={() => {setNotesFile(null);setNoteFileName(null)}} style={{ color: "red",position:"absolute",fontSize:"larger",padding:"0",outline:"none",border:"none" }}><MdOutlineDeleteOutline/></button></span>}
                            </div>

                        </div>

                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer>
                <div className="row">
                    <div className="col" style={{ gap: "10px" }}>
                        <button className="btn btn-secondary" onClick={onHide}>Cancel</button>
                    </div>
                    <div className="col">
                        <button className="btn btn-primary" onClick={e => handleNotesSubmit(e)}>Save</button>
                    </div>
                </div>
            </Modal.Footer>
        </Modal>
    )
}

export default Note