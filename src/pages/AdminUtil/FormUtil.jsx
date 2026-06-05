// import { useState, useEffect } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "./formutil.css";
// import SageNMenu from '../../Component/sageNMenu/sageMenu';
// import {Button , Form} from 'react-bootstrap';
// import { toast, ToastContainer } from 'react-toastify';

// export default function FormUtil() {
//   const navigate = useNavigate();
//   const [utilHead, setutilHead] = useState("");
//   const [value, setvalue] = useState("");
//   const [valueDesc, setvalueDesc] = useState("");
//   const [utilHeadDesc, setutilHeadDesc] = useState("");
//   const [newutil, setnewutil] = useState("");
//   const [sequence, setsequence] = useState("");
//   const [updbtn, setupdbtn] = useState("");
//   const [flag, setFlag] = useState(false);

//   useEffect(() => {
//     if (localStorage.getItem("UtilId")) {
//       axios
//         .get(
//           `${window.baseUrl}utility/get/id/${localStorage.getItem("UtilId")}`,{
//             headers: {
//               'Authorization': `Bearer ${localStorage.getItem("token")}`
//             }
//           })
//         .then(res => {
//           setFlag(true);
//           setupdbtn("show");
//           console.log(res.data);
//           setutilHead(res.data.utilHead);
//           setvalue(res.data.value);
//           setvalueDesc(res.data.valueDesc);
//           setutilHeadDesc(res.data.utilHeadDesc);
//         });
//     }
//   }, []);

//   const handleupdate = async e => {
//     const id = toast.loading("Please wait...",{
      
//     })
//     let data1 = JSON.stringify({
//       id: localStorage.getItem("UtilId"),
//       utilHead: utilHead,
//       value: value,
//       valueDesc: valueDesc,
//       utilHeadDesc: utilHeadDesc,
//     });

//     try {
//       const config = {
//         headers: { "Content-Type": "application/json",'Authorization': `Bearer ${localStorage.getItem("token")}` },
//       };
//       let res = await axios.post(
//         `${window.baseUrl}utility/update`,
//         data1,
//         config
//       );
//       if (res.status === 200) {
//         toast.update(id, { render: "Utility Updated Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
//         navigate("/utilList");
//       } else {
//         toast.update(id, { render: "Error while Updating Utility !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
//       }
//     } catch (err) {
//       toast.update(id, { render: "Error while Updating Utility !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
//     }
//   };

//   const handleSubmit = async e => {
//     const id = toast.loading("Please wait...",{
      
//     })
//     e.preventDefault();
//     let data = JSON.stringify({
//       utilHead: utilHead,
//       value: value,
//       valueDesc: valueDesc,
//       utilHeadDesc: utilHeadDesc,
//     });
//     try {
//       const config = {
//         headers: { "Content-Type": "application/json",'Authorization': `Bearer ${localStorage.getItem("token")}` },
//       };
//       let res = await axios.post(
//         `${window.baseUrl}utility/store`,
//         data,
//         config
//       );
//       if (res.status === 200) {
//         toast.update(id, { render: "Utility Created Successfully", type: "success", isLoading: false, autoClose:true,closeButton:true,theme:'colored'});
//         navigate("/utilList");
//       } else {
//         toast.update(id, { render: "Error while Creating Utility !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
//       }
//     } catch (err) {
//       toast.update(id, { render: "Error while Creating Utility !", type: "error", isLoading: false ,autoClose:true,closeButton:true,theme:'colored'});
//     }
//   };
//   return (
//     <div>
// <SageNMenu/>
//       <div>
//         <div className="row ">
//           <div className="col-10  text-center boxshdow frmname">
//             <h5> Utility </h5>
//           </div>
//           <div className="row px-5 column-width">
//             <div className="col-10 col-md-9 boxshdow1 utilitytable">
//               <div className="row px-2">
//                 <div className="col-6 col-md-2 thTxtLeft">Utility Head</div>
//                 <div className="col-6 col-md-3">
//                   <Form.Control
//                     className="inptTxtWdth"
//                     type="text"
//                     value={utilHead}
//                     name="utilHead"
//                     id="utilHead"
//                     required
//                     onChange={e => setutilHead(e.target.value)}
//                   ></Form.Control>
//                 </div>
//                 <div className="col-6 col-md-3 thTxtLeft">
//                   Utility Description
//                 </div>
//                 <div className="col-6 col-md-3">
//                   <Form.Control
//                     className="inptTxtWdth"
//                     type="text"
//                     value={utilHeadDesc}
//                     name="utilHeadDesc"
//                     id="utilHeadDesc"
//                     required
//                     onChange={e => setutilHeadDesc(e.target.value)}
//                   ></Form.Control>{" "}
//                 </div>
//               </div>
//               <div className="row mt-2 px-2">
//                 <div className="col-6 col-md-2 thTxtLeft">Value</div>
//                 <div className="col-6 col-md-3">
//                   <Form.Control
//                     className="inptTxtWdth"
//                     type="text"
//                     value={value}
//                     name="value"
//                     id="value"
//                     required
//                     onChange={e => setvalue(e.target.value)}
//                   ></Form.Control>{" "}
//                 </div>
//                 <div className="col-6 col-md-3 thTxtLeft">
//                   Value Description
//                 </div>
//                 <div className="col-6 col-md-3">
//                   <Form.Control
//                     className="inptTxtWdth"
//                     type="text"
//                     value={valueDesc}
//                     name="valueDesc"
//                     id="valueDesc"
//                     required
//                     onChange={e => setvalueDesc(e.target.value)}
//                   ></Form.Control>
//                 </div>
//               </div>
//               <div className=".col-6 .mx-auto mt-5">
//                   {updbtn ? (
//                     <Button
//                       type="button"
//                       class="btn btn-primary"
//                       onClick={handleupdate}
//                     >
//                       Update
//                     </Button>
//                   ) : (
//                     <Button class="btn btn-primary"   onClick={handleSubmit}>
//                       Save
//                     </Button>
//                   )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>  );
// }

