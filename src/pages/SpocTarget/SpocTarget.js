import React from "react";
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import SageNMenu from '../../Component/sageNMenu/sageMenu'; 
import { useState,useEffect} from 'react';
export default function Sales(){
    const [rowData, setRowData] = useState([]); 
    const[year,setYear] = useState();
    const[half1,setHalf1] = useState();
    const[half2,setHalf2] = useState();
    const[qua1,setQua1] = useState();
    const[qua2,setQua2] = useState();
    const[qua3,setQua3] = useState();
    const[qua4,setQua4] = useState();
    const[jan,setJan] = useState();
    const[feb,setFeb] = useState();
    const[mar,setMar] = useState();
    const[apr,setApr] = useState();
    const[may,setMay] = useState();
    const[jun,setJun] = useState();
    const[jul,setJul] = useState();
    const[aug,setAug] = useState();
    const[sep,setSep] = useState();
    const[oct,setOct] = useState();
    const[nov,setNov] = useState();
    const[dec,setDec] = useState();
    const[id,setId] = useState();
    const[spocRemarks,setSpocRemarks] = useState('');
    

   const[q1,setQ1] = useState(true);
   const[q2,setQ2] = useState(true);
   const[q3,setQ3] = useState(true);
   const[q4,setQ4] = useState(true);
   const[targetYear,setTargetYear] = useState('');
   
   
   const requestOptions = {

     headers : {
    
     Authorization : `Bearer ${localStorage.getItem("token")}`
    
    }
    
    }
    useEffect(() => {
        axios.post(`${window.baseUrl}salesTarget/getSpocTargets`,null,requestOptions)
      //    headers: {
      //      'Authorization': `Bearer ${localStorage.getItem("token")}`
      //    }
      //  })
        .then(result => result.data)
        .then(rowData =>{
            setYear(Number(rowData.fullYear).toLocaleString("en-IN"));
            setTargetYear(rowData.tgtyr);
            setHalf1(Number(rowData.h1).toLocaleString("en-IN"));
            setHalf2(Number(rowData.h2).toLocaleString("en-IN"));
            setQua1(Number(rowData.q1).toLocaleString("en-IN"));
            setQua2(Number(rowData.q2).toLocaleString("en-IN"));
            setQua3(Number(rowData.q3).toLocaleString("en-IN"));
            setQua4(Number(rowData.q4).toLocaleString("en-IN"));
            setJan(Number(rowData.tgtJan).toLocaleString("en-IN"));
            setFeb(Number(rowData.tgtFeb).toLocaleString("en-IN"));
            setMar(Number(rowData.tgtMar).toLocaleString("en-IN"));
            setApr(Number(rowData.tgtApr).toLocaleString("en-IN"));
            setMay(Number(rowData.tgtMay).toLocaleString("en-IN"));
            setJun(Number(rowData.tgtJun).toLocaleString("en-IN"));
            setJul(Number(rowData.tgtJul).toLocaleString("en-IN"));
            setAug(Number(rowData.tgtAug).toLocaleString("en-IN"));
            setSep(Number(rowData.tgtSep).toLocaleString("en-IN"));
            setOct(Number(rowData.tgtOct).toLocaleString("en-IN"));
            setNov(Number(rowData.tgtNov).toLocaleString("en-IN"));
            setDec(Number(rowData.tgtDec).toLocaleString("en-IN"));
            setId(rowData.id);
           
            if(rowData.fullYear !== 0){
              setQ1(false);
              setQ2(false);
              setQ3(false);
              setQ4(false);
            }
             if (rowData.h1 !== 0){
             
              setQ1(false);
              setQ2(false);
              
            }
             if(rowData.h2 !== 0){  
              setQ3(false);
              setQ4(false);
            }
             if(rowData.q1 !== 0){
              setQ1(false);
            }
              if(rowData.q2 !== 0){
              setQ2(false);
            }
              if(rowData.q3 !== 0){
              setQ3(false);
            }
              if(rowData.q4 !== 0){
              setQ4(false);
            }

        })
      }, []);

 
    let postdata= async (e)=>{
          e.preventDefault();
          const Id = toast.loading("Please wait...",{
          })
    
  let targetData = JSON.stringify({
    targets :[{
      id   :id,
            tgtApr : Number(apr.replace(/,/g, '')),
             tgtMay : Number(may.replace(/,/g, '')),
             tgtJun : Number(jun.replace(/,/g, '')),
             tgtJul : Number(jul.replace(/,/g, '')),
             tgtAug : Number(aug.replace(/,/g, '')),
             tgtSep : Number(sep.replace(/,/g, '')),
             tgtOct : Number(oct.replace(/,/g, '')),
             tgtNov : Number(nov.replace(/,/g, '')),
             tgtDec : Number(dec.replace(/,/g, '')),
             tgtJan : Number(jan.replace(/,/g, '')),
             tgtFeb : Number(feb.replace(/,/g, '')),
             tgtMar : Number(mar.replace(/,/g, '')),
             h1 : Number(half1.replace(/,/g, '')),
             h2 : Number(half2.replace(/,/g, '')),
             q1 : Number(qua1.replace(/,/g, '')),
             q2 : Number(qua2.replace(/,/g, '')),
             q3 : Number(qua3.replace(/,/g, '')),
             q4 : Number(qua4.replace(/,/g, '')),
             fullYear : Number(year.replace(/,/g, '')),
    }]
  })
  
  let formdata = new FormData();
  formdata.append("jsonData",targetData);
  
  
  const config = {
    headers : {
      'Content-Type' : 'multipart/form-data','Authorization': `Bearer ${localStorage.getItem("token")}`
    }
  }

try{

  let res =  await axios.post(`${window.baseUrl}salesTarget/setSalesTargets`,formdata,config);
            if (res.status === 200) {
              toast.update(Id, { render: "Updated Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});  
              
            } else {
              toast.update(Id, { render: "Some Error Occured !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
            }
          }catch(err){
            toast.update(Id, { render: "Some Error Occured !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
          }
         
        }

    return(
        <div>
        {/* <SageNMenu /> */}
        <div className="container-lg mt-5">
        
            <div className="row p-2 col-gap shadow-lg bg-body rounded-3">
                <div className="col-md-9 mt-5 shadow-lg bg-body rounded-3">
                  <div><div className="row mt-2 p-1">
                        <div className="col-md-2 mt-5">
                            <h6>Half Yearly-1</h6>
                        </div>
                        
                        <div className="col-md-5">
                        
                          <div className="row">
                          
                            <div className="col"><h6>Q1</h6></div>
                          </div>
                          <div className="row">
                            <div className="col">
                                <label>Apr</label>
                                <input class="form-control mt-1" value={apr} readOnly = {q1} id="apr" style={{textAlign:"right"}} required  onChange={(e) =>setApr(e.target.value)}></input>
                            </div>
                            <div className="col">
                                <label>May</label>
                                <input class="form-control mt-1"  value={may}  readOnly = {q1} id="may" style={{textAlign:"right"}} required  onChange={(e) =>setMay(e.target.value)}></input>
                            </div>
                            <div className="col">
                                <label>Jun</label>
                                <input class="form-control mt-1"  value={jun} readOnly = {q1} id="jun" style={{textAlign:"right"}} required  onChange={(e) =>setJun(e.target.value)}></input>
                            </div>
                          </div>
                          
                        </div>
                      
                   
                        <div className="col-md-5">
                          <div className="row">
                            <div className="col"><h6>Q2</h6></div>
                          </div>
                          <div className="row">
                            <div className="col">
                                <label>Jul</label>
                                <input class="form-control mt-1"  value={jul}  id="jul"  readOnly = {q2} style={{textAlign:"right"}}  required onChange={(e) =>setJul(e.target.value)}></input>
                            </div>
                            <div className="col">
                                <label>Aug</label>
                                <input class="form-control mt-1"  value={aug}  id="aug" readOnly = {q2} style={{textAlign:"right"}}  required onChange={(e) =>setAug(e.target.value)}></input>
                            </div>
                            <div className="col">
                                <label>Sep</label>
                                <input class="form-control mt-1"  value={sep}  id="sep" readOnly = {q2} style={{textAlign:"right"}} required onChange={(e) =>setSep(e.target.value)}></input>
                            </div>
                          </div>
                        </div>
                        
                    </div>
                    </div>
                    <div><div className="row mt-2 p-1">
                        <div className="col-md-2 mt-5">
                            <h6>Half Yearly-2</h6>
                        </div>
                       
                        <div className="col-md-5">
                          <div className="row">
                            <div className="col"><h6>Q3</h6></div>
                          </div>
                          <div className="row">
                            <div className="col">
                                <label>Oct</label>
                                <input class="form-control mt-1"  value={oct}  id="oct" readOnly = {q3} style={{textAlign:"right"}} required onChange={(e) =>setOct(e.target.value)}></input>
                            </div>
                            <div className="col">
                                <label>Nov</label>
                                <input class="form-control mt-1"  value={nov}  id="nov" readOnly = {q3} style={{textAlign:"right"}} required onChange={(e) =>setNov(e.target.value)}></input>
                            </div>
                            <div className="col">
                                <label>Dec</label>
                                <input class="form-control mt-1"  value={dec}  id="dec" readOnly = {q3} style={{textAlign:"right"}} required onChange={(e) =>setDec(e.target.value)}></input>
                            </div>
                          </div>
                        </div>
                      
                        
                        <div className="col-md-5">
                          <div className="row">
                            <div className="col"><h6>Q4</h6></div>
                          </div>
                          <div className="row">
                            <div className="col">
                                <label>Jan</label>
                                <input class="form-control mt-1"  value={jan}  id="jan" readOnly = {q4} style={{textAlign:"right"}} required onChange={(e) =>setJan(e.target.value)}></input>
                            </div>
                            <div className="col">
                                <label>Feb</label>
                                <input class="form-control"  value={feb}  id="feb" readOnly = {q4} style={{textAlign:"right"}} required onChange={(e) =>setFeb(e.target.value)}></input>
                            </div>
                            <div className="col">
                                <label>Mar</label>
                                <input class="form-control mt-1"  value={mar}  id="mar" readOnly = {q4} style={{textAlign:"right"}} required onChange={(e) =>setMar(e.target.value)}></input>
                            </div>
                          </div>
                        </div>
                       
                    </div>
                    </div>
                    <div className="row mt-2 p-1">
                      <div className="col-md-10 ms-auto">
                       {/* <textarea class="form-control" placeholder="Remarks.." value={spocRemarks} onChange={e => { setSpocRemarks(e.target.value)}} rows="3"></textarea> */}
                      </div>
                    </div>
                    <div className="row mt-2 p-1">
                        <div className="col">
                          <button type="button" class="btn btn-primary rounded-5" onClick={ postdata}>Submit</button>
                        </div>
                    </div>
                </div>
                <div className="col-md-2">
                    <div className="row mt-1">
                       <div className="col-md-6  ms-auto" style={{width : 63+"%"}}>
                         {/* <select class="form-select rounded-4">
                          <option>23-24</option>
                         </select> */}
                         <input class="form-input rounded-4" style={{width : 70+"%",textAlign:"center"}} value={targetYear}></input>
                       </div>
                    </div>
                    <div className="row p-1 mt-2 shadow-lg bg-body rounded-3">
                        <div className="col">
                            <div className="row mt-2">
                                <h5>Target</h5>
                            </div>
                            <div>{year ?
                            <div className="row mt-3">
                                <div className="col"><h6>Yearly</h6></div>
                                <div className="col">{year}</div>
                            </div>:<div></div>}
                            </div>
                            <div>{half1 ?
                            <div className="row mt-3">
                                <div className="col"><h6>Half-1</h6></div>
                                <div className="col">{half1}</div>
                            </div>:<div></div>}
                            </div>
                            <div>{half2 ?
                            <div className="row mt-3">
                                <div className="col"><h6>Half-2</h6></div>
                                <div className="col">{half2}</div>
                            </div>:<div></div>}
                            </div>
                            <div>{qua1 ?
                            <div className="row mt-3">
                                <div className="col"><h6>Q1</h6></div>
                                <div className="col">{qua1}</div>
                            </div>:<div></div>}
                            </div>
                            <div>{qua2 ?
                            <div className="row mt-3">
                                <div className="col"><h6>Q2</h6></div>
                                <div className="col">{qua2}</div>
                            </div>:<div></div>}
                            </div>
                            <div>{qua3 ?
                            <div className="row mt-3">
                                <div className="col"><h6>Q3</h6></div>
                                <div className="col">{qua3}</div>
                            </div>:<div></div>}
                            </div>
                            <div>{qua4 ?
                            <div className="row mt-3">
                                <div className="col"><h6>Q4</h6></div>
                                <div className="col">{qua4}</div>
                            </div>:<div></div>}
                            </div>
                        </div>
                    </div>
                      {/* Achievement Field */}
                </div>
            </div>
        </div>
        </div>
    )
}