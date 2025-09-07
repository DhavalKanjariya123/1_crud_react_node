import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

export function Home() {
    const [data, setData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:3000/")
            .then((res) => {
                setData(res.data);
            })
    }, [])

    function handleDelete(id) {
        axios.delete("http://localhost:3000/delete/" + id)
            .then(() => {
                navigate("/")
            })
    }

    return (
        <>
            <div className="main-page">
                <div className="heading">
                    <h2>Task List</h2>
                    <Link to="/create" className="add-btn" >Add+</Link>
                </div>
                <div>
                    <table className="todo-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data && data.map((item) => {
                                return (
                                    <tr key={item.id}>
                                        <td>{item.task_name}</td>
                                        <td className="action">
                                            <span>
                                                <Link to={`update/${item.id}`}>Edit</Link>
                                            </span>
                                            <span><Link onClick={(e) => { handleDelete(item.id) }} to="/delete">Delete</Link></span>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}
