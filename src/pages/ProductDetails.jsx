import React, { useContext, useEffect, useState } from "react";
import CustomInput from "../components/Form/CustomInput";
import { ProductContext } from "../context/ProductProvider";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const { ProList } = useContext(ProductContext);

  useEffect(() => {
    const fetchedProduct = ProList.find((item) => item.id === parseInt(id, 10));
    setProduct(fetchedProduct || null);
  }, [id, ProList]);

  const increment = () => {
    setQuantity((prevQuantity) => prevQuantity + 1);
    if (quantity >= 10) {
      setQuantity(quantity);
      alert("Maximum quantity is 10");
    }
  };
  const decrement = () => {
    if (quantity > 1) {
      setQuantity((prevQuantity) => prevQuantity - 1);
    }
    if (quantity <= 1) {
      setQuantity(quantity);
      alert("Minimum quantity is 1");
    }
  };
  if (!product) {
    return <p>Loading product details...</p>;
  }

  return (
    <div className="product-details">
      <div className="container">
        <div className="row">
          <div className="col-6">
            <img
              src={product?.img}
              className="product-img"
              alt={product?.title}
            />
          </div>
          <div className="col-6">
            <h1>{product?.title}</h1>
            <p>{product?.description}</p>
            <div className="product-meta d-flex align-center justify-between">
              <div className="product-price">$19.99</div>
              <div className="product-reviews">
                <span>
                  (3 reviews)
                  {product?.rating}
                </span>
              </div>
            </div>
            <div className="variation-swatches">
              {product.size?.map((variation, index) => (
                <button key={index} className="btn">
                  {variation}
                </button>
              ))}
            </div>
            <div className="variation-color">
              {product.color?.map((variation, index) => (
                <button
                  key={index}
                  style={{ backgroundColor: variation }}
                  className="btn"
                ></button>
              ))}
            </div>
            <div className="variation-swatches">
              {product.categories?.map((variation, index) => (
                <span key={index}>{variation}</span>
              ))}
            </div>
            <div className="row">
              <div className="col-6">
                <div className="product-quantity-button d-flex align-center">
                  <button className="btn btn-quantity" onClick={decrement}>
                    -
                  </button>
                  <CustomInput
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                  <button className="btn btn-quantity" onClick={increment}>
                    +
                  </button>
                </div>
              </div>
              <div className="col-6">
                <button className="btn btn-primary">Add to Cart</button>
              </div>
              <div className="col-12">
                price for 19.99 items:
                <p className="total-price">Total Price: {quantity} * ${quantity * 10.99}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
