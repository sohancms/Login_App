import React, { useState } from "react";
import avatar from "../assets/profile.png";
import toast, { Toaster } from "react-hot-toast";
import { useFormik } from "formik";
import { profileValidation } from "../helper/validate";
import convertToBase64 from "../helper/convert";
import useFetch from "../hooks/fetch.hook";
import { updateUser } from "../helper/helper";
import { useNavigate } from "react-router-dom";

import styles from "../styles/Username.module.css";
import extend from "../styles/Profile.module.css";

const Profile = () => {
  const [file, setFile] = useState();
  const [{ isLoading, apiData, serverError }] = useFetch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      firstName: apiData?.firstName || "",
      lastName: apiData?.lastName || "",
      email: apiData?.email || "",
      mobile: apiData?.mobile || "",
      address: apiData?.address || "",
    },
    enableReinitialize: true,
    validate: profileValidation,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async (values) => {
      values = await Object.assign(values, {
        profile: file || apiData?.profile || "",
      });
      let updatePromise = updateUser(values);

      toast.promise(updatePromise, {
        loading: "Updating...",
        success: <b>Update Successfully...!</b>,
        error: (err) => <b>{err?.error || "Could not Update!"}</b>,
      });
    },
  });

  /** formik doensn't support file upload so we need to create this handler */
  const onUpload = async (e) => {
    const base64 = await convertToBase64(e.target.files[0]);
    setFile(base64);
  };

  // logout handler function
  function userLogout() {
    localStorage.removeItem("token");
    navigate("/");
  }

  if (isLoading) return <h1 className="text-2xl font-bold">isLoading</h1>;
  if (serverError)
    return <h1 className="text-xl text-red-500">{serverError.message}</h1>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#dde1e7]">
      <Toaster position="top-center" />

      <div className="text-center">
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-700 mb-6">Profile</h1>
        <p className="text-gray-500 mb-8">You can update the details.</p>

        {/* Card */}
        <div className={styles.card}>
          {/* Avatar */}
          <div className="flex justify-center mb-6">
            <label htmlFor="profile">
              <img
                src={apiData?.profile || file || avatar}
                className={`${styles.profile_img} ${extend.profile_img}`}
                alt="avatar"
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
            <div className="name flex gap-10">
              <input
                {...formik.getFieldProps("firstName")}
                type="text"
                placeholder="FirstName"
                className={styles.textbox}
              />
              <input
                {...formik.getFieldProps("lastName")}
                type="text"
                placeholder="LastName"
                className={styles.textbox}
              />
            </div>
            <div className="name flex gap-10">
              <input
                {...formik.getFieldProps("mobile")}
                type="text"
                placeholder="Mobile No"
                className={styles.textbox}
              />
              <input
                {...formik.getFieldProps("email")}
                type="text"
                placeholder="Email"
                className={styles.textbox}
              />
            </div>
            <div className="name flex flex-col gap-5">
              <input
                {...formik.getFieldProps("address")}
                type="text"
                placeholder="Address"
                className={styles.textbox}
              />
              {/* Button */}
              <button type="submit" className={`${styles.btn}`}>
                Update
              </button>
            </div>
          </form>

          {/* Footer */}
          <div className="text-center mt-6">
            <span className="text-gray-500">
              come back later?
              <button onClick={userLogout} className="text-red-500" to="/">
                Logout
              </button>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Profile;
