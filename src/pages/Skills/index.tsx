import { TbPointFilled } from "react-icons/tb";
import { MdOutlineDeveloperMode, MdAnalytics, MdManageAccounts } from "react-icons/md";
import { SiCssdesignawards, SiHyperskill } from "react-icons/si";
import { RiReactjsLine } from "react-icons/ri";
import { IoGitBranch } from "react-icons/io5";
import { BsRobot } from "react-icons/bs";
import { FaWpforms } from "react-icons/fa";
import "./index.css";
import { motion } from "framer-motion";
import SectionHeader from "@Components/SectionHeader";
import { useTranslation } from "react-i18next";
import { scaleIn, staggerContainer, viewportOnce } from "@Utils/motion";
import type { IconType } from "react-icons";

type SkillGroup = {
  icon: IconType;
  title: string;
  items: string[];
};

const skillGroups: SkillGroup[] = [
  {
    icon: MdOutlineDeveloperMode,
    title: "Front-End Development",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5 / CSS3",
      "Vue.js",
    ],
  },
  {
    icon: SiCssdesignawards,
    title: "UI Libraries & Styling",
    items: [
      "Tailwind CSS",
      "Material UI",
      "Ant Design",
      "shadcn/ui",
      "Bootstrap",
      "Framer Motion",
    ],
  },
  {
    icon: RiReactjsLine,
    title: "State & Data",
    items: [
      "Zustand",
      "Redux",
      "React Query",
      "React Router DOM",
      "REST API integration",
    ],
  },
  {
    icon: FaWpforms,
    title: "Forms & Validation",
    items: ["React Hook Form", "Formik", "Zod", "Yup"],
  },
  {
    icon: MdAnalytics,
    title: "Analytics & Tracking",
    items: [
      "Google Analytics 4",
      "Google Tag Manager",
      "Microsoft Clarity",
      "Event & conversion tracking",
    ],
  },
  {
    icon: BsRobot,
    title: "AI Tools & Tech",
    items: [
      "AI-assisted development",
      "AI coding tools",
      "Prompt engineering",
      "AI-powered product workflows",
    ],
  },
  {
    icon: IoGitBranch,
    title: "Engineering & Tooling",
    items: ["Git", "GitHub", "GitLab", "Azure", "Jira", "YouTrack", "Slack"],
  },
  {
    icon: MdManageAccounts,
    title: "Engineering Practices",
    items: [
      "Reusable component architecture",
      "Responsive design",
      "Design systems",
      "Admin dashboards",
      "Code reviews",
      "Agile / Scrum",
    ],
  },
  {
    icon: SiHyperskill,
    title: "Additional & Soft Skills",
    items: [
      "C++ / Java / PHP / Laravel",
      "Clean architecture",
      "Problem solving",
      "Remote collaboration",
    ],
  },
];

const Skills = () => {
  const { t } = useTranslation();

  return (
    <motion.section
      id="skills"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
    >
      <SectionHeader eyebrow={t("skills.eyebrow")} title={t("skills.title")} />

      <div className="container">
        <div className="skills__container">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                className="skills__backend"
                variants={scaleIn}
                whileHover={{ y: -3 }}
              >
                <div className="skills__icon-container">
                  <Icon className="skills__icon" />
                </div>
                <h3>{group.title}</h3>
                <div className="skills__content">
                  {group.items.map((item) => (
                    <article key={item} className="skills__details">
                      <TbPointFilled className="skills__details-icon" />
                      <div>
                        <h4>{item}</h4>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default Skills;
