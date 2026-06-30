import React from "react";
import { Link, useNavigate } from "react-router-dom";
import avatar from "../assets/profile.png";
import { Toaster } from "react-hot-toast";
import { useFormik } from "formik";
import { usernameValidate } from "../helper/validate";
import { useAuthStore } from "../store/store";

import styles from "../styles/Username.module.css";

const Username = () => {
  const navigate = useNavigate();
  const setUsername = useAuthStore((state) => state.setUsername);

  const formik = useFormik({
    initialValues: {
      username: "example123",
    },
    validate: usernameValidate,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async (values) => {
      console.log(values);
      setUsername(values.username);
      navigate("/password");
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#dde1e7]">
      <Toaster position="top-center" reverseOrder={false} />

      <div className="text-center">
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-700 mb-6">Hello Again!</h1>
        <p className="text-gray-500 mb-8">
          Explore More by connecting with us.
        </p>

        {/* Card */}
        <div className={styles.card}>
          {/* Avatar */}
          <div className="flex justify-center mb-6">
            <img src={avatar} alt="avatar" className={styles.profile_img} />
          </div>

          {/* Form */}
          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">
            {/* Input */}
            <input
              {...formik.getFieldProps("username")}
              type="text"
              placeholder="Username"
              className={styles.textbox}
            />

            {/* Button */}
            <button type="submit" className={styles.btn}>
              sighn In
            </button>
          </form>

          {/* Footer */}
          <div className="text-center mt-6">
            <span className="text-gray-500">
              Not a Member?{" "}
              <Link to="/register" className="text-red-500">
                Register Now
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Username;
