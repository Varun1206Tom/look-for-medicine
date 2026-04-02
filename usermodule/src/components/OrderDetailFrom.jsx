import React, { useCallback, useState } from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import { userModuleApiBaseUrl } from "../constant/ApiBaseurl";
import { useNavigate } from "react-router-dom";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  height: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 2,
};

function OrderDetailFrom({ openModal, setOpenModal, data }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});

  const handleChange = useCallback(
    (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    },
    [formData]
  );

  const initPayment = useCallback(
    (orderData) => {
      const options = {
        key: "rzp_test_ats3Jzkgu2gDAq",
        amount: orderData.amount,
        currency: orderData.currency,
        name: "NMSF",
        description: "Test Transaction",
        image: orderData?.img,
        order_id: orderData.id,
        handler: async (response) => {
          try {
            const token = localStorage.getItem("authenticationToken");
            const verifyUrl = `${userModuleApiBaseUrl}verify`;
            const verifyResponse = await fetch(verifyUrl, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                ...formData,
                ...data,
              }),
            });
            const result = await verifyResponse.json();
            if (verifyResponse.status === 200) {
              alert(result.message);
              navigate("/yourorders");
            } else {
              console.error("Verification failed:", result);
            }
          } catch (error) {
            console.error("Error during verification:", error);
          }
        },
        theme: {
          color: "#3399cc",
        },
      };
      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    },
    [data, formData, navigate]
  );

  const handlePayment = useCallback(async () => {
    const nameRegex = /^[A-Za-z\s]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!nameRegex.test(formData?.userName)) {
      alert("Please enter a valid name");
      return;
    }
    if (!phoneRegex.test(formData?.phone)) {
      alert("Please enter a valid phone number");
      return;
    }
    try {
      const orderUrl = `${userModuleApiBaseUrl}order`;
      console.log("Sending order data:", {
        formData,
        ...data,
      });
      const orderResponse = await fetch(orderUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          totalAmount: data?.totalAmount,
        }),
      });
      const orderData = await orderResponse.json();
      initPayment(orderData.data);
    } catch (error) {
      console.error("Error during order creation:", error);
    }
  }, [data, formData, initPayment]);

  return (
    <Modal
      aria-labelledby="transition-modal-title"
      aria-describedby="transition-modal-description"
      open={openModal}
      onClose={() => setOpenModal(false)}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={openModal}>
        <Box sx={style}>
          <div className="innerBox">
            <h5 className="text-center medicineNameText">Fill Details</h5>
            <div className="mt-3">
              <label htmlFor="" className="form-label text-white">
                Name
              </label>
              <input
                type="text"
                name="userName"
                className="form-control"
                onChange={handleChange}
              />
            </div>
            <div className="mt-3">
              <label htmlFor="" className="form-label text-white">
                Phone Number
              </label>
              <input
                type="number"
                name="phone"
                className="form-control"
                onChange={handleChange}
              />
            </div>
            <div className="mt-3">
              <label htmlFor="" className="form-label text-white">
                Shipment Address
              </label>
              <input
                type="text"
                name="shipmentAddress"
                className="form-control"
                onChange={handleChange}
              />
            </div>
            <button
              className="btn btn-primary mt-3 text-center w-100"
              onClick={handlePayment}
            >
              Pay Now
            </button>
          </div>
        </Box>
      </Fade>
    </Modal>
  );
}

export default OrderDetailFrom;
