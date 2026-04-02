import React, { useCallback, useEffect, useState } from "react";
import Sidebar from "../../component/Navigation/Sidebar";
import "../../css/MainScreen.css";
import { storeModuleApiBaseUrl } from "../../constant/ApiBaseUrl";
import CheckIcon from "@mui/icons-material/Check";
import LoadinSpinner from "../../component/LoadinSpinner";
import { AppAssets } from "../../constant/AppAssets";

function OrderScreen() {
  const [bookingData, setBookingData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const getOrderData = useCallback(async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem("authenticationToken");
      const response = await fetch(storeModuleApiBaseUrl + "/getOrders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await response.json();

      if (response?.status === 200) {
        setBookingData(result);
        setIsLoading(false);
      } else if (response?.status === 500) {
        alert(result?.error);
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  }, []);

  const updateStatus = useCallback(
    async (id) => {
      try {
        const response = await fetch(
          storeModuleApiBaseUrl + "/updateOrderStatus/" + id,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const result = await response.json();
        if (response?.status === 200) {
          alert(result?.message);
          getOrderData();
        } else if (response?.status === 500) {
          alert(result?.error);
        }
      } catch (error) {
        console.log(error);
      }
    },
    [getOrderData]
  );

  useEffect(() => {
    getOrderData();
  }, [getOrderData]);
  return (
    <div className="mainScreen">
      <Sidebar />

      <div className="orderTableMainDiv m-3">
        <h4 className="orderTitle text-white">Orders</h4>
        {isLoading && <LoadinSpinner />}

        <div className="mt-3 tableDiv">
          <table className="table table-striped table-light table-hover text-center orderTable">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Phone</th>
                <th scope="col">Address</th>
                <th scope="col">Total Amount</th>
                <th scope="col">Order Date</th>
                <th scope="col">Medicine Name</th>
                <th scope="col">Quantity</th>
                <th scope="col">Delivered</th>
              </tr>
            </thead>

            <tbody>
              {bookingData?.map((item, index) => (
                <tr key={index}>
                  <th scope="row">{index + 1}</th>
                  <td>{item?.userName}</td>
                  <td>{item?.phone}</td>
                  <td>{item?.shipmentAddress}</td>
                  <td>&#8377;{item?.totalAmount}</td>
                  <td>{new Date(item?.bookingDate).toDateString()}</td>
                  <td>{item?.orderData?.medicineName}</td>
                  <td>{item?.quantity}</td>
                  <td>
                    {item?.delivered ? (
                      <CheckIcon />
                    ) : (
                      <button
                        className="btn btn-success"
                        disabled={item?.delivered}
                        onClick={() => updateStatus(item?._id)}
                      >
                        {item?.delivered ? <CheckIcon /> : "Deliver"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {bookingData?.length === 0 && (
            <div className=" text-center">
              <img
                src={AppAssets?.notFoundImage}
                className="img-fluid w-25 notFoundImage"
                alt=""
              />
              <h4 className="text-secondary noMedicineFoundText">
                No Orders Available
              </h4>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default React.memo(OrderScreen);
