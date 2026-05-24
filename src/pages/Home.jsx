import React, { useContext } from "react";
import ProductCard from "../components/card/ProductCard";

import { ProductContext } from "../context/ProductProvider";


function Home() {
  const { ProList, filteredProducts } = useContext(ProductContext);

  const productsToShow = filteredProducts && filteredProducts.length ? filteredProducts : ProList

  const renderProductdetails = () => {
    return productsToShow.map((product, index) => (
      <div className="col-4" key={index}>
        <ProductCard product={product} />
      </div>
    ));
  };

  return (
    <div className="home-ProductCard">
      <div className="container">
        <h2 className="main-title">Welcome to the Home Page</h2>
        <div className="row">
          {renderProductdetails()}
        </div>
      </div>
    </div>
  );
}

export default Home;
