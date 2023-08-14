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
import { useEffect, useRef } from "react";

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

  const primaryVimeos = primary as any as PrimaryVimeos;

  const ref = useRef<any>(null);

  useEffect(() => {
    if (ref != null) {
      let el = ref?.current?.querySelectorAll("h1");
      console.log("", el);
    }
  }, []);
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
      <div className="relative flex h-full -translate-y-14 flex-nowrap items-center ">
        <motion.div ref={ref} className="flex items-center  gap-20 " animate={{ x: "0" }}>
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
