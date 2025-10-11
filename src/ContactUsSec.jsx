import "./ContactUsSec.css";
import { useTranslation } from "react-i18next";
import inbox from "./assets/inbox.png";
import call from "./assets/call.png";
import ContactForm from "./ContactForm";

function ContactUsSec() {
  const { t } = useTranslation();
  const phoneNumber = "+9660596475546";
  const displayNumber = "+966 0 596475546";
  const email = "customerservice@aatharr.com";
  return (
    <section className="ContactUsSec ps-4 pb-5 ">
      <div className="container-fluid px-5">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6 ">
            <div className="infoSec  mx-5">
              <h2>{t("contactus.title")}</h2>
              <p id="contactPara">{t("contactus.para")}</p>
              <a href={`mailto:${email}`} className="text-decoration-none">
                <div className="email">
                  <img src={inbox} alt="inbox" className="mb-2" />
                  <h5>{t("contactus.emailus")}</h5>
                  <p>{email}</p>
                </div>
              </a>
              <a href={`tel:${phoneNumber}`} className="text-decoration-none">
                <div className="call  ">
                  <img src={call} alt="call" className="mb-2" />
                  <h5>{t("contactus.call")}</h5>
                  <p>{displayNumber}</p>
                </div>
              </a>
            </div>
          </div>
          <div className="col-lg-6 ">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactUsSec;
