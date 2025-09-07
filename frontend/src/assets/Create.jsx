import axios from "axios";
import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export function Create() {
    const [task_name, setTask_name] = useState("");
    const navigate = useNavigate()

    function handleSubmit(event) {
        event.preventDefault();
        axios.post("http://localhost:3000/create", { task_name })
            .then((res) => {
                navigate("/")
            })
    }
    return (
        <>
            <div className="main-page">
                <div className="heading">
                    <h2>Add Task</h2>
                </div>
                <form onSubmit={handleSubmit} action="">
                    <div className="add-task">
                        <input onChange={(e) => { setTask_name(e.target.value) }} className="input-field" type="text" placeholder="Type Task Here" />
                        <button type="submit" className="submit-btn">Submit</button>
                    </div>
                </form>
            </div>
        </>
    )
}