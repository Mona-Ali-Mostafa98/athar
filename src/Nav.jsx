import Logo from "./assets/logo.svg";
import Logowh from "./assets/logo-wh.svg";
import { NavLink } from "react-router-dom";
// import globe from "./assets/icon-global.svg";
import LanguageSwitcher from "./components/languageSwitcher/LanguageSwitcher";
import { useTranslation } from "react-i18next";
import "./Nav.css";
import { useLocation } from "react-router-dom";
import { useEffect, useRef,useState } from "react";

function Nav() {
  const { t } = useTranslation();
  const location = useLocation();
  const navRef = useRef(null);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 992);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 992);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const currentLogo = isMobileView ? Logowh : Logo;

  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        const navbar = document.getElementById("navbarNav");
        if (navbar && navbar.classList.contains("show")) {
          document.querySelector(".navbar-toggler").click();
        }
      }
    }

    function handleScroll() {
      const navbar = document.getElementById("navbarNav");
      if (navbar && navbar.classList.contains("show")) {
        document.querySelector(".navbar-toggler").click();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <nav
      ref={navRef}
      className="navbar-wrapper navbar navbar-expand-lg wide-navbar navbar-dark container" id="subNav"
    >
      <div className="d-flex justify-content-evenly align-items-center w-100 container gap-5">
        <NavLink className="navbar-brand flex-shrink-0" to="/">
          <img src={currentLogo} />
        </NavLink>
        <button
          className="navbar-toggler d-lg-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse navbar-overlay justify-content-center navOverlay"
          id="navbarNav"
        >
          <ul className="navbar-nav gap-5 align-items-center justify-content-center mx-auto w-100 ">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link text-black" +
                  (isActive ? " text-black text-decoration-underline" : "")
                }
                to="/"
              >
                {t("navbar.home")}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link text-black" +
                  (isActive ? " text-black text-decoration-underline" : "")
                }
                to="/about"
              >
                {t("navbar.about")}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link text-black" +
                  (isActive ? " text-black text-decoration-underline" : "")
                }
                to="/services"
              >
                {t("navbar.services")}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link text-black" +
                  (isActive ? " text-black text-decoration-underline" : "")
                }
                to="/contact"
              >
                {t("navbar.contact")}
              </NavLink>
            </li>
          </ul>
          <div className="d-flex flex-row align-items-center gap-1 flex-shrink-0">
            <LanguageSwitcher />
            {/* <img src={globe} alt="globe" /> */}
            {location.pathname !== "/booking" && (
              <NavLink to="/booking" className="btn " id="bookBtn">
                {t("navbar.button")}
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
