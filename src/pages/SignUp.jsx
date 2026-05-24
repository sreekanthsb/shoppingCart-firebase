import React from "react";
import CustomInput from "../components/Form/CustomInput";
import Button from "../components/Button/Button";
import { Link, Navigate, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { auth, db } from "../config/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { SignUpSchema } from "../validate/validate";



function SignUp() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(SignUpSchema),
  });
const navigate = useNavigate();
  const onSubmit = async (data) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );
      const user = userCredential.user;
      await setDoc(doc(db, "users", user.uid), {
        name: data.name,
        mobile: data.mobile,
        email: data.email,
        password: data.password,
        createdAt: new Date(),
      });
      alert("User registered successfully ✅");
      navigate("/login"); 
      reset();
    } catch (error) {
      console.error("Registration Error:", error.code, error.message);
      alert("Registration failed: " + error.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth">
        <form onSubmit={handleSubmit(onSubmit)}>
          <CustomInput
            labelName="Name"
            type="text"
            className="form-field"
            {...register("name")}
            error={errors.name?.message}
            id="contact-name"
            name="name"
            placeholder="Enter name"
          />
          <CustomInput
            labelName="Mobile Number"
            type="text"
            className="form-field"
            {...register("mobile")}
            error={errors.mobile?.message}
            id="contact-mobile"
            name="mobile"
            placeholder="Enter mobile number"
          />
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
          <CustomInput
            labelName="Confirm password"
            type="password"
            className="form-field"
            {...register("confirmPassword")}
            error={errors.confirmPassword?.message}
            id="contact-confirm-password"
            name="confirmPassword"
            placeholder="Enter confirm password"
          />
          <Button className="btn btn-primary w-100">Sign Up</Button>
          <Link to="/login" className="d-block text-center mt-3">
            Already have an account? Login
          </Link>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
