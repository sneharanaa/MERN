import React from 'react'
import { useState } from 'react'
import API from '../service/app';
import { useEffect } from 'react';

const Customer = () => {

  const[custdata , setcustdata]  = useState({
    name : "",
    city : "",
    connectionType : "",
    units : "",
    previousUnit : "",
    fixedCharge : ""
  });
//insert
  const handleins = async (e) => {
    e.preventDefault();
    try{
      await API.post('/insert' , custdata);
      console.log('Data inserted');
      setcustdata({
        name : "",
        city : "",
        connectionType : "",
        units : "",
        previousUnit : "",
        fixedCharge : ""
      });
      displaydata();
    }catch(error){
      console.error('data not inserted');
    }
  };
//onchange
  const handlechange = async (e) => {
    setcustdata({
      ...custdata , 
      [e.target.name] : e.target.value
    });
  }

  //to search customer
  const [search , setsearch] = useState("");

  //to calculate bill
  const [bill , setbill] = useState(null);

  const calculatebill = async (id) => {
    const result = await API.get(`/bill/${id}`);
    const c = result.data.data;
    //for unit consumed
    let unit = c.units - c.previousUnit ;
    let rate = 0;
    if(unit <= 100){
      rate = 3;
    }
    else if(unit <= 200){
      rate = 5 ;
    }
    else if(unit <= 400){
      rate = 7;
    }
    else {
      rate = 10;
    }

    let energy = unit * rate;
    let subtot = energy + c.fixedCharge;
    let tax = subtot * 5/100;
    let finalbill = subtot + tax;

    setbill({
      name : c.name ,
      city : c.city ,
      connectionType : c.connectionType ,
      unit , 
      energy ,
      fixedCharge : c.fixedCharge ,
      subtot ,
      tax ,
      finalbill
    });
  }

  //display
  const [customers , setcustomers] = useState([]);

    const displaydata = async () => {
    try {
      const response = await API.get('/display');
      console.log(response.data);
      setcustomers(response.data);
    }catch(error){
      console.log("failed to fetch data");
    }
  } 
    //load data
  useEffect(() => {
    displaydata();
    //get summary data
    getsummary();
  } ,[]);

//to update
  const [updateid , setupdateid] = useState(null);

    const editdata = async(cust) => {
    setcustdata({
        name : cust.name,
        city : cust.city,
        connectionType : cust.connectionType,
        units : cust.units,
        previousUnit : cust.previousUnit,
        fixedCharge : cust.fixedCharge
    });
    setupdateid(cust._id)
  };

  const handleupdate = async (e) => {
    e.preventDefault();
    try{
      await API.post(`/update/${updateid}` , custdata);
      console.log('data updated');
      setcustdata({
        name : "",
        city : "",
        connectionType : "",
        units : "",
        previousUnit : "",
        fixedCharge : ""
      });
      displaydata();
    }catch(error){
      console.error("not updated");
    }
  }

//to delete
  const deletedata = async (id) => {
    try {
      await API.delete(`/delete/${id}`);
      console.log('deleted');
      displaydata();
    }catch(error){
      console.log('failed to delete');
    }
  }

  //last 5th calculation summary
  const [summary , setsummary] = useState(null);

  const getsummary = async () => {
    const res = await API.get('/summary');
    console.log(res.data);
    const cdata = res.data;

    let total = 0;
    let highest = 0;
    let highestname = "";
    let totalbill = 0;

    cdata.forEach((ele) => {
      let unit = ele.units - ele.previousUnit;
      total = total + unit;
      if(unit > highest) {
        highest = unit;
        highestname = ele.name;
      }

      let rate = 0;
      if(unit <= 100) rate = 3;
      else if(unit <= 200) rate = 5 ;
      else if(unit <= 400) rate = 7;
      else rate = 10;

      let energy = unit * rate;
      let subtot = energy + ele.fixedCharge;
      let tax = subtot * 5/100; 

      totalbill = subtot + tax;
    });
     setsummary({
      highestname : highestname,
      highest : highest,
      average : total / cdata.length ,
      total : total ,
      totalbill : totalbill
    });
  }

  return (
    <div>
      {/* for summary calculation */}
      {
        summary && (
          <div>
            <h2>Customer summary</h2>
            <div style={{display:"flex" , gap : "10px" }}> 
              <div style={{border:"1px solid white" , padding : "10px"}}>
                <p>Highest Consumption Customer</p>
                <p>{summary.highestname}</p>
              </div>
              <div style={{border:"1px solid white" , padding : "10px"}}>
                <p>Average Consumption</p>
                <p>{summary.average}</p>
              </div>
              <div style={{border:"1px solid white" , padding : "10px"}}>
                <p>Total Consumption</p>
                <p>{summary.total}</p>
              </div>
              <div style={{border:"1px solid white" , padding : "10px"}}>
                <p>Total Final Bills</p>
                <p>{summary.totalbill}</p>
              </div>
            </div><br /><br />
          </div>
        )
      }
      {/* insert customer */}
      <form method="POST" onSubmit={updateid ? handleupdate : handleins}>
        Name :
        <input type="text" name="name" onChange={handlechange} value={custdata.name} /><br /><br />
        City :
        <input type="text" name="city" onChange={handlechange} value={custdata.city} /><br /><br />
        Connection type :
        <input type="text" name="connectionType" onChange={handlechange} value={custdata.connectionType} /><br /><br />
        Units :
        <input type="number" name="units" onChange={handlechange} value={custdata.units} /><br /><br />
        Previous units :
        <input type="number" name="previousUnit" onChange={handlechange} value={custdata.previousUnit} /><br /><br />
        Fixed charge :
        <input type="text" name="fixedCharge" onChange={handlechange} value={custdata.fixedCharge} /><br /><br />
        <button type='submit'>{updateid == null ? "Insert" : "Update"}</button>
      </form>
      <hr /><br />
      {/* search the custer my name or city */}
      <h2>Search customer</h2>
      <input type="text" placeholder="search customer" value={search} onChange={(e) => setsearch(e.target.value)}/>
      <br />
      <br />
      {/* to diaply data  */}
      <table border={2}>
        <tr>
          <th>Name</th>
          <th>City</th>
          <th>Connection type</th>
          <th>Units</th>
          <th>Previous units</th>
          <th>Fixed charge</th>
          <th>Action</th>
        </tr>
        {
        /* search the custer my name or city */
          customers.filter((cust) => cust.name.includes(search) || cust.city.includes(search))
          .map((cust) => (
            <tr key={cust._id}>
              <td>{cust.name}</td>
              <td>{cust.city}</td>
              <td>{cust.connectionType}</td>
              <td>{cust.units}</td>
              <td>{cust.previousUnit}</td>
              <td>{cust.fixedCharge}</td>
              <td>
                <button onClick={() => editdata(cust)}>Edit</button>
                <button onClick={() => deletedata(cust._id)}>Delete</button>
                <button onClick={() => calculatebill(cust._id)}>Calculate bill</button>
              </td>
            </tr>
          ))
        }
      </table>

      {/* to print calculate bill */}
      {
        bill && (
          <div>
            <hr /><br />
              <h2>Electricity bill</h2>
              <p>name : {bill.name}</p>
              <p>city : {bill.city}</p>
              <p>connection Type : {bill.connectionType}</p>
              <p>units consumed : {bill.unit}</p>
              <p>energy charge : {bill.energy}</p>
              <p>fixed charge : {bill.fixedCharge}</p>
              <p>sub total : {bill.subtot}</p>
              <p>tax : {bill.tax}</p>
              <hr />
              <h2>Final bill : {bill.finalbill}</h2>
            <br /><hr />
          </div>
        )
      }

    </div>
  )
}

export default Customer