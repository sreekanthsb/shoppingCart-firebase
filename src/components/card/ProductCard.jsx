import React, { useContext, useState } from "react";
import "./ProductCard.scss";
import ProductCardImg from "../../assets/1-1-300x375.jpg";
import WishlistIcon from "../Icons/WishlistIcon";
import { Link } from "react-router-dom";
import ProductProvider, { ProductContext } from "../../context/ProductProvider";

function ProductCard({ product }) {
  const [isActive, setIsActive] = useState(false);

  const handleToggle = () => {
    setIsActive(!isActive);
  };
  console.log(product);
  
  
  return (
    <div className="ProductCard">
      <div className="ProductCard-header">
        <img src={ProductCardImg} alt="" />
        <div className="product-action">
          <button
            className={`btn ${isActive ? "active" : ""}`}
            onClick={handleToggle}
          >
            <WishlistIcon />
          </button>
        </div>
      </div>
      <div className="ProductCard-body">
        <h2 className="ProductCard-title">{product.title}</h2>
        <span className="ProductCard-price">{product.price}</span>
        <div className="variation-swatches">
          {product.size.map((variation, index) => (
            <button key={index} className="btn">
              {variation}
            </button>
          ))}
          
        </div>
        <div className="variation-color">
          {product.color.map((variation, index) => (
            <button key={index} style={{ backgroundColor: variation }}className="btn">
            </button>
          ))}
        </div>
        <Link to={`/product/${product.id}`} className="btn btn-link view-details-btn">
          View Details
        </Link>
        <button className="btn btn-primary add-to-cart-btn">Add Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
