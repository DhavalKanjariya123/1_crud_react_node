import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export function Update() {
    const [task_name, setTask_name] = useState("")
    const navigate = useNavigate()
    const { id } = useParams();

    function handleSubmit(event) {
        event.preventDefault();
        axios.put("http://localhost:3000/update/" + id, { task_name })
            .then((res) => {
                navigate("/")
            })
    }

    useEffect(() => {
        axios.get(`http://localhost:3000/update/${id}`)
            .then((res) => {
                setTask_name(res.data.task_name);
            })
    }, [id])

    return (
        <>
            <div className="main-page">
                <div className="heading">
                    <h2>Update Task</h2>
                </div>
                <form onSubmit={handleSubmit} action="">
                    <div className="add-task">
                        <input name="task_name" value={task_name} onChange={(e) => { setTask_name(e.target.value) }} className="input-field" type="text" placeholder="Type Task Here" />
                        <button type="submit" className="submit-btn">Update</button>
                    </div>
                </form>
            </div>
        </>
    )
}