import { Link } from "react-scroll";

const AboutMeText = () => {
  return (
    <div className="flex flex-col md:items-start sm:items-center md:text-left sm:text-center">
      <h2 className="text-6xl text-cyan mb-10">About Me</h2>
      <p>
      I am Aman Mohane, a self-taught MERN stack developer who learned web development by building 
      real-world full-stack projects from the ground up. I specialize in both front-end and back-
      end development using React, Node.js, Express, and MongoDB to create responsive, secure, and 
      scalable web applications. I am eager to contribute my skills and knowledge to the industry,
      collaborate with dynamic teams, and deliver impactful solutions that drive business success.  
      </p>
      <button className="border border-orange rounded-full py-2 px-4 text-lg flex gap-2 items-center mt-10 hover:bg-orange transition-all duration-500 cursor-pointer md:self-start sm:self-center">
        <Link
          spy={true}
          smooth={true}
          duration={500}
          offset={-120}
          to="projects"
          className="cursor-pointer text-white hover:text-cyan transition-all duration-500"
        >
          My Projects
        </Link>
      </button>
    </div>
  );
};

export default AboutMeText;
