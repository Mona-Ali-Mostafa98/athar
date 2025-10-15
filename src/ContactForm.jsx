import countryList from "react-select-country-list";
import "./ContactForm.css";
import { useTranslation } from "react-i18next";
import API_URL from "./config";
import verify from "./assets/verify.svg";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useNavigate } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";

// ✅ Fix leaflet default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// ======================
// 📍 Location Picker Modal
// ======================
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
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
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

// ======================
// ✉️ Contact Form Component
// ======================
function ContactForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    country: "",
    phone: "",
    email: "",
    address: "",
    lat: "",
    lng: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const options = useMemo(() => countryList().getData(), []);

  const validate = () => {
    const newErrors = {};
    if (!formData.fname) newErrors.fname = "First name is required";
    if (!formData.lname) newErrors.lname = "Last name is required";
    if (!formData.country) newErrors.country = "Country is required";
    if (!formData.phone) newErrors.phone = "Phone is required";
    if (!/^[0-9]{7,}$/.test(formData.phone))
      newErrors.phone = "Invalid phone number";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email))
      newErrors.email = "Invalid email format";
    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.message) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to submit contact form");

      setShowModal(true);
      setFormData({
        fname: "",
        lname: "",
        country: "",
        phone: "",
        email: "",
        address: "",
        lat: "",
        lng: "",
        message: "",
      });
      setErrors({});
    } catch (err) {
      console.error("Error:", err);
      alert("Error submitting the form. Please try again.");
    }
  };

  const handleSubmitok = () => {
    setShowModal(false);
    // navigate("/");
  };

  return (
    <div className="formSec">
      <form onSubmit={handleSubmit} className="row g-3" noValidate>
        <div className="col-sm-12 col-md-6">
          <label className="form-label">{t("contactus.fname")}</label>
          <input
            type="text"
            className={`form-control${errors.fname ? " is-invalid" : ""}`}
            id="fname"
            name="fname"
            value={formData.fname}
            onChange={handleChange}
            placeholder={t("contactus.phfname")}
            required
          />
          {errors.fname && (
            <div className="invalid-feedback d-block">{errors.fname}</div>
          )}
        </div>

        <div className="col-sm-12 col-md-6">
          <label className="form-label">{t("contactus.lname")}</label>
          <input
            type="text"
            className={`form-control${errors.lname ? " is-invalid" : ""}`}
            id="lname"
            name="lname"
            value={formData.lname}
            onChange={handleChange}
            placeholder={t("contactus.phlname")}
            required
          />
          {errors.lname && (
            <div className="invalid-feedback d-block">{errors.lname}</div>
          )}
        </div>

        <div className="col-sm-12 col-md-6">
          <label className="form-label">{t("contactus.countrycode")}</label>
          <select
            className={`form-select ${errors.country ? "is-invalid" : ""}`}
            name="country"
            id="countrycode"
            value={formData.country}
            onChange={handleChange}
          >
            <option value="">{t("booking.phcountrycode")}</option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.label}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.country && (
            <div className="invalid-feedback d-block">{errors.country}</div>
          )}
        </div>

        <div className="col-sm-12 col-md-6">
          <label className="form-label">{t("contactus.phone")}</label>
          <input
            type="tel"
            className={`form-control${errors.phone ? " is-invalid" : ""}`}
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder={t("contactus.phphone")}
            required
          />
          {errors.phone && (
            <div className="invalid-feedback d-block">{errors.phone}</div>
          )}
        </div>

        <div className="col-12">
          <label className="form-label">{t("contactus.email")}</label>
          <input
            type="email"
            className={`form-control${errors.email ? " is-invalid" : ""}`}
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={t("contactus.phemail")}
            required
          />
          {errors.email && (
            <div className="invalid-feedback d-block">{errors.email}</div>
          )}
        </div>

        <div className="col-12">
          <label className="form-label">{t("contactus.address")}</label>
          <input
            type="text"
            className={`form-control ${errors.address ? "is-invalid" : ""}`}
            id="address"
            name="address"
            value={formData.address}
            onClick={() => setShowMap(true)}
            readOnly
            placeholder={t("contactus.phaddress")}
            required
          />
          {errors.address && (
            <div className="invalid-feedback d-block">{errors.address}</div>
          )}
        </div>

        <div className="col-12">
          <label htmlFor="message" className="form-label">
            {t("contactus.message")} <span className="text-danger">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows="8"
            className={`form-control${errors.message ? " is-invalid" : ""}`}
            value={formData.message}
            onChange={handleChange}
            // placeholder="Write your message..."
            placeholder={t("contactus.inputmessage")}
            required
          />
          {errors.message && (
            <div className="invalid-feedback d-block">{errors.message}</div>
          )}
        </div>

        <div className="col-md-4">
          <button
            type="submit"
            className="btn btn-dark rounded-4 px-4 py-2"
            id="subBtn"
          >
            {t("contactus.link")}
          </button>
        </div>
      </form>

      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered bg-transparent">
            <div className="modal-content text-center my-5 py-5 bg-white">
              <div>
                <img src={verify} alt="Verified" />
              </div>
              <h2 className="my-3">{t("popup.title")}</h2>
              <p className="mx-3">{t("popup.para")}</p>
              <div className="d-flex justify-content-center gap-3">
                <button
                  className="btn btn-outline-dark"
                  onClick={handleSubmitok}
                >
                  {t("popup.confirmbtn")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
            }));
          } catch {
            setFormData((prev) => ({
              ...prev,
              address: `Lat: ${lat}, Lng: ${lng}`,
              lat,
              lng,
            }));
          }
        }}
      />
    </div>
  );
}

export default ContactForm;
