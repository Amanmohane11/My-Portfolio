import AllSkills from "./AllSkills";
import AllSkillsSM from "./AllSkillsSM";
import SkillsText from "./SkillsText.jsx";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";
// import img from '../../assets/codolio.png'

const SkillsMain = () => {
  return (
    // <div id="skills">
    //   <div className="max-w-[1200px] px-4 mx-auto min-h-[600px] relative overflow-hidden">
    //     <motion.div
    //       variants={fadeIn("down", 0.2)}
    //       initial="hidden"
    //       whileInView="show"
    //       viewport={{ once: false, amount: 0.7 }}
    //     >
    //       <SkillsText />
          
    //     </motion.div>
    //     <div className="bottom-[50px] absolute left-[50%] -translate-x-[50%] sm:hidden lg:block lg:gap-48">
    //       <AllSkills />
    //     </div>
    //     <div className="sm:block lg:hidden">
    //       <AllSkillsSM />
    //     </div>
    //   </div>
    // </div>
    <div id="skills">
    <div className="max-w-[1200px] px-4 mx-auto min-h-[600px] flex flex-col items-center gap-10 lg:mb-28">
  <motion.div
    variants={fadeIn("down", 0.2)}
    initial="hidden"
    whileInView="show"
    viewport={{ once: false, amount: 0.7 }}
  >
    <SkillsText />
  </motion.div>

  {/* Show appropriate component based on screen size */}
  <div className="w-full">
    <div className="hidden lg:block">
      <AllSkills />
    </div>
    <div className="block lg:hidden">
      <AllSkillsSM />
    </div>
  </div>
</div>
</div>
  );
};

export default SkillsMain;
