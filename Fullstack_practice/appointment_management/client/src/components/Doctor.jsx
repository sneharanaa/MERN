import React, { useEffect, useState } from 'react'
import API from '../service/app';

const Doctor = () => {
    const [slots , setslots] = useState({
        did : "",
        date : "",
        time : "",
        status : ""
    })

    const handlechange = (e) => {
        setslots({
            ...slots , 
            [e.target.name] : e.target.value
        })
    }

    const handlesubmit = async (e) => {
        e.preventDefault();
        try{
            await API.post('/addslot' , slots);
            console.log("slot added");
            setslots({
                did : "",
                date : "",
                time : "",
                status : ""
            })
        }catch(error){
            console.error("failed to add slots")
        }
    }

    //display slots
    const [getslot , setgetslot] = useState([]);
    const displayslot = async () => {
        try{
            const res = await API.get('/viewslot');
            console.log(res.data.data);
            setgetslot(res.data.data);
        }catch(error){
            console.error("failed to get slots");
        }
    }
    useEffect(() => {
        displayslot();
    },[])

  return (
    <div>
        <form action="" onSubmit={handlesubmit}>
            Doctor id : 
            <input type="text" onChange={handlechange} value={slots.did} name="did"/><br /><br />
            Date : 
            <input type="date" onChange={handlechange} value={slots.date} name="date"/><br /><br />
            Time : 
            <input type="time" onChange={handlechange} value={slots.time} name="time"/><br /><br />
            Status :
            <select name="status" onChange={handlechange} value={slots.status}> 
                <option value="available">available</option>
                <option value="booked">booked</option>
                <option value="completed">completed</option>
                <option value="cancelled">cancelled</option>
            </select><br /><br />

            <button type="submit">Add Slot</button>
        </form><br /><br />
        <hr /><br /><br />
        {
            getslot.map((s) => (
                <div key={s._id}>
                    <p>Doctor id :{s.did}</p>
                    <p>Date : {s.date}</p>
                    <p>Time : {s.time}</p>
                    <p>Status : {s.status}</p>
                    <p>------------------------------------------------------</p>
                </div>
            ))
        }
    </div>
  )
}

export default Doctor