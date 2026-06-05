import React, { useState, useEffect } from 'react';
import { Modal } from 'react-bootstrap';
import axios from 'axios';
import { toast } from 'react-toastify';
import { IoMdAddCircleOutline } from "react-icons/io";
import { IoIosClose } from "react-icons/io";

function AddToList({ show, onHide, leadDetails }) {

    const [isNewListSelected, setIsNewListSelected] = useState(false);
    const [selectedListName, setSelectedListName] = useState();
    const [newListName, setNewListName] = useState();
    const [availableLists, setAvailableLists] = useState([]);

    useEffect(() => {
        axios.get(`${window.baseUrl}customer/leads/get/leadsList`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        })
            .then((res) => {
                setAvailableLists(res.data);
            })
    }, [show]);

    // Handler for radio button click
    const handleRadioChange = (event) => {
        if (event.target.value === "newList") {
            setIsNewListSelected(true);


        } else {
            setIsNewListSelected(false);
            setSelectedListName(event.target.value);
        }

    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedListName) {
            toast.warn("Please select a list");
            return
        }
        const id = toast.loading("Please wait...", {});
        let leadNumber = leadDetails.leads[0].leadNumber.toString();
        if(isNewListSelected){
        let jsonData = {
            lstName: selectedListName,
            ownerId: leadDetails.leads[0].ownerId,
            leadIds: leadNumber
        }
            axios.post(`${window.baseUrl}customer/lead/addToList`, jsonData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                    "Content-Type": "application/json"
                },
            })
                .then((res) => {
                    if (res.status === 200) {
                        toast.update(id, {
                            render: "Added to List",
                            type: "success",
                            isLoading: false,
                            autoClose: true,
                            closeButton: true,
                            theme: "colored",
                          });
                        onHide();
                    }
                })
                .catch(()=>{
                    toast.update(id, {
                        render: "Error while adding to List",
                        type: "error",
                        isLoading: false,
                        autoClose: true,
                        closeButton: true,
                        theme: "colored",
                      });
                })
        }
        else{
            
            let jsonData = {
                "leadIds" : leadNumber,
                "lstName" : selectedListName,
                "ownerId" : leadDetails.leads[0].ownerId
            }

            axios.post(`${window.baseUrl}customer/lead/updateLeadList`, jsonData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                    "Content-Type": "application/json"
                },
            })
                .then((res) => {
                    if (res.status === 200) {
                        toast.update(id, {
                            render: "Added to List",
                            type: "success",
                            isLoading: false,
                            autoClose: true,
                            closeButton: true,
                            theme: "colored",
                          });
                        onHide();
                        clearAllFields();
                    }
                })
                .catch(()=>{
                    toast.update(id, {
                        render: "Error while adding to List",
                        type: "error",
                        isLoading: false,
                        autoClose: true,
                        closeButton: true,
                        theme: "colored",
                      });
                })
        }

        
    }

    function clearAllFields(){
        setIsNewListSelected(false);
        setNewListName();
        setSelectedListName();
    }
    return (
        <Modal show={show} onHide={() => {onHide();clearAllFields()}} size="sm"  style={{fontSize:"12px"}}>
            <Modal.Header closeButton>
                <div className="row"><span style={{
                    color: "dimgray",
                    fontSize: "12px",
                    fontWeight: "bolder",
                }}>Add to List</span></div>
            </Modal.Header>
            <Modal.Body>
                <div className='container-fluid'>
                    <div className="row">
                        <div className='row'>
                            {/* <div className="col-1 col-md-1" style={{ textAlign: "end" }}>
                                <input
                                    type="radio"
                                    id="newList"
                                    name="listOption"
                                    value="newList"
                                    onChange={handleRadioChange}
                                    style={{height:"0.6rem"}}
                                />
                            </div> */}
                            <div className="col col-md-12">
                                <div className="row">
                                    <div className="col col-md-3"> <button className='btn' style={{fontWeight:"bold"}} onClick={e => setIsNewListSelected(true)}><IoMdAddCircleOutline /></button></div>
                                    {isNewListSelected && <div className="col col-md-9" style={{display:"flex",alignItems:"center"}}><input type="text" value={newListName} placeholder='New List Name'style={{
                  borderRadius: "5px",
                  border: "1.5px solid dimgray",
                  height: "5vh",
                  outline: "none",
                  width:"100%"
                }} onChange={e => setSelectedListName(e.target.value)} id="newListName" name="newListName" /> <button className='btn' onClick={()=> setIsNewListSelected(false)} style={{outline:"none",border:"none"}}><IoIosClose /></button></div>}
                                </div>
                            </div>
                        </div>
                        {(availableLists.length>0 && !isNewListSelected) && <><div className='row mt-2'><span><u>Available Lists :</u></span></div> 
                        {availableLists.map(availableLst =>
                            <div className='row' >
                                <div className="col-1 col-md-1" style={{ textAlign: "end" }}>
                                    <input
                                        type="radio"
                                        id={availableLst.lstName}
                                        name="listOption"
                                        value={availableLst.lstName}
                                        onChange={handleRadioChange}
                                        style={{height:"0.6rem"}}
                                    />
                                </div>

                                <div className="col col-md-8"><label htmlFor={availableLst.lstName}>{availableLst.lstName}</label></div>
                            </div>
                        )}
                        </> 
                    }


                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer>
                <div className="row">
                    <div className="col" style={{ gap: "10px" }}>
                        <button className="btn btn-secondary" onClick={onHide}  style={{fontSize:"12px"}}>Cancel</button>
                    </div>
                    <div className="col">
                        <button className="btn btn-primary" onClick={e => handleSubmit(e)}  style={{fontSize:"12px"}}>Save</button>
                    </div>
                </div>
            </Modal.Footer>
        </Modal>
    )
}

export default AddToList