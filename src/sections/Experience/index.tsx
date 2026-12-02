import "./index.css";
import flychamLogo from "@Assets/images/flycham.png";
import presentlyLogo from "@Assets/images/presently.jpg";
import LogicDevLogo from "@Assets/images/logic.jpg";
import TabTabGoLogo from "@Assets/images/tabtabgo.png";
import FreeLancerLogo from "@Assets/images/freelancer.png";
import {
  TbCircleNumber1Filled,
  TbCircleNumber2Filled,
  TbCircleNumber3Filled,
  TbCircleNumber4Filled,
  TbCircleNumber5Filled,
} from "react-icons/tb";
import { motion } from "framer-motion";
import SectionHeader from "@Components/SectionHeader";
import { useTranslation } from "react-i18next";
import { assetSrc, type ImageAsset } from "@Utils/asset";
import { scaleIn, staggerContainer, viewportOnce } from "@Utils/motion";
import type { IconType } from "react-icons";

type ExperienceItem = {
  icon: IconType;
  logo: ImageAsset;
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  stack?: string[];
};

const experiences: ExperienceItem[] = [
  {
    icon: TbCircleNumber1Filled,
    logo: flychamLogo,
    company: "Fly Cham",
    role: "Front-End Developer",
    period: "Oct 2025 – Present",
    location: "Damascus, Syria · On-site",
    points: [
      "Develop and maintain customer-facing flight-search, booking, and itinerary workflows using React and Next.js.",
      "Build reusable UI components and shared interface patterns across the flight-booking platform and Fly Cham Careers recruitment portal.",
      "Create responsive layouts and interactions for desktop, tablet, and mobile with a consistent booking experience.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Responsive UI", "REST APIs"],
  },
  {
    icon: TbCircleNumber2Filled,
    logo: presentlyLogo,
    company: "Presently Creative Agency",
    role: "React Developer (Freelance)",
    period: "Aug 2025 – Sep 2025",
    location: "Damascus, Syria · Remote",
    points: [
      "Delivered reusable React UI components to keep visual consistency and reduce repeated implementation across agency apps.",
      "Built responsive interfaces from client requirements and design specifications in a short-term, fast-paced engagement.",
      "Translated requested interface changes into maintainable frontend components and deliverables independently.",
    ],
    stack: ["React", "Responsive UI", "Component Libraries"],
  },
  {
    icon: TbCircleNumber3Filled,
    logo: LogicDevLogo,
    company: "Logic Development",
    role: "React Developer",
    period: "Jan 2025 – Jul 2025",
    location: "Damascus, Syria · On-site",
    points: [
      "Developed reusable React components and standardized UI patterns across application screens.",
      "Integrated RESTful APIs to retrieve and display dynamic application data within frontend workflows.",
      "Implemented Zustand for shared state management and component communication.",
    ],
    stack: [
      "React",
      "React Query",
      "Zustand",
      "Material UI",
      "Ant Design",
    ],
  },
  {
    icon: TbCircleNumber4Filled,
    logo: TabTabGoLogo,
    company: "TabTabGo",
    role: "React Developer",
    period: "Feb 2024 – Sep 2024",
    location: "Dubai, UAE · Remote",
    points: [
      "Developed responsive React interfaces with attention to usability, consistency, and maintainability.",
      "Integrated REST APIs to support dynamic content and frontend application workflows.",
      "Collaborated with a remote development team in sprint planning, stand-ups, and retrospectives.",
      "Reviewed code to improve implementation quality and consistency.",
    ],
    stack: [
      "React",
      "Redux Toolkit",
      "Material UI",
      "Azure",
      "CI/CD",
    ],
  },
  {
    icon: TbCircleNumber5Filled,
    logo: FreeLancerLogo,
    company: "Freelance",
    role: "Software Developer",
    period: "May 2023 – Aug 2023",
    location: "Damascus, Syria · Remote",
    points: [
      "Designed and implemented reusable UI components for consistent application experiences.",
      "Implemented Redux for efficient application state and data flow.",
    ],
    stack: ["React", "Redux", "JavaScript"],
  },
];

const Experience = () => {
  const { t } = useTranslation();

  return (
    <motion.section
      id="experience"
      className="experience__section"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      <SectionHeader
        eyebrow={t("experience.eyebrow")}
        title={t("experience.title")}
      />

      <div className="container experience__list">
        <div className="experience__spine" aria-hidden="true" />

        {experiences.map((item) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.company + item.period}
              className="experience__card"
              variants={scaleIn}
              whileHover={{ y: -2 }}
            >
              <div className="experience__timeline-dot">
                <Icon className="w-5 h-5" />
              </div>

              <div className="experience__header">
                <img
                  src={assetSrc(item.logo)}
                  alt={`${item.company} logo`}
                  className="experience__logo"
                />
                <div className="experience__title-container">
                  <h3 className="experience__institution">{item.company}</h3>
                  <p className="experience__specialization">{item.role}</p>
                </div>
              </div>

              <div className="experience__details">
                <div className="experience__timeline">
                  <svg
                    className="experience__icon"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{item.period}</span>
                </div>

                <div className="experience__location">
                  <svg
                    className="experience__icon"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{item.location}</span>
                </div>
              </div>

              <ul className="experience__points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {item.stack && (
                <div className="experience__course-list">
                  {item.stack.map((tech) => (
                    <span key={tech} className="experience__key-work">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </motion.section>
  );
};

export default Experience;
