import React, { useContext } from "react";
import Navbar from "../Home/Navbar";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { apiValue } from "../Data/AllData";
import { CartProvider } from "react-use-cart";

function AllSingleProduct() {
  const { id } = useParams();
  const data = useContext(apiValue);

  return (
    <CartProvider>
      <Navbar />
      <br></br>
      <br></br>
      <br></br>
      <br></br>

      <div className="container">
        {data.map((item) => {
          return item.id == Number(id) ? (
            <div className="row">
              <div className="col-6 text-center">
                <img src={item.images[0]} className="w-75" alt={item.title} />
              </div>

              <div className="col-md-6 text-center mt-5">
                <h4 className="mb-5"> Name: {item.title} </h4>
                <h4 className="mb-5"> Brand: {item.brand} </h4>
                <h4 className="mb-5"> Category: {item.category} </h4>
                <h4 className="mb-5"> Discount: {item.discountPercentage}% </h4>
                <h4 className="mb-5"> Rating: {item.rating} of 5 </h4>
                <Link to="/products" className="btn btn-dark btn-block">
                  Back
                </Link>
              </div>
            </div>
          ) : null;
        })}
      </div>
    </CartProvider>
  );
}

export default AllSingleProduct;


