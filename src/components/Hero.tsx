import { ReactTyped } from "react-typed";
import ProfileImg from "../assets/JerryImg1.png"

const Hero = () => {
  return (
    <section className="flex gap-6 min-h-screen w-full items-center justify-center relative pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-10 mt-16 lg:mt-0">
          <div className="lg:w-7/12">
            <div className="font-poppins flex flex-col items-center lg:items-start">
              <h1 className=" md:text-[40px] md:leading-[44px] sm:text-4xl text-3xl lg:text-left text-center font-bold">
                Hi, I'm <br />
                Dominic Jerryemmanuel
              </h1>
              <p className=" text-center lg:text-left font-semibold md:text-2xl text-[22px] mt-4 font-poppins">
                Your next{" "}
                <span className="">
                  <ReactTyped
                    strings={[
                      "Software Developer",
                      "Backend Engineer",
                      "JavaScript Specialist",
                      "Frontend Engineer",
                    ]}
                    typeSpeed={100}
                    backSpeed={50}
                    loop
                    className="text-customPurple"
                  />
                </span>
              </p>
              <p className="text-textPrimary text-center lg:text-left leading-7 mt-4">
                I’m a motivated individual with a strong passion for continuous
                learning and excellence. I take pride in producing high-quality
                work and approach every challenge with a positive attitude and a
                growth mindset. I’m eager to contribute meaningfully and make a
                lasting impact wherever I go.
              </p>
              <a
                href="#"
                className="py-3 px-10 bg-gradient-to-tr from-pink/80 via-customPurple/90 to-customPurple font-medium rounded-lg mt-8"
              >
                Check Resume
              </a>
            </div>
          </div>
          <div className="5/12">
            <div className="lg:w-[390px] lg:h-[420px] md:w-[330px] md:h-[350px] w-[300px] h-[320px] border-2 border-customPurple rounded-[50%]">
              <img
                src={ProfileImg}
                alt=""
                className="w-full h-full object-cover rounded-[50%]"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="custom-shape-divider-bottom-1759576559">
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
    </section>
  );
};

export default Hero;
