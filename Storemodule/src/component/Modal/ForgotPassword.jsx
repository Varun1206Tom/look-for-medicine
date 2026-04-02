import React, { useEffect, useState } from "react";
import "../../css/CommonStyle.css";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ForgotPasswordOtpModal from "./ForgotPasswordOtpModal";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { storeModuleApiBaseUrl } from "../../constant/ApiBaseUrl";

function ForgotPassword({ setModal }) {
  const [showOTP, setShowOTP] = useState(false);
  const [email, setEmail] = useState(null);
  const [userId, setUserId] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await fetch(
        storeModuleApiBaseUrl + "forgotpassword",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );
      const res = await response.json();
      if (response.status === 200) {
        alert(res.message);
        setShowOTP(true);
        setUserId(res.userId);
      } else if (response.status === 404) {
        alert(res.error);
      } else if (response.status === 500) {
        alert(res.error);
      }
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    AOS.init({duration: 2000});
  },[])
  
  return (
    <>
      {showOTP ? (
        <ForgotPasswordOtpModal
          setModal={setModal}
          userId={userId}
          email={email}
        />
      ) : (
        <form className="loginForm w-75 p-lg-5 p-3" onSubmit={handleSubmit} data-aos="zoom-in">
          <div className="d-flex">
            <ArrowBackIcon
              className="me-2 text-white"
              onClick={() => setModal(false)}
            />
            <h5 className="fw-bold text-white text-center">Forgot Password</h5>
          </div>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit" className="loginButton py-2">
            Get OTP
          </button>
        </form>
      )}
    </>
  );
}

export default ForgotPassword;
