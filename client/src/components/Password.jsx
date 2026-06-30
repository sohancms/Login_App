import React from "react";
import { Link, useNavigate } from "react-router-dom";
import avatar from "../assets/profile.png";
import toast, { Toaster } from "react-hot-toast";
import { useFormik } from "formik";
import { passwordValidate } from "../helper/validate";
import useFetch from "../hooks/fetch.hook";
import { useAuthStore } from "../store/store";
import { verifyPassword } from "../helper/helper";

import styles from "../styles/Username.module.css";

const Password = () => {
  const navigate = useNavigate();
  const { username } = useAuthStore((state) => state.auth);
  const [{ isLoading, apiData, serverError }] = useFetch(`/user/${username}`);

  const formik = useFormik({
    initialValues: {
      password: "",
    },
    validate: passwordValidate,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async (values) => {
      let loginPromise = verifyPassword({
        username,
        password: values.password,
      });
      toast.promise(loginPromise, {
        loading: "Checking...",
        success: <b>Login Successfully...!</b>,
        error: (err) => <b>{err?.error || "Password does not match"}</b>,
      });

      loginPromise.then((res) => {
        let { token } = res.data;
        localStorage.setItem("token", token);
        navigate("/profile");
      });
    },
  });

  if (isLoading) return <h1 className="text-2xl font-bold">isLoading</h1>;
  if (serverError)
    return <h1 className="text-xl text-red-500">{serverError.message}</h1>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#dde1e7]">
      <Toaster position="top-center" reverseOrder={false} />

      <div className="text-center">
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-700 mb-6">
          Hello {apiData?.firstName || apiData?.username}
        </h1>
        <p className="text-gray-500 mb-8">
          Explore More by connecting with us.
        </p>

        {/* Card */}
        <div className={styles.card}>
          {/* Avatar */}
          <div className="flex justify-center mb-6">
            <img
              src={apiData?.profile || avatar}
              alt="avatar"
              className={styles.profile_img}
            />
          </div>

          {/* Form */}
          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">
            {/* Input */}
            <input
              {...formik.getFieldProps("password")}
              type="password"
              placeholder="Password"
              className={styles.textbox}
            />

            {/* Button */}
            <button type="submit" className={styles.btn}>
              Sign In
            </button>
          </form>

          {/* Footer */}
          <div className="text-center mt-6">
            <span className="text-gray-500">
              Forgot Password?
              <Link to="/recovery" className="text-red-500">
                Recover Now
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Password;
