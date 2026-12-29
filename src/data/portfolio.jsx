import { FiBookOpen, FiCode, FiDatabase, FiServer, FiTarget, FiTool, FiUser } from "react-icons/fi";
import { FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaJs, FaNodeJs, FaReact } from "react-icons/fa";
import { SiBootstrap, SiExpress, SiMongodb, SiPostman, SiTailwindcss } from "react-icons/si";

// Saara editable data yahan hai
export const social = {
  email: "dipanshugurjar049@gmail.com",
  github: "https://github.com/DipanshuGurjar123",
  linkedin: "https://www.linkedin.com/in/dipanshu-gurjar-048127304",
  resume: "/Dipanshu_Gurjar_ATS_Resume.docx",
};

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export const details = [
  {
    icon: <FiBookOpen />,
    title: "Education",
    description: "B.Tech in Computer Science",
  },
  {
    icon: <FiCode />,
    title: "Focus",
    description: "MERN Stack Development",
  },
  {
    icon: <FiTarget />,
    title: "Goal",
    description: "Become a Skilled Developer",
  },
  {
    icon: <FiUser />,
    title: "Currently",
    description: "3rd Year Student",
  },
];

export const skillCategories = [
  {
    title: "Frontend Development",
    icon: <FiCode />,
    skills: [
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "React.js", icon: <FaReact /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Bootstrap", icon: <SiBootstrap /> },
    ],
  },
  {
    title: "Backend Development",
    icon: <FiServer />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <SiExpress /> },
    ],
  },
  {
    title: "Database",
    icon: <FiDatabase />,
    skills: [
      { name: "MongoDB", icon: <SiMongodb /> },
    ],
  },
  {
    title: "Tools & Technologies",
    icon: <FiTool />,
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Postman", icon: <SiPostman /> },
    ],
  },
];

export const projects = [
  {
    title: "MERN Social App",
    category: "Full Stack Development",
    description:
      "A social media application where users can create accounts, share posts, like posts and interact through comments.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/DipanshuGurjar123/Mini-social-post-application",
    demo: "https://mini-social-post-application-six.vercel.app",
    number: "01",
  },
  {
    title: "E-commerce Website",
    category: "Frontend Development",
    description:
      "A responsive e-commerce website with product browsing and a modern shopping interface.",
    technologies: ["React", "Tailwind CSS", "Axios"],
    github: "https://github.com/DipanshuGurjar123/E-commerce-first",
    demo: "https://e-commerce-first-frontend.vercel.app/",
    number: "02",
  },
  {
    title: "Food Delivery App",
    category: "Web Development",
    description:
      "A food delivery web application designed to provide users with a convenient food ordering experience.",
    technologies: ["React", "JavaScript", "CSS"],
    github: "https://github.com/DipanshuGurjar123/copy-project-fixed",
    demo: "#",
    number: "03",
  },
  {
    title: "Life Journal",
    category: "JavaScript Project",
    description:
      "A personal journal application that allows users to write and save their memories using browser local storage.",
    technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
    github: "https://github.com/DipanshuGurjar123/life-journal",
    demo: "https://life-journal-1.vercel.app",
    number: "04",
  },
  {
    title: "Student Management System",
    category: "JavaScript Project",
    description:
      "A web-based application designed to manage student-related information through a simple interface.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/DipanshuGurjar123/Student-management-system",
    demo: "#",
    number: "05",
  },
  {
    title: "Consultancy Website",
    category: "Frontend Development",
    description:
      "A responsive consultancy services website built with a clean layout and user-friendly interface.",
    technologies: ["React", "Tailwind CSS"],
    // github: "none",
    // demo: "#",
    number: "06",
  },
];

