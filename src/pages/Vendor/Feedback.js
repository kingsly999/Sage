import React, { useState ,useEffect,useRef,useMemo} from 'react';
import axios from "axios";
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

const Feedback = () => {

  const[client,setClient] = useState('');
  const[stdate,setstDate] = useState('');
  const[endate,setenDate] = useState('');
  const[course,setCourse] = useState('');
  const[code,setCode] = useState('');
  const[adnum,setAdnum] = useState('');
  const[trainer,setTrainer] = useState('');
  const [generatedUrl, setGeneratedUrl] = useState('');
  //const [rowData, setRowData] = useState();
  //const [rowData1, setRowData1] = useState();
    

  // useEffect(() => {
  //   fetch(`${window.baseUrl}feedback/getDetails`,{
  //     headers: {
  //       'Authorization': `Bearer ${localStorage.getItem("token")}`
  //     }
  //   })
  //   .then(result => result.json())
  //   .then(rowData => setRowData(rowData))
  // }, []);

  // useEffect(() => {
  //   fetch(`${window.baseUrl}feedback/getFeedbackHeadData`,{
  //     headers: {
  //       'Authorization': `Bearer ${localStorage.getItem("token")}`
  //     }
  //   })
  //   .then(result => result.json())
  //   .then(rowData1 => setRowData1(rowData1))
  //   console.log(rowData1);
    
  // }, []);

  // useEffect(() => {
  //   fetch(`${window.baseUrl}feedback/5`,{
  //     headers: {
  //       'Authorization': `Bearer ${localStorage.getItem("token")}`
  //     }
  //   })
  //   .then(result => result.json())
  //   .then(rowData1 => setRowData1(rowData1))
  //   console.log(rowData1);
    
  // }, []);

  // const textToNumberMap = {
  //   "Strongly Disagree(1)": 1,
  //   "Disagree(2)": 2,
  //   "Agree(3)": 3,
  //   "Very Good(4)": 4,
  //   "Excellent(5)": 5,
  // };
  
  
  // const handleExport = () => {
  //   gridRef.current.api.exportDataAsCsv({
  //     processCellCallback: (params) => textToNumberMap[params.value] || params.value,
  //     fileName: 'FeedbackData.csv',
  //   });
  // };


  // const gridRef = useRef();
  // const rowHeight = 30;
  // const [columnDefs, setColumnDefs] = useState([
  //   {field: 'id',headerName : 'ID',editable :false,cellStyle: {'text-align':'center'},hide:true},
  //    {field:'participantName',filter:true,headerName:'Name',editable :false,cellStyle: {'text-align':'center'},pinned:true},
  //    {field:'questionAnswer1',filter:true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field:'questionAnswer2',filter:true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field: 'questionAnswer3', filter: true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field: 'questionAnswer4', filter: true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field:'questionAnswer5',filter:true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field:'questionAnswer6',filter:true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field: 'questionAnswer7', filter: true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field: 'questionAnswer8', filter: true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field:'questionAnswer9',filter:true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field:'questionAnswer10',filter:true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field: 'questionAnswer11', filter: true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field: 'questionAnswer12', filter: true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field:'questionAnswer13',filter:true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field:'questionAnswer14',filter:true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
  //    {field: 'questionAnswer15', filter: true,headerName:'Question',editable :false,cellStyle: {'text-align':'center'}},
     
   
  // ]);



  const handleSubmit = async () => {
    // Prepare the data
    const formData = {
      companyName:client,
      startDate: stdate,
      endDate: endate,
      courseName:course,
      courseCode: code,
      adhocId: adnum,
      trainerName:trainer,
    };

    try {
      // Make the API call
      const response = await fetch('http://localhost:8082/gktsage/feedback/store', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        alert('Form submitted successfully!');
        console.log('Response from backend:', data);

        const dynamicUrl = `http://localhost:3001/feedback/${data.feedbackHeadId}`;
        console.log('Generated URL:', dynamicUrl);

        setGeneratedUrl(dynamicUrl);

      // Redirect to the generated URL
     // window.location.href = dynamicUrl;

        // Optionally, reset the form fields
        setClient('');
        setstDate('');
        setenDate('');
        setCourse('');
        setCode('');
        setAdnum('');
        setTrainer('');
      } else {
        console.error('Error:', response.statusText);
        alert('Failed to submit the form. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred while submitting the form.');
    }
  };


  return (
    <div className="container-fluid mt-2">
    <div className="row" style={{gap:"5px",justifyContent:'center'}} >
    <h3>Feedback Form Details</h3>
    <div className="col col-md-5">
                 <div className="row  border rounded-3 pb-2">
                    <div className="col-6 mt-4">
                    <div className="input-group">
                    <span className="col col-sm-1 col-md-5 input-group-text">Client Name</span>
                    <input className="col-md-4 form-control" value={client} onChange={e=>{setClient(e.target.value)}}></input>
                  </div>

                    </div>

                    <div className=" col-md-6 mt-4">
                    <div className="input-group">
                      <span className="col col-sm-1 col-md-5 input-group-text">Start Date</span>
                      <input className="col-md-4 form-control" type={"date"}  value={stdate} onChange={e=>{setstDate(e.target.value)}}></input>
                    </div>
                  </div>
                  <div className="col-md-6 mt-4">
                    <div className="input-group">
                      <span className="col col-sm-2 col-md-5 input-group-text">End Date</span>
                      <input className="col-md-4 form-control" type={"date"}  value={endate} onChange={e=>{setenDate(e.target.value)}}></input>
                    </div>
                  </div>
                  <div className="col-md-6 mt-4">
                  <div className="input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">Course Name</span>
                  <input className="col-md-4 form-control" value={course} onChange={e=>{setCourse(e.target.value)}}></input>
                </div>
                  </div>
                  <div className="col-md-6 mt-4">
                  <div className="input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">Course Code</span>
                  <input className="col-md-4 form-control" value={code} onChange={e=>{setCode(e.target.value)}}></input>
                </div>
                  </div>
                  <div className="col-md-6 mt-4">
                  <div className="input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">Adhoc Number</span>
                  <input className="col-md-4 form-control"  value={adnum} onChange={e=>{setAdnum(e.target.value)}}></input>
                </div>
                  </div>
                  <div className="col-md-6 mt-4">
                  <div className="input-group">
                  <span className="col col-sm-2 col-md-5 input-group-text">Trainer Name</span>
                  <input className="col-md-4 form-control" value={trainer} onChange={e=>{setTrainer(e.target.value)}}></input>
                </div>
                  </div>
                  <div className="col-md-6 mt-4">
                  <button className='btn btn-primary' onClick={handleSubmit}>Submit</button>
                  </div>
                  
                 </div>
    </div>  
    {generatedUrl && <p>Feedback Form Link: <a href={generatedUrl}>{generatedUrl}</a></p>}
    </div>
    </div>
    
  )
}

export default Feedback
