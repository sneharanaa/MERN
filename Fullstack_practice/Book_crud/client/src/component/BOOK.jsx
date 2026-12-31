import React from 'react'
import { useState } from 'react'
import API from '../service/app';
import { useEffect } from 'react';

const BOOK = () => {
    //insert kariye to data store karva aa create kayru etle bookdata ma data store thase and setbook thi set thase
    const [bookdata , setbookdata] = useState({
        name : "" ,
        author : "" ,
        price : ""
    });

    // aa handlechange value set karva banayvu tya input field ma onchange hase jema handlechange 
    // naykhu hase jena thi value set thase name attribute hisabe etle name : value
    const handlechange =(e) => {
        setbookdata({
            ...bookdata , 
            [e.target.name]:e.target.value
        });
    }

    //insert aama same insert etle post method ta je path aaypo hoi e path ahiya aapvano
    // then bookdata ma data store che e pass kar didhu
    const adddata = async (e) => {
        e.preventDefault();
        try{
            await API.post("/insert" , bookdata);
            console.log("data inserted");
            setbookdata({
                name : "" ,
                author : "" ,
                price : ""
            });
            displaydata();
        }catch(error){
            console.error("not inserted");
        }  
    }

    //aa books valu display mate lidhu che last ma array [] declare karvanu bcz array ma store karvsu ne
    const [books , setbooks] = useState([]);

    //display
    const displaydata = async () => {
        try {
            const response = await API.get("/display");
            console.log(response.data);
            setbooks(response.data);
        }catch(error){
            console.error("failed to fetch data")
        }
    }
    
    //load books etle page load thata j table aavse
    useEffect(() => {
        displaydata();
    },[]);

    //aa update mate aama update button pr click karta id updateid ma store thase
    const [updateid , setupdateid] = useState(null);

    //edit etle id thi data input field ma lava button pr click karta data get thai ena mate
    const editbook = (book) => {
        setbookdata({
            name : book.name,
            author : book.author ,
            price : book.price
        });
        setupdateid(book._id);
    }

    //update aa insert jem j aave bass path je route ma aaypo hoi backend ma e aave
    const handleupdate = async (e) => {
        e.preventDefault();
        try {
            await API.post(`/update/${updateid}` , bookdata);
            console.log("data updated");
            setbookdata({
                name : "",
                author : "",
                price : ""
            });
            setupdateid(null);
            displaydata();
        }catch(error){
            console.error("not updated")
        }
    }

    //delete e pn path je ta aaypo hoi e bass
    const handledelete = async (id) => {
        try {
            await API.delete(`/delete/${id}`);
            console.log("deleted");
            displaydata();
        }catch(error){
            console.error("failed to delete");
        }
    }


  return (
    <div>
    {/* pella khali insert kar etle form j create kar */}
    {/* insert ma value levani hoi ne set karvani hoi etle onchange value set karva and values lidhu value store karva bookdata ma */}
        <h1>Add book</h1>
        {/* aama update code pn ahiya j che etle aama me terminal operator no use kar ne ek j form use kar lidhu che */}
        {/* and upar update id pachu create kayru che usestate thi  */}
        {/* etle ae update id ma me store karay didhu ke jo update button pr click thai to updateid ma store thase id */}
        {/* etle jo updateid ma id hoi to update valu handle thase nito insert thase */}
        <form method='POST'  onSubmit={updateid  ? handleupdate : adddata}>
            Name :
            <input type="text" name="name" value={bookdata.name} onChange={handlechange} /><br />
            Author :
            <input type="text" name="author" value={bookdata.author} onChange={handlechange}  /><br />
            Price : 
            <input type="number" name="price" value={bookdata.price} onChange={handlechange}  /><br />
            {/* same evu j jo updateid null ni hoi to update nu button show thase nito insert nu button dekhase */}
            <button type="submit">{updateid !== null ? "Update":"Add"}</button>
        </form>

        {/* ahiya sudhi */}
        <hr />
        <hr />
        <div>
        {/* data lava mate table banayvu */}
        <h1>Book data</h1>
        <table>
            <tr>
                <th>Book Name</th>
                <th>Author</th>
                <th>Price</th>
                <th>Action</th>
            </tr>
            {/* map use kayru map che ne navo array create kare etle  badha data book ma store thai jasee ne display thase */}
            {
                books.map((book) => (
                    <tr key={book._id}>
                        <td>{book.name}</td>
                        <td>{book.author}</td>
                        <td>{book.price}</td>
                        <td>
                            <button onClick={() => editbook(book)}>Update</button>
                            <button onClick={() => handledelete(book._id)}>Delete</button>
                        </td>
                    </tr>
                ))
            }
        </table>
    </div>
    </div>
  )
}

export default BOOK