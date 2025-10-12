import { Link } from "react-router-dom";
import FooterLogo from "./assets/FooterLogo.png";
import { useTranslation } from "react-i18next";
function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  const { t } = useTranslation();
  return (
    <div>
      <footer className=" py-5 px-5">
        <div className="container">
          <div className="row text-center text-md-start">
            <div className="col-md-3 mb-3">
              <img src={FooterLogo} className="color-white" id="footerLogo" />
            </div>

            <div className="col-md-3 mb-3">
              <h6 className="fw-bold fs-4 mb-3">{t("footer.about.about")}</h6>
              <ul className="list-unstyled">
                <li>
                  <Link
                    to="/about"
                    className="text-light text-decoration-none"
                    onClick={scrollToTop}
                  >
                    {t("footer.about.ourcompany")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-light text-decoration-none"
                    onClick={scrollToTop}
                  >
                    {t("footer.about.ourstory")}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className="text-light text-decoration-none"
                    onClick={scrollToTop}
                  >
                    {t("footer.about.blog")}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-md-3 mb-3">
              <h6 className="fw-bold fs-4 mb-3">
                {t("footer.information.information")}
              </h6>
              <ul className="list-unstyled">
                <li>{t("footer.information.cr")}</li>
                <li>{t("footer.information.po")}</li>
                <li>{t("footer.information.ry")}</li>
                <li>{t("footer.information.tele")}</li>
                <li>{t("footer.information.mobile")}</li>
              </ul>
            </div>

            <div className="col-md-3 mb-3">
              <h6 className="fw-bold fs-4 mb-3">
                {t("footer.location.location")}
              </h6>
              <p>{t("footer.location.address")}</p>
              <h6 className="fw-bold mt-5 fs-4 mb-3">{t("footer.contact")}</h6>
              <ul className="list-unstyled">
                <li id="footercsemail">customerservice@aatharr.com</li>
                <li>+966596475546</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
