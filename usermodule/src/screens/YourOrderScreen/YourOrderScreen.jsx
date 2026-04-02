// YourOrderScreen.js
import React, { useCallback, useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import OrderCard from "../../components/OrderCard";
import { userModuleApiBaseUrl } from "../../constant/ApiBaseurl";

function YourOrderScreen() {
  const [bookingData, setBookingData] = useState([]);

  const getOrderData = useCallback(async () => {
    try {
      const token = localStorage.getItem("authenticationToken");
      const response = await fetch(userModuleApiBaseUrl + "/getOrders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await response.json();

      if (response?.status === 200) {
        setBookingData(result);
      } else if (response?.status === 500) {
        alert(result?.error);
      }
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    getOrderData();
  }, [getOrderData]);

  return (
    <div className="homeScreen">
      <Navbar navbarColor={"bg-dark"} />
      <div className=" container pt-3">
        <div className="row">
          {bookingData?.map((booking) => (
            <div className="col-md-4 col-lg-3 col-6 mb-5">
              <OrderCard key={booking._id} booking={booking} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default React.memo(YourOrderScreen);
