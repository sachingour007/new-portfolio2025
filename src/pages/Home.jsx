import React from "react";
import { cn } from "../lib/utils";
import ParticlesBackground from "../component/ParticlesBackground";
import { useTheme } from "../context/ThemeContext";
import { Typewriter } from "react-simple-typewriter";

const Home = () => {
  const { isDark } = useTheme();
  return (
    <section className="">
      <ParticlesBackground />
      <div
        className={cn(
          "relative z-10 flex h-screen flex-col items-center justify-center",
        )}
      >
        <div className="flex h-[766px] w-1/2 flex-col items-center justify-center rounded-full bg-white dark:bg-black">
          <h1 className="text-charcoal font72 font-helveticaNeuBold text-center leading-[120%] capitalize dark:text-white">
            Creating value through design and code
          </h1>
          <div className="mt-6 mb-14 flex items-center">
            <p className="text-gray font32 font-helveticaNeuLight text-center leading-[140%] dark:text-white">
              Hi i'm&nbsp;&nbsp;
            </p>
            <p
              className={cn(
                "font32 font-helveticaNeuLight animate-pulse leading-[140%] font-bold tracking-wide text-transparent",
                "bg-gradient-to-r from-blue-800 to-indigo-900 bg-clip-text text-center dark:from-fuchsia-500 dark:to-cyan-500",

                // bg-gradient-to-r from-fuchsia-500 to-cyan-500
                // bg-gradient-to-r from-blue-800 to-indigo-900
              )}
            >
              <Typewriter
                words={[
                  "Frontend Developer",
                  "JavaScript Engineer",
                  "React JS Developer",
                  "Problem Solver",
                  "Full Stack Developer",
                ]}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </p>
          </div>
          <button className="ctaBase ctaBlue">Lets Connect</button>
        </div>
      </div>
    </section>
  );
};

export default Home;
