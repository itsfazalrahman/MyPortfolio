import {
  FaLightbulb,
  FaPaintBrush,
  FaCode,
  FaReact,
  FaServer,
  FaMobileAlt,
  FaTools,
  FaNodeJs,
  FaStripe,
  FaVuejs,
  FaFire,
  FaDatabase,
  FaCloud,
  FaRobot,
  FaPuzzlePiece,
} from "react-icons/fa";

import profileImg from "./profile.jpeg";
import projectImg1 from "../assets/project1.avif";
import projectImg2 from "../assets/project2.avif";
import projectImg3 from "../assets/project3.avif";
import projectImg4 from "../assets/project4.avif";
import projectImg5 from "../assets/project5.avif";
import projectImg6 from "../assets/project6.avif";
import CoverPhoto from "./CoverPhoto.jpeg";

export const assets = {
  profileImg,
  CoverPhoto,
};

export const aboutInfo = [
  {
    icon: FaLightbulb,
    title: "Innovative",
    description:
      "I love creating unique solutions to complex problems with cutting-edge technologies.",
    color: "text-purple",
  },
  {
    icon: FaPuzzlePiece,
    title: "Solution Oriented",
    description:
      "I focus on understanding the real problem and delivering practical solutions that work.",
    color: "text-green-400",
  },
  {
    icon: FaPaintBrush,
    title: "Design Oriented",
    description:
      "Beautiful design and user experience are at the heart of everything I create.",
    color: "text-pink",
  },
  {
    icon: FaCode,
    title: "Clean Code",
    description:
      "I write maintainable, efficient code following best practices and modern patterns.",
    color: "text-blue",
  },
];

export const skills = [
  {
    title: "Frontend Development",
    icon: FaReact,
    description:
      "Building responsive and interactive user interfaces with modern frameworks.",
    tags: ["React", "Vue.js", "Angular", "TypeScript"],
  },
  {
    title: "Backend Development",
    icon: FaServer,
    description: "Creating robust server-side applications and RESTful APIs.",
    tags: ["Node.js", "Express", "Django", "Laravel"],
  },
  {
    title: "Database Management",
    icon: FaDatabase,
    description:
      "Designing and optimizing databases for performance and scalability.",
    tags: ["MongoDB", "PostgreSQL", "MySQL", "Firebase"],
  },
  {
    title: "Mobile Development",
    icon: FaMobileAlt,
    description:
      "Building cross-platform mobile applications with modern tools.",
    tags: ["React Native", "Flutter", "Ionic", "Swift"],
  },
  {
    title: "Cloud & DevOps",
    icon: FaCloud,
    description: "Deploying and managing applications in cloud environments.",
    tags: ["AWS", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    title: "Tools & Technologies",
    icon: FaTools,
    description:
      "Essential tools and technologies I use in my development workflow.",
    tags: ["Git & GitHub", "Webpack", "Figma", "Jest"],
  },
];

export const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with shopping cart, user authentication, and payment processing.",
    image: projectImg1,
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    icons: [FaReact, FaNodeJs, FaDatabase, FaStripe],
    demo: "#",
    code: "#",
  },
  {
    title: "Task Management App",
    description:
      "A productivity application with drag-and-drop functionality and real-time updates.",
    image: projectImg2,
    tech: ["Vue.js", "Firebase", "Tailwind CSS", "WebSockets"],
    icons: [FaVuejs, FaFire, FaCloud, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "Fitness Tracker",
    description:
      "A mobile app for tracking workouts, nutrition, and health metrics.",
    image: projectImg3,
    tech: ["React Native", "GraphQL", "MySQL", "Chart.js"],
    icons: [FaReact, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio to showcase projects, skills, and blogs with dark/light mode support.",
    image: projectImg4,
    tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Markdown"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
  {
    title: "Chat App",
    description:
      "A real-time chat application with group messaging, emojis, and file sharing.",
    image: projectImg5,
    tech: ["Socket.IO", "React", "Node.js", "MongoDB"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "AI Image Generator",
    description:
      "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
    image: projectImg6,
    tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
];

export const workData = [
  {
    role: "Full-Stack Developer",
    company: "Self-Employed, Remote",
    duration: "Dec 2022 - Present",
    description:
      "Design, build and deliver data-driven web applications from requirements to delivery, using React.js and Next.js with relational databases, authentication and data management.",
    color: "purple",
  },
  {
    role: "Persian Audio Transcription Specialist & QA Reviewer",
    company: "Jigglypuff, Talent Store by Appen",
    duration: "Apr 2026 - Present",
    description:
      "An AI speech data project, label speakers, tag non-speech sounds and perform final quality checks Produce verbatim Persian (Dari/Farsi) transcriptions at 98%+ accuracy.",
    color: "pink",
  },
  {
    role: "Outreach Volunteer",
    company: "Inspire Pakistan, Lahore",
    duration: "Jan 2026 - Present",
    description:
      "Support outreach for Afghan refugee communities and coordinate access to support services, communicating in Dari, Pashto and English.",
    color: "blue",
  },
  {
    role: "Content Moderator",
    company: "Mindbridge, Remote",
    duration: "Jan 2024 - Sep 2024",
    description:
      "Reviewed high-volume digital content against platform standards under tight deadlines, with strict confidentiality and sound judgment.",
    color: "purple",
  },
  {
    role: "Interpreter & Case Coordinator",
    company: "Salaasa Rehabilitation Hospital, Kabul",
    duration: "Sep 2017 - Oct 2020",
    description:
      "Provided real-time interpretation between Dari/Pashto-speaking patients and international medical staff, and managed confidential case documentation and filing.",
    color: "pink",
  },
  {
    role: "Education Program Assistant",
    company: "UNICEF-Supported Education Programme, Jalalabad",
    duration: "Jul 2016 - Jul 2017",
    description:
      "Designed and coordinated a three-month academic preparation programme for Grades 1-7 serving conflict-displaced children, and compiled reports for donor requirements.",
    color: "blue",
  },
];
