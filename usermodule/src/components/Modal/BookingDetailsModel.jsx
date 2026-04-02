import React from "react";
import { Modal, Backdrop, Fade, Box, Typography } from "@mui/material";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

function BookingDetailsModal({ open, onClose, booking }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      BackdropComponent={Backdrop}
      BackdropProps={{
        timeout: 500,
      }}
    >
      <Fade in={open}>
        <Box sx={style}>
          <Typography
            variant="h6"
            component="h2"
            className="text-center fw-bold"
          >
            Booking Details
          </Typography>
          {booking && (
            <>
              <table className="table text-center">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Item Type</th>
                    <th scope="col">Item Size</th>
                    <th scope="col">Price</th>
                    <th scope="col">Qty</th>
                    <th scope="col">Total Price</th>
                  </tr>
                </thead>
                <tbody>
                  {booking?.orderData?.map((item, index) => (
                    <tr key={item._id}>
                      <th scope="row">{index + 1}</th>
                      <td>{item?.itemType}</td>
                      <td>{item?.itemSize}</td>
                      <td>&#x20B9;{item?.itemPrice}</td>
                      <td>{item?.quantity}</td>
                      <td>&#x20B9;{item?.quantity * item?.itemPrice}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </Box>
      </Fade>
    </Modal>
  );
}

export default React.memo(BookingDetailsModal);
