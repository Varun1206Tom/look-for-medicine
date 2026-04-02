import React, { useEffect } from "react";
import Navbar from "../../components/Navbar";
import "../../css/HomeScreen.css";
import { Link } from "react-router-dom";
import About from "./About";
import OurMission from "./OurMission";
import Footer from "./Footer";
import AOS from "aos";
import "aos/dist/aos.css";

function HomeScreen() {
  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);
  return (
    <>
      <div className="homeScreen">
        <Navbar />
        <div className="mainTitleDiv my-auto" data-aos="zoom-in">
         <div>
            <h2 className="welcomeTitle">Welcome to our</h2>
            <h1 className="title">Nearest Medical Store Finder</h1>
            <h6 className="sloganText">
              "Your Path to Health: Explore and Discover the Perfect Medicines for
              You!"
            </h6>
            <Link to="/search" className="searchButton btn">
              Search
            </Link>
         </div>
        </div>
      </div>
      <About />
      <OurMission />
      <Footer />
    </>
  );
}

export default React.memo(HomeScreen);
