import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const SingleExperience = ({ experience }) => {
  return (
    <div className="w-full max-w-4xl border border-darkGrey shadow-md rounded-xl px-6 py-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between transition duration-300 hover:shadow-lg bg-[#3d3333]">
    {/* Left side: Job title and company */}
    <div className="flex-1 items-center lg:mt-14 md:mt-16 ml-3 font-bold ">
      <h3 className="text-4xl font-semibold text-cyan ">{experience.job}</h3>
      <p className="text-2xl text-orange">{experience.company}</p>
      <p className="text-xl text-lightGrey">{experience.date}</p>
    </div>

    {/* Right side: Responsibilities */}
    <ul className="flex-1 mt-3 md:mt-0 list-disc list-outside pl-5 text-sm space-y-1">
  {experience.responsibilities.map((item, index) => (
    <li key={index} className={index % 2 === 0 ? "text-white" : "text-gray-400"}>
      {item}
    </li>
  ))}
</ul>
  </div>
  );
};




export default SingleExperience;
