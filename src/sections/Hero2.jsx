import { useGSAP } from "@gsap/react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Button from "../components/Button";
import { ScrollTrigger } from "gsap/all";
import { TiLocationArrow } from "react-icons/ti";


gsap.registerPlugin(ScrollTrigger)
const Hero2 = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [bigVdIndex, setBigVdIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadedVideos, setLoadedVideos] = useState(0);

  const nextVideoRef = useRef(null);
  const currentVideoRef = useRef(null);

  const totalVideos = 3;

  useEffect(() => {
    setTimeout(() => {
      setBigVdIndex(currentIndex);
    }, 1000);
  }, [currentIndex]);

  useEffect(() => {
    if (loadedVideos === totalVideos - 1) {
      setIsLoading(false);
    }
  }, [loadedVideos]);

  const handleChangeCurrentIndex = () => {
    if (currentIndex === totalVideos) {
      setCurrentIndex(1);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleClick = () => {
    setHasClicked(true);
    handleChangeCurrentIndex();
  };

  const handelVideoLoad = () => {
    setLoadedVideos((prev) => prev + 1);
    if (loadedVideos === totalVideos - 1) {
      setIsLoading(false);
    }
  };

  const getVideoSrc = (index) => `/videos/hero-${index}.mp4`;

  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" });

        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => {
            nextVideoRef.current.play();
            // currentVideoRef.current.pause()
          },
        });

        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    { dependencies: [currentIndex], revertOnUpdate: true }
  );

  useGSAP(() => {
    gsap.set('#video-frame', {
      clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
      borderRadius: "0% 0% 40% 10%",
    })
    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0% 0% 0% 0%",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  });

  return (
    <section className="h-dvh w-screen relative overflow-x-hidden">
      {isLoading && (
        <div className="flex-center absolute z-[100] h-dvh w-screen overflow-hidden bg-violet-50">
          {/* https://uiverse.io/G4b413l/tidy-walrus-92 */}
          <div className="three-body">
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
          </div>
        </div>
      )}
      <div
        id="video-frame"
        className="h-dvh w-screen overflow-x-hidden relative rounded-lg "
      >
        <div>
          <div className="mask-clip-path absolute-center size-64 rounded-lg z-50 cursor-pointer overflow-hidden">
            <div
              onClick={handleClick}
              className="size-64 rounded-lg z-50 origin-center cursor-pointer scale-50 opacity-0 transition-all ease-in duration-500 hover:scale-100 hover:opacity-100"
            >
              <video
                src={getVideoSrc(currentIndex + 1)}
                id="current-video"
                muted
                loop
                className="size-64 object-cover object-center origin-center scale-150 "
                onLoadedData={handelVideoLoad}
              />
            </div>
          </div>
          <video
            ref={nextVideoRef}
            src={getVideoSrc(currentIndex)}
            muted
            loop
            id="next-video"
            className="size-64 absolute-center rounded-lg z-20 overflow-hidden invisible object-cover object-center"
            onLoadedData={handelVideoLoad}
          />
          <video
            ref={currentVideoRef}
            src={getVideoSrc(bigVdIndex)}
            muted
            loop
            className="size-full absolute top-0 left-0 object-cover object-center"
          />
        </div>

        <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75 ">
          G<b>a</b>ming
        </h1>
        <div className="absolute top-0 left-0 z-40 size-full">
          <div className="mt-24 px-5 sm:px-10">
            <h1 className="special-font hero-heading text-blue-100">
              redefi<b>n</b>e
            </h1>

            <p className="mb-5 max-w-64 font-robert-regular text-blue-100">
              Enter the Metagame Layer <br /> Unleash the Play Economy
            </p>

            <Button
              id="watch-trailer"
              title="Watch trailer"
              leftIcon={<TiLocationArrow />}
              containerClass="bg-yellow-300 flex-center gap-1"
            />
          </div>
        </div>
      </div>

      <h1 className="special-font hero-heading absolute bottom-5 right-5 -z-[1] text-black">
        G<b>a</b>ming
      </h1>
    </section>
  );
};

export default Hero2
