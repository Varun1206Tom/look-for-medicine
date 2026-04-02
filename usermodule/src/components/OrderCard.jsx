import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

function OrderCard({ booking }) {
  return (
    <Card style={{backgroundColor: 'rgba(0, 0, 0, 0.5)'}}>
      <CardContent>
        <Typography variant="h5" component="div" className="text-white">
          {booking.userName}
        </Typography>
        <Typography sx={{ mb: 1.5 }} className="text-white">
          {booking.phone}
        </Typography>
        <Typography variant="body2" className="text-white">
          Medicine Name: {booking?.orderData?.medicineName}
          <br />
          Quantity: {booking?.quantity}
          <br />
          Price:  &#8377;{booking?.orderData?.price}
          <br />
          Shipment Address: {booking?.shipmentAddress}
          <br />
          Total Amount: &#8377;{booking?.totalAmount}
          <br />
          Order Date: {new Date(booking?.bookingDate).toDateString()}
          <br />

          <p>Status : {booking?.delivered ? "Delivered" : "Pending"}</p>
        </Typography>
      </CardContent>
    </Card>
  );
}

export default React.memo(OrderCard);
