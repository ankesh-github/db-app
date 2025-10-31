import axios from "axios";

function DeleteEmployee({ emp, fetchEmployees, resetForm }) {
    const deleteEmployee = () => {
        if (!emp.id) {
            alert("Enter ID to delete!");
            return;
        }

        axios.delete(`http://localhost:5000/employees/${emp.id}`)
            .then(() => {
                alert("Employee deleted successfully!");
                fetchEmployees();
                resetForm();
            })
            .catch(() => alert("Error deleting employee"));
    };

    return <button onClick={deleteEmployee}>DELETE</button>

}

export default DeleteEmployee