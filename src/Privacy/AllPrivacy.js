import React from 'react'
import Navbar from '../Home/Navbar';
import { CartProvider } from 'react-use-cart';

function AllPrivacy () {
    const getData= (event)=>{
        console.log(event.target.value);
        

    }  
  return (
    <CartProvider>
        <Navbar/>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <br></br>
        <input type='text' onChange={getData}></input>    
    </CartProvider>
  )
}

export default AllPrivacy ;