import React, { useEffect, useState } from 'react'
import Navbar from '../Home/Navbar';
import { Link } from 'react-router-dom';  
import { useContext } from 'react';  
import { apiValue } from '../Data/AllData';
import { useCart } from 'react-use-cart';
import { CartProvider } from 'react-use-cart';
 

function Page () {

    const [search, setSearch] = useState(0) ;
     const text = useContext(apiValue) ;

    const getValue = (event) => {
        setSearch(event.target.value);
    }

    const {addItem} = useCart(apiValue) ;
    return (
        <div>
            <div className='container'>
            <div className='row'> 
                <div className='col-md-10 m-auto'>
                    <input onChange={getValue} className='form-control' placeholder='Search products...' />
                </div>
                    {text.map ((item)  => {

                        return search == 0?(

                    <div className='col-md-4 text-center mb-5' >
                            <img src={item.images[0]} className='w-100' alt={item.title} />
                            <h4>{item.title}</h4>
                            <h5>{item.brand}</h5>
                            <h5>{item.price}</h5>
                            <h5>{item.id}</h5>
                            <button className='btn btn-dark mr-2' onClick={()=>addItem(item)}>Add To Cart </button>
                            <Link to={`/single-product/${item.id}`} className='btn btn-dark'>Details</Link>

                    </div>
                        ):item.id == search?(
                             <div className='col-md-4 text-center mb-5' >
                            <img src={item.images[0]} className='w-100' alt={item.title} />
                            <h4>{item.title}</h4>
                            <h5>{item.brand}</h5>
                            <h5>{item.price}$</h5>
                            <h5>{item.id}</h5>
                            <Link to={`/single-product/${item.id}`} className='btn btn-dark'>Details</Link>

                    </div>

                        ):item.title.toLowerCase().includes(search.toLowerCase())?(
                            <div className='col-md-4 text-center mb-5' >
                             <div className='card'>   
                            <img src={item.images[0]}   className='w-100' />
                            <h4>{item.title}</h4>
                             <h5>{item.category}</h5>
                            <h5>{item.brand}</h5>
                            <h5>{item.stock}</h5>
                            <h5>Rating:{item.rating}</h5>
                            <h5>{item.price}$</h5>
                            <h5>{item.id}</h5>
                            <Link to={`/single-product/${item.id}`} className='btn btn-dark'>Details</Link>

                            </div>
                    </div>
                        ):null
                    } )}

                    <br></br>

               



                    
                    
                        
                    

            
            </div>   
          </div>
        </div>

    )
}



function AllProduct() {

  return (
    <CartProvider>
        <Navbar/>
        <br></br>
        <br></br>
        <br></br> 
        <br></br>
        <Page/>

        
    </CartProvider>
  )
}

export default AllProduct ; 