import { AnimatedVideoHeroSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSliceAnimatedVideoHeroStyles,
} from "./styles";
import { HyamPrismicVimeoVideo } from "hyam-prismic/components";
import { ResponsiveVideos } from "hyam-prismic/scripts/vimeoTypes";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useDebounce, useInterval, useWindowSize } from "usehooks-ts";

export type ClientPrismicSliceAnimatedVideoHeroProps = {
  slice: AnimatedVideoHeroSlice;
  styles?: Partial<ClientPrismicSliceAnimatedVideoHeroStyles>;
  stylesReplace?: Partial<ClientPrismicSliceAnimatedVideoHeroStyles>;
};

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

  const debouncedWidth = useDebounce(windowSize, 1000);

  let animationInterval = stop ? null : durationTime === 0 ? 100 : 3000;
  console.log("___ interval", animationInterval);
  useInterval(
    () => {
      timerFunction();
    },
    // Delay in milliseconds or null to stop it
    animationInterval,
  );

  const timerFunction = () => {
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
  };

  useEffect(() => {
    console.log("___ window comparison", windowSize.width, debouncedWidth.width);
    if (windowSize.width != debouncedWidth.width) {
      setStop(true);
    } else {
      setStop(false);
    }
  }, [windowSize, debouncedWidth]);

  useEffect(() => {
    if (!stop) {
      if (ref.current != null) {
        screenCenter.x = debouncedWidth.width / 2;
        screenCenter.y = debouncedWidth.height / 2;
        let el = Array.from(ref.current.querySelectorAll("h1"));
        let elementsCenter = el.map((el: any) => {
          let elementPosition = el.getBoundingClientRect();
          let elementCenter = {
            x: screenCenter.x - (elementPosition.left + elementPosition.width / 2),
            y: screenCenter.y - (elementPosition.top + elementPosition.height / 2),
          };
          return elementCenter;
        });
        //  ref.current.style.transform = `translatex(${elementsCenter[1].x}px)`;
        animationRef.current = elementsCenter;
        setTranslateValues(elementsCenter);
      }
    }
    console.log("___ window", windowSize, debouncedWidth);
    console.log("___ debounced", debouncedWidth);
  }, [stop]);
  let animation = undefined;
  if (translateValues != null && !stop) {
    animation = { x: translateValues[currentIndex].x };
  }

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
        }}
        videoDesktop={primaryVimeos?.vimeo_data_desktop}
        videoMobile={primaryVimeos?.vimeo_data_mobile}
      />
      <div
        ref={ref}
        className="relative flex h-full w-screen -translate-y-14 flex-nowrap items-center "
      >
        <motion.div
          className="flex w-screen  items-center gap-20 "
          initial={translateValues && { x: translateValues[1].x }}
          transition={{ duration: durationTime, type: "tween" }}
          animate={animation}
        >
          <h1 className="hyam-text-h1 h-full text-m-6xl  text-hyam-black sm:text-6xl ">
            {keywords[0].keyword}
          </h1>

          <div className="h-full shrink-0">
            <svg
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
            </svg>
          </div>

          <h1 className="hyam-text-h1  h-full text-m-6xl  text-hyam-black sm:text-6xl  ">
            {keywords[1].keyword}
          </h1>

          <div className="h-full shrink-0">
            <svg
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
            </svg>
          </div>

          <h1 className="hyam-text-h1 h-full text-m-6xl  text-hyam-black sm:text-6xl  ">
            {keywords[2].keyword}
          </h1>

          <div className="h-full shrink-0">
            <svg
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
            </svg>
          </div>

          {/* Second */}

          <h1 className="hyam-text-h1 h-full text-m-6xl  text-hyam-black sm:text-6xl ">
            {keywords[0].keyword}
          </h1>

          <div className="h-full shrink-0">
            <svg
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
            </svg>
          </div>

          <h1 className="hyam-text-h1  h-full text-m-6xl  text-hyam-black sm:text-6xl  ">
            {keywords[1].keyword}
          </h1>

          <div className="h-full shrink-0">
            <svg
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
            </svg>
          </div>

          <h1 className="hyam-text-h1 h-full text-m-6xl  text-hyam-black sm:text-6xl  ">
            {keywords[2].keyword}
          </h1>
        </motion.div>
      </div>
      <button className="hyam-text-caption relative z-10 mx-auto block w-fit rounded-full  bg-hyam-black px-4 py-2 uppercase text-hyam-primary-600">
        Submit pitch deck +
      </button>
    </div>
  );
};

{
  /* <svg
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
          </svg> */
}
export const ClientPrismicSliceAnimatedVideoHero = withConfigure<
  ClientPrismicSliceAnimatedVideoHeroProps,
  ClientPrismicSliceAnimatedVideoHeroStyles
>({
  componentName: "ClientPrismicSliceAnimatedVideoHero",
  Component: _ClientPrismicSliceAnimatedVideoHero,
  moduleStyles,
  // moduleAnimationProps,
});
