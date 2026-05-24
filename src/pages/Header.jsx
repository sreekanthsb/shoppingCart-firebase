import React, { useState } from "react";
import { Link } from "react-router-dom";
import CustomInnputGroup from "../components/Form/CustomInnputGroup";
import SearchIcon from "../components/Icons/SearchIcon";
import logos from "/src/assets/logos.png";

function Header() {
    const [search, setSearch] = useState("");
  const user = localStorage.getItem("user");
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/"; // Redirect to login page after logout
  };
  const handleSearch = ((e)=>{
    setSearch(e.target.value);
    console.log(search);
  })
  return (
    <div className="header">
      <div className="container ">
        <div className="row align-center">
          <div className="col-2">
            <Link to="/">
              <img src={logos} alt="logo" className="logo" />
            </Link>
          </div>
          <div className="col-6">
            <CustomInnputGroup
              rightIcon={<SearchIcon />}
              name="Search"
              className="categorySearch"
              onChange={handleSearch}
            />
          </div>
          <div className="col-4">
            <nav className="d-flex justify-between align-center main-nav">
              <Link to="/">Home</Link>
              {user ? (
                <>
                  <Link to="/cart">Cart</Link>
                  <Link to="/wishlist">Wishlist</Link>
                  <Link to="/profile">Profile</Link>
                  <Link to="/dashboards">dashboards</Link>
                </>
              ) : null}

              {/* Conditional links */}
              {!user ? (
                <>
                  <Link to="/login">Login</Link>
                  <Link to="/signup">Sign Up</Link>
                </>
              ) : (
                <button className="btn btn-link" onClick={handleLogout}>
                  Logout
                </button>
              )}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
