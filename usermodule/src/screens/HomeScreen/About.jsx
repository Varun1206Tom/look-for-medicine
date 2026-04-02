import React, { useEffect } from "react";
import "../../css/HomeScreen.css";
import { IoCheckmarkDoneOutline } from "react-icons/io5";
import { AppAssets } from "../../constant/AppAssets";
import AOS from "aos";
import "aos/dist/aos.css";

function About() {
  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);
  return (
    <div className="about pt-5 pb-5">
      <div className="container">
        <div className="row m-0">
          <div className="col-lg-6 col-12" data-aos="fade-right">
            <h2 className="fw-bold">About Us</h2>
            <p className="text-secondary">
              We understand the importance of access to healthcare, especially
              in times of need. Our platform is dedicated to bridging the gap
              between individuals and essential medical services by providing a
              convenient solution for locating nearby medical stores.
              <br /> <br />
              Using our platform is straightforward. Users can simply enter the
              name of the medicine they're looking for into our search bar. Our
              intelligent system then scans through a vast database to locate
              the nearest medical stores that stock the desired medication.
            </p>
            <div>
              <ul className="list-unstyled text-secondary fst-italic">
                <li className="d-flex">
                  <IoCheckmarkDoneOutline className="fs-3 text-warning" />
                  <span className="ms-2">
                    <span>Precision Search:</span> Our advanced search algorithm
                    ensures accurate and relevant results tailored to the user's
                    specific needs.
                  </span>
                </li>
                <li className="d-flex mt-3">
                  <IoCheckmarkDoneOutline className="fs-3 text-warning" />
                  <span className="ms-2">
                    Precision Search: Our advanced search algorithm ensures
                    accurate and relevant results tailored to the user's
                    specific needs.
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-6 col-12" data-aos="fade-left">
            <img
              src={AppAssets.aboutImage}
              className="img-fluid aboutImage"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
