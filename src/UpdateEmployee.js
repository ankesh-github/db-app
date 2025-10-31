import axios from "axios";
import { useState } from "react";

function UpdateEmployee({ emp, fetchEmployees, resetForm }) {
    const updateEmployee = () => {
        if (!emp.id) {
            alert("Enter ID to update!");
            return;
        }

        axios.put(`http://localhost:5000/employees/${emp.id}`, emp)
            .then(() => {
                alert("Employee updated successfully!");
                fetchEmployees();
                resetForm();
            })
            .catch(() => alert("Error updating employee"));
    };

    return <button onClick={updateEmployee}>UPDATE</button>

}

export default UpdateEmployee;