import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// import "./formutil.css";
import SageNMenu from "../../Component/sageNMenu/sageMenu";
import { Button, Form } from "react-bootstrap";
import { toast, ToastContainer } from "react-toastify";

export default function FormUtil() {
  const navigate = useNavigate();
  const [utilHead, setutilHead] = useState("");
  const [value, setvalue] = useState("");
  const [valueDesc, setvalueDesc] = useState("");
  const [utilHeadDesc, setutilHeadDesc] = useState("");
  const [newutil, setnewutil] = useState("");
  const [sequence, setsequence] = useState("");
  const [updbtn, setupdbtn] = useState("");
  const [flag, setFlag] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("UtilId")) {
      axios
        .get(
          `${window.baseUrl}utility/get/id/${localStorage.getItem("UtilId")}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        )
        .then(res => {
          setFlag(true);
          setupdbtn("show");
          console.log(res.data);
          setutilHead(res.data.utilHead);
          setvalue(res.data.value);
          setvalueDesc(res.data.valueDesc);
          setutilHeadDesc(res.data.utilHeadDesc);
        });
    }
  }, []);

  const handleupdate = async e => {
    const id = toast.loading("Please wait...", {});
    let data1 = JSON.stringify({
      id: localStorage.getItem("UtilId"),
      utilHead: utilHead,
      value: value,
      valueDesc: valueDesc,
      utilHeadDesc: utilHeadDesc,
    });

    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      let res = await axios.post(
        `${window.baseUrl}utility/update`,
        data1,
        config
      );
      if (res.status === 200) {
        toast.update(id, {
          render: "Utility Updated Successfully",
          type: "success",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
        navigate("/utilList");
      } else {
        toast.update(id, {
          render: "Error while Updating Utility !",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      }
    } catch (err) {
      toast.update(id, {
        render: "Error while Updating Utility !",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    }
  };

  const handleSubmit = async e => {
    const id = toast.loading("Please wait...", {});
    e.preventDefault();
    let data = JSON.stringify({
      utilHead: utilHead,
      value: value,
      valueDesc: valueDesc,
      utilHeadDesc: utilHeadDesc,
    });
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      };
      let res = await axios.post(
        `${window.baseUrl}utility/store`,
        data,
        config
      );
      if (res.status === 200) {
        toast.update(id, {
          render: "Utility Created Successfully",
          type: "success",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
        navigate("/utilList");
      } else {
        toast.update(id, {
          render: "Error while Creating Utility !",
          type: "error",
          isLoading: false,
          autoClose: true,
          closeButton: true,
          theme: "colored",
        });
      }
    } catch (err) {
      toast.update(id, {
        render: "Error while Creating Utility !",
        type: "error",
        isLoading: false,
        autoClose: true,
        closeButton: true,
        theme: "colored",
      });
    }
  };
  return (
    <div>
      {/* <SageNMenu /> */}
      <div>
        <div className="container-fluid">
          <div class="shadow p-3 mt-5 bg-body rounded border">
            <div className="row mt-3 ">
              <h5> Utility </h5>

              <div className="row mt-4">
                <div className="col-sm-12 col-md-6 mt-1">
                  <div className=" input-group">
                    <span className="col col-sm-2 col-md-5 input-group-text">
                      Utility Head
                    </span>
                    <input
                      class="form-control"
                      type="text"
                      value={utilHead}
                      name="utilHead"
                      id="utilHead"
                      required
                      onChange={e => setutilHead(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-sm-12 col-md-6 mt-1">
                  <div className=" input-group">
                    <span className="col col-sm-2 col-md-5 input-group-text">
                      Utility Description
                    </span>
                    <input
                      class="form-control"
                      type="text"
                      value={utilHeadDesc}
                      name="utilHeadDesc"
                      id="utilHeadDesc"
                      required
                      onChange={e => setutilHeadDesc(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="row mt-4">
                <div className="col-sm-12 col-md-6 mt-1">
                  <div className=" input-group ">
                    <span className="col col-sm-6 col-md-5  input-group-text  ">
                      Value
                    </span>
                    <input
                      class="form-control"
                      type="text"
                      value={value}
                      name="value"
                      id="value"
                      required
                      onChange={e => setvalue(e.target.value)}
                    />
                  </div>
                </div>

                <div className="col-sm-12 col-md-6 mt-1">
                  <div className=" input-group">
                    <span className="col col-sm-2 col-md-5  input-group-text">
                      Value Description
                    </span>
                    <input
                      className="form-control"
                      type="text"
                      value={valueDesc}
                      name="valueDesc"
                      id="valueDesc"
                      required
                      onChange={e => setvalueDesc(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className=".col-6 .mx-auto mt-5">
              {updbtn ? (
                <Button
                  type="button"
                  class="btn btn-primary"
                  onClick={handleupdate}
                >
                  Update
                </Button>
              ) : (
                <Button class="btn btn-primary" onClick={handleSubmit}>
                  Save
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
