import { Link } from "react-router";
import Navbar from "../Home/Navbar";
import { useCart } from "react-use-cart";
import { CartProvider } from "react-use-cart";

function Cart () {
    const {items ,isEmpty, updateItemQuantity , removeItem , totalItems , cartTotal , totalUniqueItems , emptyCart} = useCart() ; 

    if(isEmpty) {
        return (
            <div className="text-center">
                 <img src="/img/empty.jpg" style={{width:"250px"}} alt="Empty Cart"/> 
                 <h3 className="text-center m-3"> your Cart still empty </h3>
            </div>
        )
    }

    return (
        <div>

            <div className="container">
                <div className="row">
                    <div className="col-md-10 m-auto text-center">
                        <h3 className="text-center"> Cart ({totalUniqueItems})
                            <button className="btn btn-danger mx-2" onClick={()=>emptyCart()}>Empty</button>
                        </h3>

                       <table className="table table-dark">
                <thead>
                    <tr>
                        <th>image</th>
                        <th>name</th>
                        <th>quantity</th>
                        <th>price</th>
                        <th>Operation</th>
                    </tr>
                </thead>
                <tbody>

            {items.map( (item) => {
                return (
                    <tr>
                        <td><img src={item.images[0]} style={{width:"100px"}} /></td> 
                        <td>{item.title}</td>   
                        <td>{item.quantity}</td>   
                        <td>{Math.ceil(item.price * item.quantity)}</td>
                        <td>
                        <button onClick={()=>updateItemQuantity(item.id , item.quantity-1)} className="btn btn-warning mx-1">-</button>
                        <button onClick={()=>updateItemQuantity(item.id , item.quantity+1)} className="btn btn-success mx-1">+</button>   
                        <button onClick={()=>removeItem(item.id)} className="btn btn-danger mx-1">&times;</button>    
                        </td>   
                    </tr>
                       )
            } )}
                </tbody>
                    <tfoot>
                        <tr> 
                            <td>Total</td>
                            <td>---------</td>
                            <td>{totalItems}</td>
                            <td>{Math.ceil(cartTotal)}</td>
                            <td>
                                <Link to="/products" className="btn btn-primary mr-2">Shop More</Link>
                                <Link to="/" className="btn btn-info">payment</Link>
                            </td>
                        </tr>
                    </tfoot>

                       </table>
                   </div>
                </div>    
             </div>

        </div>
    )
}           


function AllCart () {
  return (
    <CartProvider>
        <Navbar/>
         <br></br>
         <br></br> 
         <br></br>
         <br></br>
         <Cart/>
    </CartProvider>
  )
}

export default AllCart ;