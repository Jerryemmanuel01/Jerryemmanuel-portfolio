import { motion } from "framer-motion";
import { Check, Clock, Truck } from "lucide-react";
import { experienceLists } from "../libs/utils";
const Experence = () => {
  return (
    <div
      className="relative min-h-screen py-10"
      style={{
        backgroundImage:
          "radial-gradient(260% 120% at 50% 0%, #101a3e, #10192a )",
      }}
    >
      <div className="">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-poppins font-semibold lg:text-[40px] text-4xl text-center">
            Experience
          </h2>
          <p className="text-textPrimary text-center mt-4 leading-7 max-w-[550px] mx-auto">
            My experience as a software developer spans multiple companies and
            projects, where I’ve contributed to building impactful software
            solutions.
          </p>

          <div className="h-full mt-6 md:mt-8 flex flex-col justify-center items-center">
            {experienceLists.map((experience, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i / 5 }}
                viewport={{ once: true }}
                className="flex gap-3 items-center min-h-[80px] max-w-3xl"
              >
                <div className="flex flex-col items-center self-stretch">
                  <div className="w-3 h-3 shadow border-2 border-pink rounded-full flex items-center justify-center" />
                  <span className="w-0.5 bg-customPurple flex-1" />
                </div>
                <div className="py-4 shadow-purple-glow0 border border-purple-500 rounded-xl p-4 text-textPrimary mb-5 text-xs lg:text-sm hover:scale-[1.01] duration-300">
                  <h2 className=" leading-relaxed font-poppins font-semibold text-sm lg:text-base">
                    {experience.name}
                  </h2>
                  <h3 className=" font-medium text-[#888e9a]">
                    {experience.company}
                  </h3>
                  <h4 className="text-[10px] lg:text-xs font-lato">
                    {experience.duration}
                  </h4>
                  <p className=" leading-relaxed  mt-1">{experience.desc}</p>
                  <div className="flex gap-4 mt-2.5">
                    <h2 className="font-semibold ">Skills:</h2>
                    <ul className="flex flex-wrap gap-3">
                      {experience.skills?.map((skill, i) => (
                        <li key={i} className="list-disc ml-2">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experence;
