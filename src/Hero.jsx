import { useTranslation } from "react-i18next";
import Navbar from "./NavBar";
import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  const { t } = useTranslation();
  return (
    <div className="heroSection">
      <Navbar />
      <div className="container d-flex justify-content-center" id="hero">
        <div className="heroCard text-center text-white align-content-center">
          <h2 className="w-75 mx-auto">{t("hero.title")}</h2>
          <h2 className="mb-4 w-75 mx-auto">{t("hero.subtitle")}</h2>
          <Link to={"/services"} className="btn text-decoration-none">
            {t("hero.link")}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;
