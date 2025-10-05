import { backendSkills, frontendSkills, otherSkills } from "../libs/utils";

const Skills = () => {
  return (
    <div
      className="relative min-h-screen py-10 pb-28"
      style={{
        backgroundImage:
          "radial-gradient(260% 120% at 50% 0%, #101a3e, #10192a )",
      }}
    >
      <div className="">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-poppins font-semibold lg:text-[40px] text-4xl text-center">
            Skills
          </h2>
          <p className="text-textPrimary text-center mt-4 leading-7 max-w-[550px] mx-auto">
            For the past five years, I have cultivated advanced proficiency in
            the following skills.
          </p>

          <div className=" flex items-center justify-center mt-10">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(350px,1fr))] gap-10 p-4">
              <div className="w-full h-full border border-customPurple rounded-xl shadow-purple-glow p-6">
                <h2 className="font-poppins font-semibold text-[26px] text-center">
                  Frontend
                </h2>
                <div className="mt-4 flex gap-3 justify-center items-center flex-wrap">
                  {frontendSkills.map((skill, i) => (
                    <div
                      key={i}
                      className="px-4 py-2.5 flex gap-2 items-center text-sm border border-textPrimary rounded-lg text-textPrimary"
                    >
                      <img
                        src={skill.img}
                        alt="icon"
                        className={`md:w-5 w-4 ${
                          skill?.whiteBg ? "bg-white p-0.5 rounded-full" : ""
                        } `}
                      />
                      <h2 className="">{skill.name}</h2>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full h-full border border-customPurple rounded-xl shadow-purple-glow p-6">
                <h2 className="font-poppins font-semibold text-[26px] text-center">
                  Backend
                </h2>
                <div className="mt-4 flex gap-3 justify-center items-center flex-wrap">
                  {backendSkills.map((skill, i) => (
                    <div
                      key={i}
                      className="px-4 py-2 flex gap-2 items-center text-sm border border-textPrimary rounded-lg text-textPrimary"
                    >
                      <img
                        src={skill.img}
                        alt="icon"
                        className={`md:w-5 w-4 ${
                          skill?.whiteBg ? "bg-white p-0.5 rounded-full" : ""
                        }`}
                      />
                      <h2 className="">{skill.name}</h2>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full h-full border border-customPurple rounded-xl shadow-purple-glow p-6 justify-self-center col-span-full lg:max-w-[500px]">
                <h2 className="font-poppins font-semibold text-[26px] text-center">
                  Others
                </h2>
                <div className="mt-4 flex gap-3 justify-center items-center flex-wrap">
                  {otherSkills.map((skill, i) => (
                    <div
                      key={i}
                      className="px-4 py-2 flex gap-2 items-center text-sm border border-textPrimary rounded-lg text-textPrimary"
                    >
                      <img
                        src={skill.img}
                        alt="icon"
                        className={`md:w-5 w-4 ${
                          skill?.whiteBg ? "bg-white p-0.5 rounded-full" : ""
                        }`}
                      />
                      <h2 className="">{skill.name}</h2>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="custom-shape-divider-bottom-1759657007">
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="shape-fill"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default Skills;
