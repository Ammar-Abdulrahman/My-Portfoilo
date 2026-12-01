"use client";

import { useTranslation } from "react-i18next";

const CV_URL = "/files/Ammar_Abdulrahman_Resume.pdf";

const Cta = () => {
  const { t } = useTranslation();

  return (
    <div className="cta">
      <a className="btn" href={CV_URL} download="Ammar_Abdulrahman_Resume.pdf">
        {t("banner.downloadCv")}
      </a>
      <a className="btn btn-primary" href="#contact">
        {t("banner.letsTalk")}
      </a>
    </div>
  );
};

export default Cta;
