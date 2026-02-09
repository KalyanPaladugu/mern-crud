import { useState, useEffect } from "react";
import axios from 'axios';
import { useNavigate, useParams } from "react-router-dom";
function UpdateUser() {
    const [name, setName] = useState();
    const [email, setEmail] = useState();
    const [age, setAge] = useState();
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        axios.get('http://localhost:3000/getUser/' + id).then((result) => {
            console.log("specific user data", result.data)
            setName(result.data.name);
            setEmail(result.data.email)
            setAge(result.data.age)
        })
            .catch(err => console.log(err))
    }, [])


    const handleUpdate = (e) => {
        e.preventDefault();
        axios.put('http://localhost:3000/updateUser/' + id, { name, email, age })
            .then((result) => {
                console.log(result)
                navigate('/')
            }).catch((err) => console.log(err.message))
    }

    return (
        <>


            <div className="d-flex vh-100 justify-content-center align-items-center">
                <div className="w-50 rounded p-3">
                    <form onSubmit={handleUpdate}>
                        <h2>Update User</h2>
                        <div className="mb-2">
                            <label htmlFor="">Name</label>
                            <input type="text" value={name} name="" id="" placeholder="Enter Name" className="form-control"
                                onChange={(e) => setName(e.target.value)} />

                        </div>
                        <div className="mb-2">
                            <label htmlFor="">Email</label>
                            <input type="email" value={email} name="" id="" placeholder="Enter Email" className="form-control"
                                onChange={(e) => setEmail(e.target.value)} />

                        </div>
                        <div className="mb-2">
                            <label htmlFor="">Age</label>
                            <input type="text" value={age} name="" id="" placeholder="Enter Age" className="form-control"
                                onChange={(e) => setAge(e.target.value)} />

                        </div>
                        <button className="btn btn-success">Submit</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default UpdateUser