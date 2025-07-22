import SingleExperience from "./SingleExperience";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const experiences = [
  {
    job: "Web Developer Intern",
    company: "JSMINDIA Infosys Pvt. Ltd.",
    date: "June 2024 – Dec 2024",
    responsibilities: [
      "Worked on MERN stack to build scalable web applications.",
      "Designed and implemented responsive UIs with React and Tailwind CSS.",
      "Integrated RESTful APIs and handled backend development using Node.js and Express.",
      "Used MongoDB for database management and performed CRUD operations.",
      "Collaborated in an agile team environment and contributed to real-world project deployments.",
    ],
  },
];

const AllExperiences = () => {
  return (
    <div className="w-full px-4 py-10 max-w-5xl mx-auto">
      <motion.div
        variants={fadeIn("up", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.7 }}
        className="flex flex-col items-center gap-10"
      >
        {experiences.map((experience, index) => (
          <SingleExperience key={index} experience={experience} />
        ))}
      </motion.div>
    </div>
  );
};

export default AllExperiences;
