import axios from "axios";
import { jwtDecode } from "jwt-decode";

axios.defaults.baseURL = import.meta.env.VITE_SERVER_DOMAIN;
/** Make API Requests */

/** To get username from Token */
export async function getUsername() {
  const token = localStorage.getItem("token");
  if (!token) return Promise.reject("Cannot find Token");
  let decode = jwtDecode(token);
  return decode;
}

/** authenticate function */
export async function authenticate(username) {
  try {
    return await axios.post("/api/authenticate", { username });
  } catch (error) {
    console.log(error);
    return { error: "Username doesn't exist...!" };
  }
}

/** get User details */
export async function getUser({ username }) {
  try {
    const { data } = await axios.get(`/api/user/${username}`);
    return { data };
  } catch (error) {
    console.log(error);
    return { error: "Password doesn't Match...!" };
  }
}

/** register user function */
export async function registerUser(credentials) {
  try {
    const {
      data: { msg },
      status,
    } = await axios.post(`/api/register`, credentials);

    let { username, email } = credentials;

    /** send email */
    if (status === 201) {
      try {
        await axios.post("/api/registerMail", {
          username,
          userEmail: email,
          text: msg,
        });
      } catch (mailError) {
        // Do not fail registration if SMTP credentials are missing/misconfigured.
        console.log("Registration succeeded but welcome email failed:", mailError);
      }
    }

    return Promise.resolve(msg);
  } catch (error) {
    const message =
      error?.response?.data?.error?.error ||
      error?.response?.data?.error ||
      error?.response?.data?.msg ||
      "Could not Register.";
    return Promise.reject({ error: message });
  }
}

/** login function */
export async function verifyPassword({ username, password }) {
  try {
    if (username) {
      const { data } = await axios.post("/api/login", { username, password });
      return Promise.resolve({ data });
    }
  } catch (error) {
    const message =
      error?.response?.data?.error ||
      error?.response?.data?.msg ||
      "Password doesn't Match...!";
    return Promise.reject({ error: message });
  }
}

/** update user profile function */
export async function updateUser(response) {
  try {
    const token = await localStorage.getItem("token");
    const data = await axios.put("/api/updateuser", response, {
      headers: { Authorization: `Bearer ${token}` },
    });

    return Promise.resolve({ data });
  } catch (error) {
    const message =
      error?.response?.data?.error ||
      error?.response?.data?.msg ||
      "Couldn't Update Profile...!";
    return Promise.reject({ error: message });
  }
}

/** generate OTP */
export async function generateOTP(username) {
  try {
    const {
      data: { code },
      status,
    } = await axios.get("/api/generateOTP", { params: { username } });

    // send mail with the OTP
    if (status === 201) {
      try {
        let {
          data: { email },
        } = await getUser({ username });
        let text = `Your Password Recovery OTP is ${code}. Verify and recover your password.`;
        await axios.post("/api/registerMail", {
          username,
          userEmail: email,
          text,
          subject: "Password Recovery OTP",
        });
      } catch (mailError) {
        console.log("OTP generated but email sending failed:", mailError);
      }
    }
    return Promise.resolve(code);
  } catch (error) {
    return Promise.reject({ error });
  }
}

/** verify OTP */
export async function verifyOTP({ username, code }) {
  try {
    const { data, status } = await axios.get("/api/verifyOTP", {
      params: { username, code },
    });
    return { data, status };
  } catch (error) {
    return Promise.reject(error);
  }
}

/** reset password */
export async function resetPassword({ username, password }) {
  try {
    const { data, status } = await axios.put("/api/resetPassword", {
      username,
      password,
    });
    return Promise.resolve({ data, status });
  } catch (error) {
    return Promise.reject({ error });
  }
}
