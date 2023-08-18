import { AnimatedVideoHeroSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSliceAnimatedVideoHeroStyles,
} from "./styles";
import { HyamPrismicButton, HyamPrismicVimeoVideo } from "hyam-prismic/components";
import { ResponsiveVideos } from "hyam-prismic/scripts/vimeoTypes";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useDebounce, useInterval, useWindowSize } from "usehooks-ts";
import cn from "classnames";

export type ClientPrismicSliceAnimatedVideoHeroProps = {
  slice: AnimatedVideoHeroSlice;
  styles?: Partial<ClientPrismicSliceAnimatedVideoHeroStyles>;
  stylesReplace?: Partial<ClientPrismicSliceAnimatedVideoHeroStyles>;
};
import Scroll from "packages/hyam-core/svg/scroll.svg";

type PrimaryVimeos = {
  vimeo_data_desktop: ResponsiveVideos;
  vimeo_data_mobile: ResponsiveVideos;
};

const _ClientPrismicSliceAnimatedVideoHero = (
  props: ClientPrismicSliceAnimatedVideoHeroProps,
) => {
  const { slice } = props;
  const { primary } = slice;
  const styles = props.styles as ClientPrismicSliceAnimatedVideoHeroStyles;
  const keywords = slice.items;

  const windowSize = useWindowSize();

  const primaryVimeos = primary as any as PrimaryVimeos;
  const [currentIndex, setCurrentIndex] = useState(1);
  const [durationTime, setDurationTime] = useState(1);

  const [stop, setStop] = useState(true);
  let animationRef = useRef<any>(null);
  const ref = useRef<any>(null);
  const [translateValues, setTranslateValues] = useState<any>();
  let screenCenter: { x: number; y: number } = { x: 0, y: 0 };

  const [elements, setElements] = useState<any[]>();

  const debouncedWidth = useDebounce(windowSize, 500);

  let animationInterval = stop ? null : durationTime === 0 ? 100 : 5000;

  useInterval(
    () => {
      timerFunction();
    },
    // Delay in milliseconds or null to stop it
    animationInterval,
  );

  const timerFunction = () => {
    if (translateValues != undefined) {
      setCurrentIndex((prevIndex) => {
        let index = (prevIndex % (translateValues.length / 2 + 2)) + 1;
        if (index <= 4) {
          setDurationTime(1);
          return index;
        } else if (index == 5) {
          setDurationTime(0);
          return 1;
        }
        return 0;
      });

      elements?.forEach((el, index) => {
        if (currentIndex + 1 == index) {
          //console.log("___ color", currentIndex);
          el.classList.remove("text-hyam-black/25");
          el.classList.add("text-hyam-black");
        } else {
          el.classList.remove("text-hyam-black");
          el.classList.add("text-hyam-black/25");
        }
      });
    }
  };

  useEffect(() => {
    if (windowSize.width != debouncedWidth.width) {
      setStop(true);
    } else {
      setStop(false);
    }
  }, [windowSize, debouncedWidth]);

  //TODO: improve code legibility
  useEffect(() => {
    if (!stop) {
      if (ref.current != null) {
        screenCenter.x = debouncedWidth.width / 2;
        screenCenter.y = debouncedWidth.height / 2;
        let el = Array.from(ref.current.querySelectorAll("h1"));
        setElements(el);
        const firstElementLeft = (el?.[0] as any)?.getBoundingClientRect().left;

        let elementsCenter = el?.map((el: any) => {
          let elementPosition = el.getBoundingClientRect();
          const elLeft = elementPosition.left - firstElementLeft;

          let elementCenter = {
            x: screenCenter.x - (elLeft + elementPosition.width / 2),
            y: screenCenter.y - (elementPosition.top + elementPosition.height / 2),
          };
          return elementCenter;
        });
        //  ref.current.style.transform = `translatex(${elementsCenter[1].x}px)`;
        animationRef.current = elementsCenter;
        //console.log("___ elementsCenter", el);
        setTranslateValues(elementsCenter);
      }
    }
  }, [stop]);
  let animation = undefined;
  if (translateValues != null && !stop) {
    animation = { x: translateValues[currentIndex].x, opacity: 1 };
  }
  //TODO: make a component and move style to css file
  return (
    <div className={styles.container}>
      <HyamPrismicVimeoVideo
        styles={{
          container: "absolute inset-0 h-screen w-screen object-cover",
        }}
        videoProps={{
          muted: true,
          autoPlay: true,
          loop: true,
          playsInline: true,
        }}
        videoDesktop={primaryVimeos?.vimeo_data_desktop}
        videoMobile={primaryVimeos?.vimeo_data_mobile}
      />
      <div
        ref={ref}
        className="relative flex h-full w-screen -translate-y-14 flex-nowrap items-center "
      >
        <motion.div
          className="flex w-screen  items-center gap-8 lg:gap-20 "
          initial={{ opacity: 0.5 }}
          transition={{ duration: durationTime, ease: "easeInOut" }}
          animate={animation}
        >
          {keywords.map(({ keyword }, index) => {
            return (
              <>
                <h1
                  className={
                    index == 1
                      ? "hyam-text-h1 h-full text-m-6xl text-hyam-black transition duration-1000 sm:text-6xl"
                      : "hyam-text-h1 h-full text-m-6xl text-hyam-black/25 transition duration-1000 sm:text-6xl"
                  }
                >
                  {keyword}
                </h1>

                <div className="w-12 shrink-0  pt-6  md:w-20 md:pt-14">
                  {/* Note: The sum of the transition timing should be the duration of the timer */}
                  <motion.svg
                    animate={{ rotateZ: 90 }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 3.5,
                      ease: "easeInOut",
                    }}
                    className="w-full"
                    xmlns="http://www.w3.org/2000/svg"
                    width="80"
                    height="80"
                    viewBox="0 0 80 80"
                    fill="none"
                  >
                    <rect x="38" width="1" height="80" fill="#1B1E1C" />
                    <rect
                      x="80"
                      y="38"
                      width="1"
                      height="80"
                      transform="rotate(90 80 38)"
                      fill="#1B1E1C"
                    />
                  </motion.svg>
                </div>
              </>
            );
          })}
          {keywords.map(({ keyword }) => {
            return (
              <>
                <h1 className="hyam-text-h1 h-full text-m-6xl text-hyam-black/25 transition duration-1000 sm:text-6xl">
                  {keyword}
                </h1>

                <div className="w-12 shrink-0  pt-6  md:w-20 md:pt-14">
                  <motion.svg
                    className="w-full"
                    animate={{ rotateZ: 90 }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 3.5,
                      ease: "easeInOut",
                    }}
                    xmlns="http://www.w3.org/2000/svg"
                    width="80"
                    height="80"
                    viewBox="0 0 80 80"
                    fill="none"
                  >
                    <rect x="38" width="1" height="80" fill="#1B1E1C" />
                    <rect
                      x="80"
                      y="38"
                      width="1"
                      height="80"
                      transform="rotate(90 80 38)"
                      fill="#1B1E1C"
                    />
                  </motion.svg>
                </div>
              </>
            );
          })}
        </motion.div>
      </div>
      {/* <button className="hyam-text-caption relative z-10 mx-auto block w-fit rounded-full  bg-hyam-black px-4 py-2 uppercase text-hyam-primary-600">
         +
      </button> */}
      <HyamPrismicButton
        field={primary.button_label_link}
        styles={{
          prismic_link_wrapper:
            "absolute bottom-12 lg:bottom-36 mx-auto w-fit block left-0 right-0",
        }}
        variant={"Contained Secondary Button"}
      >
        {primary.button_label}
      </HyamPrismicButton>
      <div className="absolute bottom-0 left-1/2 hidden w-fit -translate-x-1/2 animate-pulse rounded-t-2xl p-10 px-60 transition-all duration-1000 hover:translate-y-2 lg:block">
        <Scroll className={"mx-auto"} />
      </div>
    </div>
  );
};

export const ClientPrismicSliceAnimatedVideoHero = withConfigure<
  ClientPrismicSliceAnimatedVideoHeroProps,
  ClientPrismicSliceAnimatedVideoHeroStyles
>({
  componentName: "ClientPrismicSliceAnimatedVideoHero",
  Component: _ClientPrismicSliceAnimatedVideoHero,
  moduleStyles,
  // moduleAnimationProps,
});
