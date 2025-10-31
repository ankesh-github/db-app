import axios from "axios";
import { useState } from "react";

function SearchEmployee({emp, setEmployees}) {

    const searchEmployee = () => {
        if(!emp.id){
            alert("Please enter ID to search!");
            return;
        }

        axios.get(`http://localhost:5000/employees/${emp.id}`)
        .then(res => setEmployees([res.data]))
        .catch(()=> alert("Employee not found!"));
    };

    return <button onClick={searchEmployee}>SEARCH</button>
    
}

export default SearchEmployee