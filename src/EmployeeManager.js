import axios from "axios";
import { useEffect, useState } from "react";
import AddEmployees from "./AddEmployees";
import SearchEmployee from "./SearchEmployee";
import ResetEmployee from "./ResetEmployee";
import UpdateEmployee from "./UpdateEmployee.js";
import DeleteEmployee from "./DeleteEmployee.js";

function EmployeeManager() {
    const [employees, setEmployees] = useState([]);
    const [emp, setEmp] = useState({ id: "", name: "", age: "", salary: "", designation: "" });
    const [allData, setAllData] = useState([]);

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = () => {
        axios.get("http://localhost:5000/employees")
            .then(res => {
                setEmployees(res.data);
                setAllData(res.data);
            });
    }

    const assignData = (e) => {
        setEmp({ ...emp, [e.target.name]: e.target.value })
    }

    const resetForm = () => {
        setEmp({ id: "", name: "", age: "", salary: "", designation: "" });
        setEmployees(allData);
    };

    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h2>Employee Management System</h2>
            <div style={{ marginBottom: "15px" }}>
                <h3>Please Enter Employee Details</h3>
                <input type="number" name="id" value={emp.id} onChange={assignData} placeholder="Enter Emp ID"></input><br></br>
                <input type="text" name="name" value={emp.name} onChange={assignData} placeholder="Enter Name"></input><br></br>
                <input type="number" name="age" value={emp.age} onChange={assignData} placeholder="Enter Age "></input><br></br>
                <input type="number" name="salary" value={emp.salary} onChange={assignData} placeholder="Enter Salary "></input><br></br>
                <input type="text" name="designation" value={emp.designation} onChange={assignData} placeholder="Enter Designation "></input>
            </div>

            <AddEmployees emp={emp} allData={allData} fetchEmployees={fetchEmployees} resetForm={resetForm}/>
            <SearchEmployee emp={emp} setEmployees={setEmployees}/>
            <UpdateEmployee emp={emp} fetchEmployees={fetchEmployees} resetForm={resetForm} />
            <DeleteEmployee emp={emp} fetchEmployees={fetchEmployees} resetForm={resetForm} />
            <ResetEmployee emp={emp} resetForm={resetForm}/>

            <div>
                <h3>Employee Details</h3>
                <table border="1" width="80%" align="center" style={{ borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ backgroundColor: "#f2f2f2" }}>
                            <th>Emp ID</th>
                            <th>NAME</th>
                            <th>AGE</th>
                            <th>SALARY</th>
                            <th>DESIGNATION</th>
                        </tr>
                    </thead>
                    <tbody>
                        { 
                            employees.map((emp) => {
                                return (
                                    <tr>
                                        <td>{emp.id}</td>
                                        <td>{emp.name}</td>
                                        <td>{emp.age}</td>
                                        <td>{emp.salary}</td>
                                        <td>{emp.designation}</td>
                                    </tr>
                                )
                            }

                            )
                        }
                    </tbody>

                </table>
            </div>

        </div>
    );
}

export default EmployeeManager