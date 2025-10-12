import "./AboutUsSec.css";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
function AboutUsSec() {
  const { t } = useTranslation();

  return (
    <section className="aboutSection py-5 ">
      <div className="max-width-container">
        <div className="row align-items-center" id="aboutContainer">
          <div className="col-lg-6 mb-4 mb-lg-0  " id="cardContainer">
            <h2 className="fw-bold mb-1">{t("about.title")}</h2>
            <p className="mb-0">{t("about.para")}</p>
            <Link
              to={"/about"}
              className="btn btn-dark rounded-pill px-4 py-2 mt-3"
            >
              {t("about.link")}
            </Link>
          </div>
          <div className="col-lg-6">
            <div
              className="d-flex gap-2  about-img-group align-items-center"
              id="imgContainer"
            >
              <div id="firstImg"></div>
              <div id="secondImg"></div>
              <div id="thirdImg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUsSec;
