import React from 'react'
import { useState } from 'react'
import API from '../service/app';

const Login = () => {
    const [logindata , setlogindata] = useState({
        email : "",
        password : ""
    });

    const handlechnage = (e) => {
        setlogindata({
            ...logindata , 
            [e.target.name] : e.target.value
        });
    }

    const handlesubmit = async (e) => {
        e.preventDefault();
        try{
            await API.post('/userlogin' , logindata);
            console.log("logged in");
            setlogindata({
                email : "", 
                password : ""
            })
        }catch(error){
            console.error("failed to login");
        }
    }
  return (
    <div>
        <form onSubmit={handlesubmit}>
            Email :
            <input type="email" name="email" onChange={handlechnage} value={logindata.email}/><br /><br />
            Password :
            <input type="password" name="password" onChange={handlechnage} value={logindata.password}/><br /><br />
            <button type="submit">Login</button>
        </form>
    </div>
  )
}

export default Login