import bookingimg from "./assets/booking-image.svg";
import { useState, useMemo, useEffect } from "react";
import countryList from "react-select-country-list";
import verify from "./assets/verify.svg";
import Nav from "./Nav";
import { useTranslation } from "react-i18next";
import "./Booking.css";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import API_URL from "./config";
import { useNavigate, useLocation } from "react-router-dom";

// Fix marker icon issue for leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// 🌍 Location Picker Modal Component
function LocationPicker({ show, onClose, onSelect }) {
  const [position, setPosition] = useState(null);
  const { t } = useTranslation();

  useEffect(() => {
    if (show && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition([pos.coords.latitude, pos.coords.longitude]);
        },
        () => {
          setPosition([24.7136, 46.6753]);
        }
      );
    }
  }, [show]);

  function LocationMarker() {
    useMapEvents({
      click(e) {
        setPosition([e.latlng.lat, e.latlng.lng]);
      },
    });
    return position ? <Marker position={position} /> : null;
  }

  if (!show || !position) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ background: "rgba(0,0,0,0.7)" }}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered bg-transparent">
        <div className="modal-content text-center my-5 bg-white">
          <div className="modal-header">
            <h5>{t("contactus.Select Location")}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body" style={{ height: 400 }}>
            <MapContainer
              center={position}
              zoom={13}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <LocationMarker />
            </MapContainer>
          </div>
          <div className="modal-footer">
            <button
              className="btn btn-primary"
              onClick={() => {
                onSelect(position);
                onClose();
              }}
            >
              {t("contactus.Select This Location")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 🧾 Main Booking Form Component
function FormPage() {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    country: "",
    phone: "",
    email: "",
    address: "",
    lat: "",
    lng: "",
    GoogleMapsLink: "",
    type: "", 
  });

  const [errors, setErrors] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);
  const [showMap, setShowMap] = useState(false);
  // ✅ Success & Error modals
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { t } = useTranslation();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!formData.fname) newErrors.fname = "First name is required";
    else if (!/^[A-Za-z\u0600-\u06FF\s]+$/.test(formData.fname))
      newErrors.fname = "First name must be letters only";
    if (!formData.lname) newErrors.lname = "Last name is required";
    else if (!/^[A-Za-z\u0600-\u06FF\s]+$/.test(formData.lname))
      newErrors.lname = "Last name must be letters only";
    if (!formData.country) newErrors.country = "Country is required";
    if (!formData.phone) newErrors.phone = "Phone is required";
    else if (!/^[0-9]{7,}$/.test(formData.phone))
      newErrors.phone = "Phone must be at least 7 digits";
    if (formData.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email))
      newErrors.email = "Invalid email address";
    if (!formData.address) newErrors.address = "Address is required";
    return newErrors;
  };

  const location = useLocation();
  // ✅ Capture ?type=1 from URL
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const serviceType = queryParams.get("type");
    if (serviceType) {
      setFormData((prev) => ({ ...prev, type: serviceType }));
    }
  }, [location.search]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [value, setValue] = useState("");
  const options = useMemo(() => countryList().getData(), []);

  const changeHandler = (e) => {
    setValue(e.target.value);
    setFormData({ ...formData, country: e.target.value });
  };

  // 📤 Submit handler with success/error modals
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        const url = isEditMode
          ? `${API_URL}/booking/last`
          : `${API_URL}/booking`;

        const method = isEditMode ? "PUT" : "POST";

        const response = await fetch(url, {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          const errorData = await response.json();
          setErrorMessage(errorData.message || "Something went wrong!");
          setShowErrorModal(true);
          return;
        }

        setShowSuccessModal(true);
        setIsEditMode(false);
        setFormData({
          fname: "",
          lname: "",
          country: "",
          phone: "",
          email: "",
          address: "",
          type: "",
        });

        setValue("");

      } catch (error) {
        setErrorMessage(error.message || "Network error occurred!");
        setShowErrorModal(true);
      }
    }
  };

  return (
    <div id="BookingForm">
      <Nav />
      <div id="booking">
        <div className="container ">
          <div className="row align-items-center py-5">
            <div className="col-md-6">
              <form onSubmit={handleSubmit} className="row g-3" noValidate>
                <div className="col-md-6 col-6">
                  <label className="form-label">
                    {t("booking.fname")}{" "}
                    <span className="booking-required-text">
                      {t("booking.required")}
                    </span>
                  </label>
                  <input
                    className={`form-control bg-transparent border border-dark rounded-4${
                      errors.fname ? " is-invalid" : ""
                    }`}
                    type="text"
                    required
                    placeholder={t("booking.phfname")}
                    name="fname"
                    value={formData.fname}
                    onChange={handleChange}
                  />
                  {errors.fname && (
                    <div className="invalid-feedback d-block">
                      {errors.fname}
                    </div>
                  )}
                </div>

                <div className="col-md-6 col-6">
                  <label className="form-label">
                    {t("booking.lname")}{" "}
                    <span className="booking-required-text">
                      {t("booking.required")}
                    </span>
                  </label>
                  <input
                    className={`form-control bg-transparent border border-dark rounded-4${
                      errors.lname ? " is-invalid" : ""
                    }`}
                    type="text"
                    required
                    placeholder={t("booking.phlname")}
                    name="lname"
                    value={formData.lname}
                    onChange={handleChange}
                  />
                  {errors.lname && (
                    <div className="invalid-feedback d-block">
                      {errors.lname}
                    </div>
                  )}
                </div>

                <div className="col-md-6 col-6">
                  <label className="form-label">{t("booking.countrycode")}</label>
                  <select
                    className={`form-select bg-transparent border border-dark rounded-4${
                      errors.country ? " is-invalid" : ""
                    }`}
                    value={value}
                    name="country"
                    onChange={changeHandler}
                  >
                    <option value="">{t("booking.phcountrycode")}</option>
                    {options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.country && (
                    <div className="invalid-feedback d-block">
                      {errors.country}
                    </div>
                  )}
                </div>

                <div className="col-md-6 col-6">
                  <label className="form-label">
                    {t("booking.phone")}{" "}
                    <span className="booking-required-text">
                      {t("booking.required")}
                    </span>
                  </label>
                  <input
                    className={`form-control bg-transparent border border-dark rounded-4${
                      errors.phone ? " is-invalid" : ""
                    }`}
                    type="tel"
                    value={formData.phone}
                    placeholder={t("booking.phphone")}
                    required
                    onChange={handleChange}
                    name="phone"
                  />
                  {errors.phone && (
                    <div className="invalid-feedback d-block">
                      {errors.phone}
                    </div>
                  )}
                </div>

                <div className="col-12">
                  <label className="form-label">{t("booking.email")}</label>
                  <input
                    className={`form-control bg-transparent border border-dark rounded-4${
                      errors.email ? " is-invalid" : ""
                    }`}
                    type="email"
                    placeholder={t("booking.phemail")}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <div className="invalid-feedback d-block">
                      {errors.email}
                    </div>
                  )}
                </div>

                <div className="col-12">
                  <label className="form-label">
                    {t("booking.address")}{" "}
                    <span className="booking-required-text">
                      {t("booking.required")}
                    </span>
                  </label>
                  <input
                    className={`form-control bg-transparent border border-dark rounded-4${
                      errors.address ? " is-invalid" : ""
                    }`}
                    type="text"
                    required
                    placeholder={t("booking.phaddress")}
                    name="address"
                    value={formData.address}
                    onClick={() => setShowMap(true)}
                    readOnly
                  />
                  {errors.address && (
                    <div className="invalid-feedback d-block">
                      {errors.address}
                    </div>
                  )}
                </div>

                <div className="col-md-4 col-12">
                  <button
                    type="submit"
                    className="d-flex justify-content-center align-items-center py-2 px-4 gap-2 rounded-4 custom-btn"
                    id="subBtn"
                  >
                    {t("booking.button")}
                  </button>
                </div>
              </form>
            </div>

            {/* --- Image --- */}
            <div className="col-md-6 text-center mt-4 mt-md-0">
              <img
                src={bookingimg}
                alt="Booking Illustration"
                className="img-fluid"
              />
            </div>
          </div>

          {/* ✅ Success Modal */}
          {showSuccessModal && (
            <div className="modal fade show d-block" tabIndex="-1">
              <div className="modal-dialog modal-dialog-centered bg-transparent">
                <div className="modal-content text-center my-5 py-5 bg-white">
                  <div>
                    <img src={verify} alt="Success" />
                  </div>
                  <h2 className="my-3">{t("popup.title")}</h2>
                  <p className="mx-3">{t("popup.para")}</p>
                  <div className="d-flex justify-content-center gap-3">
                    <button
                      id="editBtn"
                      className="btn btn-outline-dark"
                      onClick={() => {
                        setShowSuccessModal(false);
                        setIsEditMode(true);
                      }}
                    >
                      {t("popup.editbtn")}
                    </button>
                    <button
                      className="btn btn-outline-dark d-flex flex-row justify-content-center align-items-center px-3 py-2 gap-2 rounded-4"
                      id="goHomeBtn"
                      onClick={() => {
                        setShowSuccessModal(false);
                        navigate("/");
                      }}
                    >
                      {t("popup.confirmbtn")}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ⚠️ Error Modal */}
          {showErrorModal && (
            <div className="modal fade show d-block" tabIndex="-1">
              <div className="modal-dialog modal-dialog-centered bg-transparent">
                <div className="modal-content text-center my-5 py-5 bg-white">
                  <div className="text-danger fs-1 mb-3">⚠️</div>
                  <h3 className="mb-3">{t("popup.errorTitle") || "Error"}</h3>
                  <p>{errorMessage}</p>
                  <div className="d-flex justify-content-center">
                    <button
                      className="btn btn-outline-dark d-flex flex-row justify-content-center align-items-center px-3 py-2 gap-2 rounded-4"
                      onClick={() => setShowErrorModal(false)}
                    >
                      {t("popup.closebtn") || "Close"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 🌍 Map Modal */}
          <LocationPicker
            show={showMap}
            onClose={() => setShowMap(false)}
            onSelect={async (position) => {
              const [lat, lng] = position;
              try {
                const response = await fetch(
                  `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
                );
                const data = await response.json();
                const formattedAddress =
                  data.display_name || `Lat: ${lat}, Lng: ${lng}`;
                setFormData((prev) => ({
                  ...prev,
                  address: formattedAddress,
                  lat,
                  lng,
                  GoogleMapsLink: `https://maps.google.com/?q=${lat},${lng}`,
                }));
              } catch (err) {
                setFormData((prev) => ({
                  ...prev,
                  address: `Lat: ${lat}, Lng: ${lng}`,
                  lat,
                  lng,
                  GoogleMapsLink: `https://maps.google.com/?q=${lat},${lng}`,
                }));
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default FormPage;
