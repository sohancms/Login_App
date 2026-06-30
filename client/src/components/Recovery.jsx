import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useAuthStore } from "../store/store";
import styles from "../styles/Username.module.css";
import { generateOTP, verifyOTP } from "../helper/helper";
import { useNavigate } from "react-router-dom";

const Recovery = () => {
  const { username } = useAuthStore((state) => state.auth);
  const [OTP, setOTP] = useState();
  const navigate = useNavigate();

  useEffect(() => {
    generateOTP(username).then((OTP) => {
      console.log(OTP);
      if (OTP) return toast.success("OTP has been send to your email!");
      return toast.error("Problem while generating OTP!");
    });
  }, [username]);

  async function onSubmit(e) {
    e.preventDefault();
    try {
      let { status } = await verifyOTP({ username, code: OTP });
      if (status === 201) {
        toast.success("Verify Successfully!");
        return navigate("/reset");
      }
    } catch (error) {
      console.log(error);
      return toast.error("Wront OTP! Check email again!");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#dde1e7]">
      <Toaster position="top-center" reverseOrder={false} />

      <div className="text-center">
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-700 mb-6">Recovery</h1>
        <p className="text-gray-500 mb-8">Enter OTP to recover password</p>

        {/* Card */}
        <div className={`${styles.card} !w-[375px]`}>
          {/* Avatar */}

          {/* Form */}
          <form className="flex flex-col gap-5" onSubmit={onSubmit}>
            <span className="text-sm font-bold text-gray-700 mb-6">
              Enter 6 digit OTP sent to your email address
            </span>
            {/* Input */}
            <input
              type="text"
              placeholder="OTP"
              className={styles.textbox}
              // value={OTP}
              onChange={(e) => setOTP(e.target.value)}
            />

            {/* Button */}
            <button type="submit" className={styles.btn}>
              Recover
            </button>
          </form>

          {/* Footer */}
          <div className="text-center mt-6">
            <span className="text-gray-500">
              Can't get OTP <button className="text-red-500">Resend</button>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Recovery;
