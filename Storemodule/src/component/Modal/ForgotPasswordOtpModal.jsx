import React, { useEffect, useState } from "react";
import "../../css/CommonStyle.css";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { storeModuleApiBaseUrl } from "../../constant/ApiBaseUrl";

function ForgotPasswordOtpModal({ setModal, userId, email }) {
  const navigate = useNavigate;
  const [showPassword, setShowPassword] = useState(false);
  const [data, setData] = useState({});

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await fetch(
        storeModuleApiBaseUrl + "verifyotp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ ...data, userId }),
        }
      );
      const res = await response.json();
      if (response.status === 200) {
        alert(res.message);
        setModal(false);
        navigate("/");
      } else if (response.status === 400) {
        alert(res.error);
      } else if (response.status === 500) {
        alert(res.error);
      }
    } catch (err) {
      console.log(err);
    }
  }

  async function Resendotp(e) {
    e.preventDefault();
    try {
      const response = await fetch(
        storeModuleApiBaseUrl + "resentOtp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ userId, email }),
        }
      );
      const res = await response.json();
      if (response.status === 200) {
        alert(res.message);
      } else if (response.status === 500) {
        alert(res.error);
      }
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);

  return (
    <>
      <form className="loginForm w-75 p-lg-5 p-3" onSubmit={handleSubmit} data-aos="zoom-in">
        <div className="d-flex">
          <ArrowBackIcon
            className="me-2 text-white"
            onClick={() => setModal(false)}
          />
          <h5 className="fw-bold text-white text-center">Verify OTP</h5>
        </div>
        <div className="mb-3">
          <label className="form-label">Enter OTP</label>
          <input
            type="number"
            name="otp"
            className="form-control"
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">New Password</label>
          <input
            type={showPassword ? "text" : "password"}
            className="form-control"
            name="password"
            onChange={handleChange}
          />
          <span
            className="password-toggle-icon btn mt-3"
            onClick={() => setShowPassword(!showPassword)}
          >
            {!showPassword ? (
              <VisibilityIcon fontSize="small" />
            ) : (
              <VisibilityOffIcon fontSize="small" />
            )}
          </span>
        </div>
        <div className="d-flex">
          <button type="submit" className=" loginButton py-2 me-3">
            Submit
          </button>
          <button onClick={Resendotp} className=" loginButton py-2  me-3">
            Resend OTP
          </button>
        </div>
      </form>
    </>
  );
}

export default ForgotPasswordOtpModal;
