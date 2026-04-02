import React, { useCallback, useEffect, useState } from "react";
import "../../css/SearchScreen.css";
import { FaLocationDot, FaPhone } from "react-icons/fa6";
import { FaRupeeSign } from "react-icons/fa";
import { AppAssets } from "../../constant/AppAssets";
import { Link, useNavigate } from "react-router-dom";
import { userModuleApiBaseUrl } from "../../constant/ApiBaseurl";
import OrderModal from "../../components/Modal/OrderModal";

function SearchScreen() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [medicalStores, setMedicalStores] = useState([]);
  const [alternativeMedicine, setAlternativeMedicine] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);

  const getData = async () => {
    try {
      const response = await fetch(userModuleApiBaseUrl + "search");
      const data = await response.json();
      if (response.status === 200) {
        setData(data);
      } else if (response.status === 500) {
        alert(data.error);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const { medicines, medicalStores } = data;
    let isMedicinePresent = false;

    setMedicalStores([]);
    setAlternativeMedicine([]);

    for (const medicine of medicines) {
      if (medicine?.medicineName?.toLowerCase() === searchKeyword) {
        isMedicinePresent = true;
        break;
      }
    }

    if (isMedicinePresent) {
      const matchingMedicines = medicines.filter((medicine) => {
        const medicineStock = medicine?.stock;
        const checkMedicineStock =
          medicine?.medicineName?.toLowerCase() === searchKeyword &&
          medicineStock >= 1;
        return checkMedicineStock;
      });

      const matchingMedicalStores = medicalStores?.filter((store) => {
        const medicalStoreMedicines = store?.product.map((medicineId) =>
          medicineId.toString()
        );
        const isMatchingStore = medicalStoreMedicines?.some((medicineId) =>
          matchingMedicines.some(
            (matchingMedicine) => matchingMedicine?._id === medicineId
          )
        );
        return isMatchingStore;
      });

      //check for location
      if (location) {
        const matchingMedicalStoresWithLocation = matchingMedicalStores?.filter(
          (store) => {
            const medicalStoreLocation = store?.storeAddress;
            const isMatchingLocation = medicalStoreLocation
              ?.toLowerCase()
              .includes(location);
            return isMatchingLocation;
          }
        );
        if (matchingMedicalStoresWithLocation?.length === 0) {
          setMessage(
            "Medicine is not available in your entered location, below are medical store location where it is available"
          );
          setMedicalStores(matchingMedicalStores);
          setMessage("");
        } else {
          setMedicalStores(matchingMedicalStoresWithLocation);
          setMessage("");
        }
      } else {
        setMedicalStores(matchingMedicalStores);
        setMessage("");
      }

      //check for alternatives
      if (matchingMedicines.length === 0) {
        const getSearchMedicineContent = medicines.filter((medicine) => {
          const searchMedicine =
            medicine?.medicineName?.toLowerCase() === searchKeyword;
          return searchMedicine;
        });

        const content = getSearchMedicineContent[0]?.content;

        const alternativeMedicines = medicines?.filter((medicine) => {
          const alternativeMedicine =
            medicine?.content?.toLowerCase() === content?.toLowerCase() &&
            medicine?.stock >= 1;
          return alternativeMedicine;
        });
        const uniqueMedicine = new Map();
        const uniqueObject = alternativeMedicines.filter((obj) => {
          if (!uniqueMedicine?.has(obj?.medicineName)) {
            uniqueMedicine?.set(obj?.medicineName, true);
            return true;
          }
          return false;
        });

        if (uniqueObject?.length === 0) {
          setMessage("Medicine found but don't have stock in all stores");
          setAlternativeMedicine([]);
          setMedicalStores([]);
          return;
        }
        setMessage(
          "Medicine found but don't have stock in all stores, Below is the alternative medicine having same content",
          content
        );
        setAlternativeMedicine(uniqueObject);
        setMedicalStores([]);
      }
    } else {
      setMessage("Medicine not found");
      setMedicalStores([]);
    }
  };

  const getUserLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;
      fetch(url)
        .then((res) => res.json())
        .then((data) => {
          setLocation(data?.address?.suburb?.toLowerCase());
        });
    });
  };

  const openModal = useCallback((item) => {
    const token = localStorage.getItem("authenticationToken");
    if (!token) {
      alert("Please login to order");
      navigate("/login");
    } else {
      setSelectedStore(item);
      setShowOrderModal(true);
    }
  }, [navigate]);

  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    const filteredSuggestions = data?.medicines?.filter((medicine) =>
      medicine?.medicineName
        ?.toLowerCase()
        ?.includes(searchKeyword.toLowerCase())
    );
    let uniqueMedicineName = new Map();
    const uniqueFilteredSuggestions = filteredSuggestions?.filter((obj) => {
      if (!uniqueMedicineName?.has(obj?.medicineName)) {
        uniqueMedicineName?.set(obj?.medicineName, true);
        return true;
      }
      return false;
    });
    setSuggestions(uniqueFilteredSuggestions);
  }, [searchKeyword, data?.medicines]);

  return (
    <div className="searchScreen">
      <div className="searchScreenSection bg-dark">
        <nav className="navbar container">
          <Link className="navbar-brand fs-5" to="/">
            <img
              src={AppAssets.logoImage}
              className="img-fluid logoImage me-1"
              alt="logo"
            />
            <span className="fw-bold">NMSF</span>
          </Link>
        </nav>
        <div className="searchScreenSectionInnerDiv">
          <div className="row px-3 w-100 searchInputRow">
            <div className="col-12 col-lg-5 d-lg-flex d-block">
              <input
                type="text"
                className="form-control locationInput"
                placeholder="Your Current Location"
                onChange={(e) => setLocation(e.target.value.toLowerCase())}
                value={location}
              />
              <button
                className="btn btn-primary ms-2"
                onClick={getUserLocation}
              >
                Get Location
              </button>
            </div>
            <form
              className="col-12 col-lg-7 d-lg-flex d-block"
              onSubmit={handleSearch}
            >
              <input
                type="text"
                className="form-control searchInput"
                placeholder="Search Medicine"
                onChange={(e) => setSearchKeyword(e.target.value.toLowerCase())}
                list="medicineSuggestions"
              />
              <datalist id="medicineSuggestions">
                {suggestions?.map((medicine) => (
                  <option key={medicine?._id} value={medicine?.medicineName} />
                ))}
              </datalist>
              <button className="btn btn-primary ms-2" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="storeListSection mt-4">
        <div className="container">
          <div className="row">
            {message && (
              <div className="col-12 text-center alert-danger p-3 mb-4">
                {message}
              </div>
            )}
            {medicalStores &&
              medicalStores?.map((store) => (
                <div className="col-lg-3 col-12 mb-4 h-100">
                  <div
                    className="card shadow"
                    style={{ maxHeight: "430px", width: "300px" }}
                  >
                    <img
                      src={
                        store?.storeImage
                          ? store?.storeImage
                          : AppAssets.defaultStoreImage
                      }
                      alt=""
                      className="card-img-top "
                      style={{
                        height: "200px",
                      }}
                    />
                    <div className="card-body">
                      <div className="d-flex align-items-start justify-content-between">
                        <h5 className="card-title">{store?.storename}</h5>
                      </div>
                      <div className="d-flex align-items-center">
                        <FaLocationDot className="fs-6 me-2 addressIcon" />
                        <span className="address">{store?.storeAddress}</span>
                      </div>
                      <div className="d-flex align-items-center mt-3">
                        <FaPhone className="fs-6 me-2 addressIcon" />
                        <span className="address">{store?.phone}</span>
                      </div>
                      <hr />
                      <div className="d-flex justify-content-between timingDiv">
                        <p className="card-text ">
                          <span>Open</span> :
                          <span> {store?.storeStartTime}AM</span>
                        </p>
                        <p className="card-text">
                          <span>Close</span> :
                          <span> {store?.storeCloseTime}PM</span>
                        </p>
                      </div>
                      <button
                        className="btn btn-primary"
                        onClick={() => openModal(store)}
                      >
                        Make Order
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            {alternativeMedicine &&
              alternativeMedicine?.map((medicine) => (
                <div className="col-lg-3 col-12 mb-4 h-100">
                  <div className="card shadow" style={{ maxHeight: "400px" }}>
                    <img
                      src={
                        medicine?.medicineImage
                          ? medicine?.medicineImage
                          : AppAssets.defaultMedicineImage
                      }
                      alt=""
                      className="card-img-top"
                      style={{ height: "200px" }}
                    />
                    <div className="card-body">
                      <div className="d-flex align-items-start justify-content-between">
                        <h6 className="card-title">{medicine?.medicineName}</h6>
                        <h6 className="badge bg-success mt-1">
                          {medicine?.content}
                        </h6>
                      </div>
                      <div className="d-flex align-items-center">
                        Content :
                        <span className="address"> {medicine?.content}</span>
                      </div>
                      <div className="d-flex align-items-center mt-3">
                        <FaRupeeSign className="fs-6 me-2 addressIcon" />
                        <span className="address"> {medicine?.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
          <OrderModal
            open={showOrderModal}
            handleClose={() => setShowOrderModal(false)}
            selectedStore={selectedStore}
            searchKeyword={searchKeyword}
          />
        </div>
      </div>
    </div>
  );
}

export default React.memo(SearchScreen);
