import { cn } from "@/lib/utils";
import { Spotlight } from "./ui/spotlight-new";
import { TextGenerateEffect } from "./ui/text-generate-effect";
import HeroButton from "./HeroButton";

const Hero = () => {
  return (
    <div className="pb-20 pt-36">
      <Spotlight />
      <div className="flex h-screen w-full items-center justify-center bg-white dark:bg-black/80 absolute top-0 left-0">
        <div
          className={cn(
            "absolute inset-0",
            "bg-size-[20px_20px]",
            "opacity-75",
            "bg-[radial-gradient(#d4d4d4_1px,transparent_1px)]",
            "dark:bg-[radial-gradient(#404040_1px,transparent_1px)]",
          )}
        />
        {/* Radial gradient for the container to give a faded look */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white mask-[radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div>
      </div>
      <div className="flex justify-center relative my-20 z-10">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
          <h2 className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-80">
            dynamic magic with next
          </h2>
          <TextGenerateEffect
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
            words="placeholder for the header is it working or not??..."
          />
          <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl">
            Hi, I&apos;m Abhishek, a React.js developer based in IN
          </p>
          <a href="#about">
            <HeroButton />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
