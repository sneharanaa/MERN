import React from 'react'
import { useState } from 'react'
import API from '../service/app';

const Registration = () => {
    const [registerdata , setregisterdata] = useState({
        name : "",
        email : "",
        password : "",
        role : ""
    });

    const handlechnage = (e) => {
        setregisterdata({
            ...registerdata,
            [e.target.name] : e.target.value
        });
    }

    const handlesubmit = async (e) =>{
        e.preventDefault();
        try{
            await API.post('/userregister' , registerdata);
            console.log("inserted");
            setregisterdata({
                name : "",
                email : "",
                password : "",
                role : ""
            })
        }catch(error){
            console.log('not inserted');
        }
    }
  return (
    <div>
        <form onSubmit={handlesubmit}>
            Name :
            <input type="text" name="name" onChange={handlechnage} value={registerdata.name}/><br /><br />
            Email :
            <input type="email" name="email" onChange={handlechnage} value={registerdata.email}/><br /><br />
            Password :
            <input type="password" name="password" onChange={handlechnage} value={registerdata.password}/><br /><br />
            Role :
            <input type="text" name="role" onChange={handlechnage} value={registerdata.role}/><br /><br />
            <button type="submit">Register</button>
        </form>
    </div>
  )
}

export default Registration