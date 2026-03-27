import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const UpdateUser = () => {

    const {id }= useParams();
    const [name,setName] =useState("");
    const[email,setEmail] =useState("");
    const[age,setAge]=useState();
    const navigate =useNavigate();

    useEffect(() => {
    const fetchData = async () => {
        try {
            const result = await axios.get(`http://localhost:3001/getUser/${id}`);
            if (result.data) {
                setName(result.data.name);
                setEmail(result.data.email);
                setAge(result.data.age);
            } else {
                console.log("User not found");
            }
        } catch (err) {
            console.log(err);
        }
    };
    fetchData();
}, [id]);


    const Update = async (e) =>{
    
        e.preventDefault();
        try {
        console.log( name, email, age );
        await axios.put(`http://localhost:3001/updateUser/${id}`, { name, email, age });
         console.log("Updated")
        navigate("/"); // بعد الإضافة ارجع لقائمة المستخدمين
        } catch (err) {
        console.log(err);
        }
    }
  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
        <div className='w-50 bg-white rounded p-3'>
            <form onSubmit={Update}>
                <h2>Update User</h2>
                <div className='mb-2'>
                    <label htmlFor=''>Name</label>
                    <input type='text' placeholder='Enter Name' value={name} onChange={(e)=>setName(e.target.value)}  className='form-control'/>
                </div>
                <div className='mb-2'>
                    <label htmlFor=''>Email</label>
                    <input type='text' placeholder='Enter Email' value={email} onChange={(e)=>setEmail(e.target.value)} className='form-control'/>
                </div>
                <div className='mb-2'>
                    <label htmlFor=''>Age</label>
                    <input type='text' placeholder='Enter Age' value={age}  onChange={(e)=>setAge(e.target.value)} className='form-control'/>
                </div>
                <button className='btn btn-success'>Update</button>
            </form>
        </div>
    </div>
  )
}

export default UpdateUser