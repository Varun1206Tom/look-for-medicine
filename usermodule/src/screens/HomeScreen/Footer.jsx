import React from "react";
import "../../css/HomeScreen.css";
function Footer() {
  return (
    <footer className="footer d-flex align-items-center justify-content-center">
      <p
        className="text-white"
        style={{ letterSpacing: "1px", fontFamily: "serif" }}
      >
        <span className="fw-bold text-warning">NMSF</span> | Copyright © 2024.
        All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
