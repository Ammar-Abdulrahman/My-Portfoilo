import MyCv from "@Assets/files/Ammar Abdulrahman Resume.pdf";
import { useTranslation } from "react-i18next";

const Cta = () => {
  const { t } = useTranslation();

  return (
    <div className="cta">
      <a className="btn" href={MyCv} download="Ammar_Abdulrahman_Resume.pdf">
        {t("banner.downloadCv")}
      </a>
      <a className="btn btn-primary" href="#contact">
        {t("banner.letsTalk")}
      </a>
    </div>
  );
};

export default Cta;
