import { useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
function AddUser() {
    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [age, setAge] = useState();
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:3000/addUser', { name, email, age })
            .then((result) => {
                console.log(result)
                navigate('/')
            }).catch((err) => console.log(err.message))
    }
    return (
        <>

            <div className="d-flex vh-100 justify-content-center align-items-center">
                <div className="w-50 rounded p-3">
                    <form onSubmit={handleSubmit}>
                        <h2>addUser</h2>
                        <div className="mb-2">
                            <label htmlFor="">Name</label>
                            <input type="text" name="" id="" placeholder="Enter Name" className="form-control"
                                onChange={(e) => setName(e.target.value)} />

                        </div>
                        <div className="mb-2">
                            <label htmlFor="">Email</label>
                            <input type="email" name="" id="" placeholder="Enter Email"
                                className="form-control" onChange={(e) => setEmail(e.target.value)} />

                        </div>
                        <div className="mb-2">
                            <label htmlFor="">Age</label>
                            <input type="text" name="" id="" placeholder="Enter Age" className="form-control"
                                onChange={(e) => setAge(e.target.value)} />

                        </div>
                        <button className="btn btn-success">Submit</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddUser;