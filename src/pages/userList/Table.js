import React, { useEffect, useState } from "react";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./table.css";
import ModeIcon from "@mui/icons-material/Mode";
import DeleteIcon from "@mui/icons-material/Delete";

export default function DynamicTable() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const update = id => {
    console.log("hii", id);
    localStorage.setItem("empid", id);
    window.id = localStorage.getItem("empid");
    console.log("window.id:" + window.id);
    navigate("/newUser");
  };
  useEffect(() => {
    axios
      .get("http://localhost:8082/gktsage/user/get")

      .then(res => {
        setData(res.data);
        console.log("Result:", data);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);
  return (
    <TableContainer className="f5">
      <Table className="displaytable">
        <TableHead className="thead">
          <TableRow>
            <TableCell align="center">EMPID</TableCell>
            <TableCell align="center">USERNAME</TableCell>
            <TableCell align="center">EMAIL</TableCell>
            {/* <TableCell align="center">ROLE</TableCell> */}
            <TableCell align="center">JOINING DATE</TableCell>
            <TableCell align="center">LOCATION</TableCell>
            <TableCell align="center">ACTION</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map(row => (
            <TableRow key={row.employeeId}>
              <TableCell align="center">{row.employeeId}</TableCell>
              <TableCell align="center">{row.userName}</TableCell>
              <TableCell align="center">{row.email}</TableCell>
              {/* <TableCell align="center"> {row.Role}</TableCell> */}
              <TableCell align="center">{row.joiningDate}</TableCell>
              <TableCell align="center">{row.location}</TableCell>
              <TableCell>
                <button
                  align="center"
                  onClick={e => {
                    update(row.employeeId);
                  }}
                >
                  <ModeIcon />
                </button>
              </TableCell>
              <TableCell>
                <button align="center" href="#">
                  <DeleteIcon />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
