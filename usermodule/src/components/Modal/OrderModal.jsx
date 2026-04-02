import React, { useCallback, useEffect } from "react";
import "../../css/CommonStyle.css";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import { userModuleApiBaseUrl } from "../../constant/ApiBaseurl";
import OrderDetailFrom from "../OrderDetailFrom";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 2,
};

const EachItem = ({ title, label }) => (
  <div className="d-flex align-items-center">
    <label htmlFor="" className="form-label me-3 labelText">
      {label} :
    </label>

    <h6 className="valueText">{title}</h6>
  </div>
);

function OrderModal({ open, handleClose, selectedStore, searchKeyword }) {
  const [medicineData, setMedicineData] = React.useState({});
  const [quantity, setQuantity] = React.useState(1);
  const [openModal, setOpenModal] = React.useState(false);
  const [totalAmount, setTotalAmount] = React.useState();

  const getSearchMedicine = useCallback(async () => {
    try {
      const response = await fetch(
        userModuleApiBaseUrl +
          "getSearchMedicines/" +
          selectedStore?._id +
          "/" +
          searchKeyword,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const res = await response.json();
      if (response.status === 200) {
        setMedicineData(res[0]);
      } else if (response.status === 500) {
        alert(res.error);
      }
    } catch (error) {
      console.log(error);
    }
  }, [searchKeyword, selectedStore?._id]);

  const handleOpenModal = useCallback(() => {
    if (quantity > medicineData?.stock) {
      alert("Quantity is not available. Please try with lower quantity.");
    } else {
      setOpenModal(true);
    }
  }, [medicineData?.stock, quantity]);

  const handleQuantiyChange = useCallback(
    (e) => {
      setQuantity(e.target.value);
      if (e.target.value > 0) {
        setTotalAmount(e.target.value * medicineData?.price);
      } else {
        setTotalAmount(medicineData?.price);
      }
    },
    [medicineData?.price]
  );

  useEffect(() => {
    if (searchKeyword !== "" && selectedStore) {
      getSearchMedicine();
    }
  }, [getSearchMedicine, selectedStore, searchKeyword]);

  return (
    <>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={open}>
          <Box sx={style}>
            <div className="innerBox">
              {medicineData && (
                <>
                  <h5 className="text-center medicineNameText">
                    {medicineData?.medicineName}
                  </h5>
                  <p className="text-white fst-italic medicineDescriptionText">
                    {medicineData?.medicineDescription}
                  </p>
                  <EachItem label="content" title={medicineData?.content} />
                  <EachItem
                    label="Available Stock"
                    title={medicineData?.stock}
                  />
                  <EachItem label="Price" title={"₹" + medicineData?.price} />

                  <div className="d-flex  align-items-center mb-3">
                    <label htmlFor="" className="form-label me-3 text-white">
                      Enter quantity
                    </label>
                    <input
                      type="number"
                      name="quantity"
                      min="1"
                      max={medicineData?.stock}
                      defaultValue="1"
                      className="form-control w-50"
                      onChange={handleQuantiyChange}
                    />
                  </div>
                  <div className="d-flex align-items-center">
                    <label
                      htmlFor=""
                      className="form-label me-3 labelText text-warning"
                    >
                      Total Amount :
                    </label>

                    <h6 className="valueText text-warning">
                      ₹{totalAmount ? totalAmount : medicineData?.price}
                    </h6>
                  </div>
                  <button className="btn btn-primary" onClick={handleOpenModal}>
                    Make Paymenet
                  </button>
                </>
              )}
            </div>
          </Box>
        </Fade>
      </Modal>
      <OrderDetailFrom
        openModal={openModal}
        setOpenModal={setOpenModal}
        data={{ ...medicineData, quantity, totalAmount, selectedStore }}
      />
    </>
  );
}

export default React.memo(OrderModal);
