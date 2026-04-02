import React, { useEffect } from "react";
import "../../css/HomeScreen.css";
import { AppAssets } from "../../constant/AppAssets";
import { IoCheckmarkDoneOutline } from "react-icons/io5";
import AOS from "aos";
import "aos/dist/aos.css";

function OurMission() {
  useEffect(() => {
    AOS.init({ duration: 2000 });
  }, []);
  return (
    <>
      <div className="ourMission">
        <div className="container text-center">
          <h3 className="fw-bold " data-aos="zoom-in">
            Our Mission
          </h3>
          <h6
            className="mt-3 d-flex mx-auto"
            style={{ width: "90%" }}
            data-aos="zoom-in"
          >
            Our mission is to empower individuals to make informed healthcare
            decisions by providing them with access to a diverse range of
            healthcare options. In addition to facilitating the search for
            prescribed medications, we are committed to offering information
            about alternative medicines that may serve as viable alternatives or
            complementary treatments.
          </h6>
        </div>
      </div>

      {/* How it works */}
      <div className=" pt-5 pb-5" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container">
          <div
            className="row shadow-sm p-3 bg-white"
            style={{ borderRadius: "15px" }}
          >
            <div
              className="col-lg-4 col-12 text-center p-3"
              style={{ height: "400px", borderRadius: "20px" }}
              data-aos="fade-up"
            >
              <img
                src={AppAssets.howItWorksSectionImage}
                className="img-fluid position-relative h-100 w-75"
                style={{ borderRadius: "10px" }}
                alt=""
              />
            </div>
            <div className="col-lg-8 col-12 my-auto" data-aos="fade-up">
              <h3 className="fw-bold ">How it works?</h3>
              <h6
                className="mt-3 text-secondary"
                style={{ textAlign: "justify" }}
              >
                Using our platform is straightforward. Users simply input the
                name of the medicine they require into the search bar provided.
                Our intelligent system then scans through our extensive
                database, which contains information about various medical
                stores, including their locations, available medications,
                operating hours, contact details, and additional services.
                Utilizing geolocation technology, the platform identifies the
                user's current location or the specified location in the search
                query. This allows the system to filter medical stores based on
                proximity to the user, ensuring that the search results
                prioritize nearby options.
              </h6>
              <div>
                <ul className="list-unstyled text-secondary fst-italic">
                  <li className="d-flex">
                    <IoCheckmarkDoneOutline className="fs-3 text-warning" />
                    <span className="ms-2">
                      <span>Location-based Filtering: </span> The platform
                      incorporates geolocation technology to identify the user's
                      current location or the location specified in the search
                      query.
                    </span>
                  </li>
                  <li className="d-flex mt-3">
                    <IoCheckmarkDoneOutline className="fs-4 text-warning" />
                    <span className="ms-2">
                      Displaying Results: The platform generates a list of
                      relevant medical stores that carry the searched medication
                      or suitable alternatives.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default OurMission;
