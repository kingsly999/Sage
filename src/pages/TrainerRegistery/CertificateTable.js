import React from 'react';
import BootstrapTable from 'react-bootstrap-table-next';
import paginationFactory from 'react-bootstrap-table2-paginator';
import { useState, useEffect } from 'react';
import {  useNavigate } from 'react-router-dom';
import axios from "axios";
import DeleteIcon from '@mui/icons-material/Delete';

import { toast} from 'react-toastify';



const pagination = paginationFactory({
   
    sizePerPage: 2,
    lastPageText: '>>',
    firstPageText: '<<',
    nextPageText: '>',
    prePageText: '<',
    pageStartIndex:1,
    showTotal: true,
    alwaysShowAllBtns: true,
    onPageChange: function (page, sizePerPage) {
      console.log('page', page);
      console.log('sizePerPage', sizePerPage);
    },
    onSizePerPageChange: function (page, sizePerPage) {
      console.log('page', page);
      console.log('sizePerPage', sizePerPage);
    }
  });

  
function CertificateTable(){

  const sleep = ms => new Promise(
    resolve => setTimeout(resolve, ms)
  );
    
       const [tableData, setTableData] = useState([]);
       const [rows, setRows] = useState(tableData);
       const[certifications,setCertifications] = useState([]);
      //  const navigate = useNavigate();
       const[certificatename,setcertificatename]=useState([]);  
       const[trainer_id,setTrainerId]=useState("");
    
       let trainerId = localStorage.getItem('Trainerid');

    

  async function deletecertificate(trainer_id,c_name,id){
    console.log(localStorage.getItem('Trainerid'));
    const Id = toast.loading("Please wait...",{
    })
    let certificatename = c_name+".pdf";
    try{
    let res = await axios.post(`${window.baseUrl}trainerdetails/deleteData/oneDrive/certs?trainerId=${trainer_id}&fileName=${certificatename}&certId=${id}`,{
      headers: {
        'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
    });
    if(res.status === 200){
      toast.update(Id, { render: "Certificate Deleted Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
      sleep(5000);
      window.location.reload(false);
    }
    else{
      toast.update(Id, { render: "Error while deleting Certificate", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
    }
  }catch(err){
    toast.update(Id, { render: "Error while deleting Certificate", type: "error", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
  }
    }


      const columns = [
        {dataField: 'certId', text: 'ID'},
        {dataField: 'cname', text: 'CERTIFICATE'},
        {dataField: 'issuer', text:'ISSUER'},
        {dataField: 'certechnologies', text:'TECHNOLOGY'},
        {dataField: 'issueDate', text:'ISSUE DATE'},
        {dataField: 'expDate', text:'EXPIRY DATE'},
        {dataField: "remove",text:"DELETE",
        formatter:(cellContent,row)=>{
          return(
        
              <DeleteIcon onClick={()=>{{deletecertificate(trainerId,row.cname,row.certId)}}}/>
        
          )
        }
        }
      ];
      

       
  useEffect(() => {
    axios({
      method: 'get',
      url: `${window.baseUrl}trainerdetails/getTrainerCerts/${window.id}`,
      headers: {
          'Authorization': `Bearer ${localStorage.getItem("token")}`
      }
      
    })
      .then(function (response) {
        setTableData(response.data);
        console.log("Certificate:",response.data);
      });
    }, []);

    
   
return (
        <div >
      <div>
      <BootstrapTable true
      keyField='id' 
      data={tableData}
      columns={columns} 
      pagination = {pagination}
      noDataIndication="Table is Empty"
      />
    </div>
    </div>

  );
}
  

export default  CertificateTable;