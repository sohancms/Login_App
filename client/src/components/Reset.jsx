import React, { useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useFormik } from "formik";
import { resetPasswordValidation } from "../helper/validate";
import { resetPassword } from "../helper/helper";
import { useAuthStore } from "../store/store";
import { useNavigate, Navigate } from "react-router-dom";
import useFetch from "../hooks/fetch.hook";

import styles from "../styles/Username.module.css";

const Reset = () => {
  const { username } = useAuthStore((state) => state.auth);
  const navigate = useNavigate();
  const [{ isLoading, apiData, status, serverError }] =
    useFetch("createResetSession");

  useEffect(() => {
    console.log(apiData);
  });

  const formik = useFormik({
    initialValues: {
      password: "admin@123",
      confirm_pwd: "admin@123",
    },
    validate: resetPasswordValidation,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async (values) => {
      let resetPromise = resetPassword({ username, password: values.password });

      toast.promise(resetPromise, {
        loading: "Updating...",
        success: <b>Reset Successfully...!</b>,
        error: <b>Could not Reset!</b>,
      });

      resetPromise.then(function () {
        navigate("/password");
      });
    },
  });

  if (isLoading) return <h1 className="text-2xl font-bold">isLoading</h1>;
  if (serverError)
    return <h1 className="text-xl text-red-500">{serverError.message}</h1>;
  if (status && status !== 201)
    return <Navigate to={"/password"} replace={true}></Navigate>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#dde1e7]">
      <Toaster position="top-center" reverseOrder={false} />

      <div className="text-center">
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-700 mb-6">Reset</h1>
        <p className="text-gray-500 mb-8">Enter new password.</p>

        {/* Card */}
        <div className={styles.card}>
          {/* Avatar */}

          {/* Form */}
          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5">
            {/* Input */}
            <input
              {...formik.getFieldProps("password")}
              type="text"
              placeholder="New password"
              className={styles.textbox}
            />
            <input
              {...formik.getFieldProps("confirm_pwd")}
              type="text"
              placeholder="Repeat password"
              className={styles.textbox}
            />

            {/* Button */}
            <button type="submit" className={styles.btn}>
              Reset
            </button>
          </form>

          {/* Footer */}
        </div>
      </div>
    </div>
  );
};
export default Reset;
