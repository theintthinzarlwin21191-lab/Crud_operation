import { useEffect, useState, useRef } from 'react'
import io from 'socket.io-client'
import './App.css'

function App() {
    const [formInputs, setFormInputs] = useState({
        name: "",
        age: "",
        phone: ""
    })

    const [isEdit, setIsEdit] = useState(false)
    const [crudData, setCrudData] = useState([])

    const socket = useRef(null)

    useEffect(() => {
        socket.current = io("http://localhost:3000")

        socket.current.on('connect', () => {
            console.log("Connected:", socket.current.id)
        })

        socket.current.on('crudData', (response) => {
            setCrudData(response)
        })

        return () => {
            socket.current.disconnect()
        }
    }, [])

  
    const handleInput = (event) => {
        const { name, value } = event.target

        setFormInputs((prev) => ({
            ...prev,
            [name]: value
        }))
    }


    const handleSubmit = () => {
        if (!formInputs.name || !formInputs.age || !formInputs.phone) {
            alert("Please fill all fields")
            return
        }

        socket.current.emit("data", formInputs)

        setFormInputs({
            name: "",
            age: "",
            phone: ""
        })
    }

   
    const getEditData = (data) => {
        setFormInputs(data)
        setIsEdit(true)
    }

 
    const handleEdit = () => {
        socket.current.emit("editData", formInputs)

        setIsEdit(false)

        setFormInputs({
            name: "",
            age: "",
            phone: ""
        })
    }

  
    const handleDelete = (id) => {
        socket.current.emit("deleteData", id)
    }

    return (
        <div className="app-container">

            <h1>CRUD Operations</h1>

            <div className="form-fields">
                <input
                    onChange={handleInput}
                    className="input-field"
                    name="name"
                    placeholder="Enter your Name"
                    value={formInputs.name}
                />

                <input
                    onChange={handleInput}
                    className="input-field"
                    name="age"
                    placeholder="Enter your Age"
                    value={formInputs.age}
                />

                <input
                    onChange={handleInput}
                    className="input-field"
                    name="phone"
                    placeholder="Enter your Phone Number"
                    value={formInputs.phone}
                />

                <button
                    className="submit-btn"
                    onClick={isEdit ? handleEdit : handleSubmit}
                >
                    {isEdit ? "Edit Data" : "Add Data"}
                </button>
            </div>

            <table className="crud-table">
                <tbody>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Phone Number</th>
                        <th></th>
                        <th></th>
                    </tr>

                    {crudData.map((data) => (
                        <tr key={data.id}>
                            <td>{data.name}</td>
                            <td>{data.age}</td>
                            <td>{data.phone}</td>

                            <td>
                                <button
                                    className="action-btn"
                                    onClick={() => getEditData(data)}
                                >
                                    Edit
                                </button>
                            </td>
                            <td>
                                <button
                                    className="action-btn"
                                    onClick={() => handleDelete(data.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    )
}

export default App