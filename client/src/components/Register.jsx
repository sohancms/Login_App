import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import avatar from "../assets/profile.png";
import toast, { Toaster } from "react-hot-toast";
import { useFormik } from "formik";
import { registerValidation } from "../helper/validate";
import convertToBase64 from "../helper/convert.js";
import { registerUser } from "../helper/helper";

import styles from "../styles/Username.module.css";

const Register = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState();

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
    },
    validate: registerValidation,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async (values) => {
      values = await Object.assign(values, { profile: file || "" });
      let registerPromise = registerUser(values);
      toast.promise(registerPromise, {
        loading: "Creating...",
        success: <b>Register Successfully...!</b>,
        error: (err) => <b>{err?.error || "Could not Register."}</b>,
      });
      registerPromise.then(function () {
        navigate("/");
      });
      // console.log(values);
    },
  });
  const onUpload = async (e) => {
    const base64 = await convertToBase64(e.target.files[0]);
    setFile(base64);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#dde1e7]">
      <Toaster position="top-center" />

      <div className="text-center">
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-700 mb-6">Register</h1>
        <p className="text-gray-500 mb-8">Happy to join you!</p>

        {/* Card */}
        <div className={styles.card}>
          {/* Avatar */}
          <div className="flex justify-center mb-6">
            <label htmlFor="profile">
              <img
                src={file || avatar}
                alt="avatar"
                className={styles.profile_img}
              />
            </label>
            <input
              onChange={onUpload}
              type="file"
              name="profile"
              id="profile"
            />
          </div>
          {/* Form */}
          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">
            {/* Input */}
            <input
              {...formik.getFieldProps("email")}
              type="text"
              placeholder="Email"
              className={styles.textbox}
            />
            <input
              {...formik.getFieldProps("username")}
              type="text"
              placeholder="Username"
              className={styles.textbox}
            />
            <input
              {...formik.getFieldProps("password")}
              type="password"
              placeholder="Password"
              className={styles.textbox}
            />

            {/* Button */}
            <button type="submit" className={styles.btn}>
              Register
            </button>
          </form>

          {/* Footer */}
          <div className="text-center mt-6">
            <span className="text-gray-500">
              Already Register?
              <Link to="/" className="text-red-500">
                Login Now
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Register;
