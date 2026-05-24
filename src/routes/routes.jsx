// routes.js
import Home from "../pages/Home";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import SignUp from "../pages/SignUp";
import UI from "../pages/UI";
import ProductDetails from "../pages/ProductDetails";
import Layout from "../layouts/Layout";
import Cart from "../pages/Cart";
import Wishlist from "../pages/Wishlist";
import Admin from "../layouts/Admin";

export const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home />, isPrivate: false },
      { path: "/ui", element: <UI />, isPrivate: false },
      { path: "/profile", element: <Profile />, isPrivate: true },
      { path: "/product/:id", element: <ProductDetails />, isPrivate: false },
      { path: "/cart", element: <Cart />, isPrivate: false },
      { path: "/Wishlist", element: <Wishlist />, isPrivate: false },
    ],
  },
  {
    path: "/",
    element: <Admin />,
    children: [
      { path: "/dashboards", element: <Dashboard />, isPrivate: true },
    ],
  },
  { path: "/login", element: <Login />, isPrivate: false },
  { path: "/signup", element: <SignUp />, isPrivate: false },
];
