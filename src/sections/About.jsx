import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import AnimatedTitle from "../components/AnimatedTitle";

const About = () => {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    tl.to(".mask-clip-path", {
      width: "100vw",
      height: "100dvh",
      borderRadius: 0,
    });
  });

  return (
    <section id="about" className="w-screen min-h-screen relative">
      <div className="flex flex-col items-center gap-5 relative mt-36 mb-8">
        <p className="text-sm md:text-[10px] ">Welcome to Zentry</p>

        <AnimatedTitle
          title="Disc<b>o</b>ver the world's <br /> largest shared <b>a</b>dventure"
          className="mt-5 !text-black text-center"
        />

        <div className="absolute bottom-[-80dvh] left-1/2 -translate-x-1/2 text-center text-lg max-w-96 md:max-w-[34rem] font-circular-web">
          <p>The Game of Games begins—your life, now an epic MMORPG</p>
          <p className="text-gray-500">
            Zentry unites every player from countless games and platforms, both
            digital and physical, into a unified Play Economy
          </p>
        </div>
      </div>
      <div id="clip" className="h-dvh w-screen">
        <div className="mask-clip-path absolute left-1/2 -translate-x-1/2 z-20 h-[60dvh] w-96 md:w-[36vw] overflow-hidden rounded-3xl">
          <img
            src="/img/about.webp"
            alt="Background"
            className="absolute top-0 lef-0 size-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
