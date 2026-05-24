import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";
import { auth, db } from "../config/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useAuth } from "../context/AuthContexts";

import CustomInput from "../components/Form/CustomInput";
import Button from "../components/Button/Button";
import { Link, useNavigate } from "react-router-dom";
import { Loginschema } from "../validate/validate";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(Loginschema),
  });
  
  const onSubmit = async (data) => {
    try {
      // Set persistence BEFORE login
      await setPersistence(auth, browserLocalPersistence);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      const user = userCredential.user;
      console.log("Logged in user:", user);

      // Get profile from Firestore
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        console.log("User Profile Data:", docSnap.data());
        alert("Welcome " + docSnap.data().name + " 🎉");

        // Save to localStorage (custom key, optional since Firebase already persists it)
        localStorage.setItem(
          "user",
          JSON.stringify({
            uid: user.uid,
            name: docSnap.data().name, // safer to use Firestore value
            email: user.email,
            mobile: docSnap.data().mobile,
          })
        );

        login(true);
        reset();
        navigate("/");
      } else {
        console.log("No profile data found!");
      }
    } catch (error) {
      console.error("Login Error:", error.message);
      alert("Login failed: " + error.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth">
        <form onSubmit={handleSubmit(onSubmit)}>
          <CustomInput
            labelName="Email"
            type="email"
            className="form-field"
            {...register("email")}
            error={errors.email?.message}
            id="contact-email"
            name="email"
            placeholder="Enter email"
          />

          <CustomInput
            labelName="Password"
            type="password"
            className="form-field"
            {...register("password")}
            error={errors.password?.message}
            id="contact-password"
            name="password"
            placeholder="Enter password"
          />
          <Button className="btn btn-primary w-100">Login</Button>
          <Link to="/signup" className="d-block text-center mt-3">
            Don't have an account? Sign Up
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Login;
