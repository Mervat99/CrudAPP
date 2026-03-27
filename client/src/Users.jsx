import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Users() {
    
   const [users,setUsers] =useState([]);

   useEffect(() => {
    const fetchData = async () => {
        try {
            const result = await axios.get("http://localhost:3001/users");
            setUsers(result.data);
        } catch (err) {
            //  res.status(500).json(err);
            console.log(err);
        }
    };

    fetchData();
}, []);


const handleDelete = (id)=>{
    try{
     axios.delete(`http://localhost:3001/deleteUser/${id}`);
    //  setUsers(users.filter((user =>user._id !==id)));
     window.location.reload();
    }catch(err){

    }
}
  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
        <div className='w-50 rounded p-3 bg-white '>
            <Link to='/create' className="btn btn-success">Add +</Link>
            <table className='table'>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((user)=>{
                           return <tr key={user._id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.age}</td>
                                <td>
                                    <Link to={`/update/${user._id}`} className="btn btn-success" >Update</Link>
                                    <button className="btn btn-danger" onClick={(e)=>handleDelete(user._id)}>Delete</button>
                                </td>
                            </tr>
                        })
                    }
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default Users