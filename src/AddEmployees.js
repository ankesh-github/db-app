import axios from "axios";
import { useState } from "react";

function AddEmployees(){
    const [emp, setEmp] = useState({"id":"","name":"","age":"","salary":"","designation":""})

    const assignData = (e)=>{
        setEmp({...emp, [e.target.name]: e.target.value})
    }

    const insertEmp = (e)=>{
        axios.post("http://localhost:5000/employees",emp)
        .then((resp)=>{
            console.log("Employee record entered successfully......")
            setEmp({"id":"","name":"","age":"","salary":"","designation":""})
        }
        )
    }

    return (
        <div>
            <h3>Please Enter Employee Details</h3>
            <input type="number" name="id" value={emp.id} onChange={assignData} placeholder="Emter Emp ID"></input><br></br>
            <input type="text" name="name" value={emp.name} onChange={assignData} placeholder="Emter Name"></input><br></br>
            <input type="number" name="age" value={emp.age} onChange={assignData} placeholder="Emter Age "></input><br></br>
            <input type="number" name="salary" value={emp.salary} onChange={assignData} placeholder="Emter Salary "></input><br></br>
            <input type="text" name="designation" value={emp.designation} onChange={assignData} placeholder="Emter Designation "></input>
            <br></br><br></br>
            <button onClick={insertEmp}>INSERT</button>
            <button>SEARCH</button>
            <button>UPDATE</button>
            <button>RESET</button>
            
        </div>
    )
}

export default AddEmployees