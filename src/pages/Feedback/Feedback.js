import React, { useState } from 'react';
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
      const response = await fetch(`${window.baseUrl}feedback/store`, {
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

        const dynamicUrl = `https://stu.globalknowledgetech.com:8643/feedback/${data.uuid}`;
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
    <div className="container-fluid mt-5">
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
