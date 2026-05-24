import React from "react";
import ProductCard from "../components/card/ProductCard";

function Dashboard() {
  return (
    <div>
      
      <div className="home-ProductCard">
        <div className="container">
          <h2 className="main-title">Welcome to the Dashboard Page</h2>
          <div className="row">
            <div className="col-4">
                <ProductCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
