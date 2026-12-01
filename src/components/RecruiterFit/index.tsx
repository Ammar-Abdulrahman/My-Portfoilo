"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { HiOutlineBriefcase } from "react-icons/hi2";
import { IoClose } from "react-icons/io5";
import "./index.css";

const CV_URL = "/files/Ammar_Abdulrahman_Resume.pdf";

const REQUIREMENT_IDS = [
  "react",
  "next",
  "typescript",
  "responsive",
  "apis",
  "state",
  "analytics",
  "ai",
  "remote",
] as const;

type RequirementId = (typeof REQUIREMENT_IDS)[number];

const RecruiterFit = () => {
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selected, setSelected] = useState<RequirementId[]>([
    "react",
    "typescript",
    "responsive",
  ]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const score = useMemo(() => {
    if (selected.length === 0) return 0;
    return Math.round((selected.length / REQUIREMENT_IDS.length) * 100);
  }, [selected]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const toggleRequirement = (id: RequirementId) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const brief = t("recruiter.brief");

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const domains = t("recruiter.domains", { returnObjects: true }) as string[];

  return (
    <>
      <button
        type="button"
        className="recruiter-fit__trigger"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <HiOutlineBriefcase className="recruiter-fit__trigger-icon" />
        {t("recruiter.trigger")}
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <>
                <motion.div
                  className="recruiter-fit__backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setOpen(false)}
                />

                <motion.aside
                  className="recruiter-fit__panel"
                  role="dialog"
                  aria-modal="true"
                  aria-label={t("recruiter.title")}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  dir={i18n.dir()}
                >
                <div className="recruiter-fit__header">
                  <div>
                    <p className="recruiter-fit__eyebrow">
                      {t("recruiter.eyebrow")}
                    </p>
                    <h3 className="recruiter-fit__title">
                      {t("recruiter.title")}
                    </h3>
                  </div>
                  <button
                    type="button"
                    className="recruiter-fit__close"
                    onClick={() => setOpen(false)}
                    aria-label={t("recruiter.close")}
                  >
                    <IoClose />
                  </button>
                </div>

                <p className="recruiter-fit__summary">{t("recruiter.summary")}</p>

                <div className="recruiter-fit__meta">
                  <div className="recruiter-fit__meta-item">
                    <span className="recruiter-fit__meta-label">
                      {t("recruiter.availabilityLabel")}
                    </span>
                    <span className="recruiter-fit__meta-value">
                      {t("recruiter.availability")}
                    </span>
                  </div>
                  <div className="recruiter-fit__meta-item">
                    <span className="recruiter-fit__meta-label">
                      {t("recruiter.locationLabel")}
                    </span>
                    <span className="recruiter-fit__meta-value">
                      {t("recruiter.location")}
                    </span>
                  </div>
                  <div className="recruiter-fit__meta-item">
                    <span className="recruiter-fit__meta-label">
                      {t("recruiter.experienceLabel")}
                    </span>
                    <span className="recruiter-fit__meta-value">
                      {t("recruiter.experience")}
                    </span>
                  </div>
                  <div className="recruiter-fit__meta-item">
                    <span className="recruiter-fit__meta-label">
                      {t("recruiter.languagesLabel")}
                    </span>
                    <span className="recruiter-fit__meta-value">
                      {t("recruiter.languages")}
                    </span>
                  </div>
                </div>

                <div className="recruiter-fit__score-block">
                  <div className="recruiter-fit__score-head">
                    <span className="recruiter-fit__score-label">
                      {t("recruiter.fitLabel")}
                    </span>
                    <span className="recruiter-fit__score-value">{score}%</span>
                  </div>
                  <div
                    className="recruiter-fit__meter"
                    role="meter"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={score}
                  >
                    <div
                      className="recruiter-fit__meter-fill"
                      style={{ width: `${score}%` }}
                    />
                  </div>
                  <p className="recruiter-fit__hint">{t("recruiter.fitHint")}</p>
                  <div className="recruiter-fit__chips">
                    {REQUIREMENT_IDS.map((id) => (
                      <button
                        key={id}
                        type="button"
                        className={`recruiter-fit__chip${
                          selected.includes(id) ? " is-active" : ""
                        }`}
                        onClick={() => toggleRequirement(id)}
                        aria-pressed={selected.includes(id)}
                      >
                        {t(`recruiter.requirements.${id}`)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="recruiter-fit__domains">
                  <h4>{t("recruiter.domainsTitle")}</h4>
                  <div className="recruiter-fit__domain-list">
                    {domains.map((domain) => (
                      <span key={domain} className="recruiter-fit__domain">
                        {domain}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="recruiter-fit__actions">
                  <button type="button" className="btn" onClick={copyBrief}>
                    {t("recruiter.copyBrief")}
                  </button>
                  <a
                    className="btn btn-primary"
                    href={CV_URL}
                    download="Ammar_Abdulrahman_Resume.pdf"
                  >
                    {t("recruiter.downloadCv")}
                  </a>
                </div>

                {copied && (
                  <p className="recruiter-fit__copied" role="status">
                    {t("recruiter.copied")}
                  </p>
                )}
              </motion.aside>
            </>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
};

export default RecruiterFit;
