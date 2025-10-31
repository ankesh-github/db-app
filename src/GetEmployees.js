import { useEffect, useState } from "react";
import axios from 'axios'

function GetEmployees(){
    const [employees, setEmployees] = useState([])

    useEffect(()=>{
        axios.get("http://localhost:5000/employees")
        .then((resp)=>{
            setEmployees(resp.data)
        }
        )
    }

    )

    return (
        <div>
            <h3>Employee Details</h3>
            <table border="1" width="80%" align="center">
                <tr>
                    <th>Emp ID</th>
                    <th>NAME</th>
                    <th>AGE</th>
                    <th>SALARY</th>
                    <th>DESIGNATION</th>
                </tr>
                {
                    employees.map((emp)=>{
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

            </table>
        </div>
    )
}

export default GetEmployees