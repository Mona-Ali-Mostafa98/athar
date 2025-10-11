import NavLogo from "./assets/NavLogo.svg";
import { NavLink } from "react-router-dom";
import globe from "./assets/icon-global.svg";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./components/languageSwitcher/LanguageSwitcher";

function NavBar() {
  const { t } = useTranslation();
  return (
    <nav
      className="navbar-wrapper navbar navbar-expand-lg pt-5 wide-navbar navbar-dark container"
      id="mainNav"
    >
      <div className="d-flex justify-content-between align-items-center w-100">
        <NavLink className="navbar-brand " to="/">
          <img src={NavLogo} />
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
          className="collapse navbar-collapse navbar-overlay justify-content-center"
          id="navbarNav"
        >
          <ul
            className="navbar-nav gap-5 align-items-center justify-content-center mx-auto w-100"
          >
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link" +
                  (isActive ? " text-white text-decoration-underline" : "")
                }
                to="/"
              >
                {t("navbar.home")}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link" +
                  (isActive ? " text-white text-decoration-underline" : "")
                }
                to="/about"
              >
                {t("navbar.about")}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link" +
                  (isActive ? " text-white text-decoration-underline" : "")
                }
                to="/services"
              >
                {t("navbar.services")}
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link" +
                  (isActive ? " text-white text-decoration-underline" : "")
                }
                to="/contact"
              >
                {t("navbar.contact")}
              </NavLink>
            </li>
          </ul>
          <div className="d-flex  gap-1 flex-shrink-0 d-flex flex-row " id="langswitcher">
            <LanguageSwitcher />
            <img src={globe} alt="globe" />
            <NavLink to="/booking" className="btn m-3" id="bookBtn">
              {t("navbar.button")}
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
