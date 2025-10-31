import axios from "axios";
import { useState } from "react";

function AddEmployees({emp, allData, fetchEmployees, resetForm}) {
    const insertEmployee = () => {
        console.log(emp);
        if (
            String(emp.id).trim() === "" ||
            String(emp.name).trim() === "" ||
            String(emp.age).trim() === "" ||
            String(emp.salary).trim() === "" ||
            String(emp.designation).trim() === ""
        ) {
            alert("Please fill all fields!")
            return;
        }

        const exists = allData.some(e => e.id == emp.id);
        if (exists) {
            alert("EMployee with this ID already exists!");
            return;
        }

        axios.post("http://localhost:5000/employees", emp)
            .then(() => {
                alert("Employee inserted successfully!");
                fetchEmployees();
                resetForm();
            })
    };

    return <button onClick={insertEmployee}>INSERT</button>

}

export default AddEmployees