import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

const AnimatedTitle = ({ title, className }) => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const animationTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "100 bottom",
        end: "center bottom",
        toggleActions: "play none none reverse",
      },
    });

    animationTl.to(".animated-word", {
      opacity: 1,
      transform: "translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)",
      ease: "power2.inOut",
      stagger: 0.02,
    });
  });

  return (
    <div
      ref={containerRef}
      className={twMerge(
        "flex flex-col gap-1 uppercase leading-[0.8] text-white text-7xl sm:px-32 md:text-[6rem]",
        className
      )}
    >
      {title.split("<br />").map((line, index) => (
        <div
          key={index}
          className="flex-center max-w-full gap-2 px-10 md:gap-3 flex-wrap"
        >
          {line.split(" ").map((word, idx) => (
            <span
              key={idx}
              className="special-font animated-word"
              dangerouslySetInnerHTML={{ __html: word }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default AnimatedTitle;
