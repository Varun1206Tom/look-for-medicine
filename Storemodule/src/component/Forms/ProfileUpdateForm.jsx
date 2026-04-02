import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../../firebase";
import { v4 } from "uuid";
import { storeModuleApiBaseUrl } from "../../constant/ApiBaseUrl";

function ProfileUpdateForm(props) {
  const {
    storeOwnerData,
    setStoreOwnerData,
    setShowPasswordForm,
    setShowForm,
    getStoreOwnerData,
  } = props;

  const [imageUpload, setImageUpload] = useState(null);

  const handleChange = (e) => {
    setStoreOwnerData({
      ...storeOwnerData,
      [e.target.name]: e.target.value,
    });
  };

  const uploadFile = async () => {
    if (imageUpload == null) return;

    const imageRef = ref(
      storage,
      `storeimages/${Date.now() + imageUpload.name + v4()}`
    );
    await uploadBytes(imageRef, imageUpload);
    const imageUrl = await getDownloadURL(imageRef);
    return imageUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(storeOwnerData?.phone)) {
      alert("Please enter a valid phone number");
      return;
    }
    if (imageUpload) {
      const fileExtension = imageUpload?.name?.split(".").pop().toLowerCase();
      if (!["jpg", "jpeg", "png"].includes(fileExtension)) {
        alert("Please select a valid video file (jpg, jpeg, png).");
        return;
      }
    }
    try {
      const imageUrl = await uploadFile();
      const response = await fetch(
        storeModuleApiBaseUrl + "updateStoreProfile",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem(
              "authenticationToken"
            )}`,
          },
          body: JSON.stringify({ ...storeOwnerData, storeImage: imageUrl }),
        }
      );
      const res = await response.json();

      if (response.status === 200) {
        alert(res.message);
        getStoreOwnerData();
      } else if (response.status === 400) {
        alert(res.error);
      } else if (response.status === 500) {
        alert(res.error);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <form className="profileUpdateForm p-4" onSubmit={handleSubmit}>
        <div className="col-12 d-flex justify-content-end">
          <NavLink onClick={() => setShowPasswordForm(true)}>
            ChangePassword
          </NavLink>
        </div>
        <div className="row">
          <div className="mb-3">
            <label for="recipient-name" className="col-form-label">
              Store Name
            </label>
            <input
              type="text"
              value={storeOwnerData.storename}
              className="form-control"
              onChange={handleChange}
              name="storename"
            />
          </div>
          <div className="mb-3 col-6">
            <label for="recipient-name" className="col-form-label">
              Phone
            </label>
            <input
              type="number"
              value={storeOwnerData.phone}
              className="form-control"
              onChange={handleChange}
              name="phone"
            />
          </div>
          <div className="mb-3 col-6">
            <label for="recipient-name" className="col-form-label">
              Address
            </label>
            <input
              type="text"
              value={storeOwnerData.storeAddress}
              className="form-control"
              onChange={handleChange}
              name="storeAddress"
            />
          </div>
          <div className="mb-3 col-6">
            <label for="recipient-name" className="col-form-label">
              Area
            </label>
            <input
              type="text"
              value={storeOwnerData.area}
              onChange={handleChange}
              className="form-control"
              name="area"
            />
          </div>
          <div className="mb-3 col-6">
            <label for="recipient-name" className="col-form-label">
              Start Time
            </label>
            <input
              type="time"
              name="storeStartTime"
              value={storeOwnerData.storeStartTime}
              onChange={handleChange}
              className="form-control"
            />
          </div>
          <div className="mb-3 col-6">
            <label for="recipient-name" className="col-form-label">
              Close Time
            </label>
            <input
              type="time"
              name="storeCloseTime"
              value={storeOwnerData.storeCloseTime}
              onChange={handleChange}
              className="form-control"
            />
          </div>
          <div className="mb-3 col-6">
            <label for="recipient-name" className="col-form-label">
              Change Photo
            </label>
            <input
              type="file"
              label="image"
              name="storeImage"
              className="form-control"
              accept=".jpeg, .png, .jpg"
              onChange={(e) => {
                setImageUpload(e.target.files[0]);
              }}
            />
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-gradCancel"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-grad">
              Update
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ProfileUpdateForm;
