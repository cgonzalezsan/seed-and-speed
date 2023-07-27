import { AnimatedVideoHeroSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSliceAnimatedVideoHeroStyles,
} from "./styles";

export type ClientPrismicSliceAnimatedVideoHeroProps = {
  slice: AnimatedVideoHeroSlice;
  styles?: Partial<ClientPrismicSliceAnimatedVideoHeroStyles>;
  stylesReplace?: Partial<ClientPrismicSliceAnimatedVideoHeroStyles>;
};

const _ClientPrismicSliceAnimatedVideoHero = (
  props: ClientPrismicSliceAnimatedVideoHeroProps,
) => {
  const { slice } = props;
  const styles = props.styles as ClientPrismicSliceAnimatedVideoHeroStyles;
  const { video_url_large } = slice.primary;
  const keywords = slice.items;
  console.log("___ ClientPrismicSliceAnimatedVideoHero", slice);
  console.log("__ Key", keywords[0].keyword);
  // console.log("___ This are items" + slice.items[0].keyword);

  // REVIEW_MARCOS Move styles declarations to ./styles.ts
  return (
    <div className={styles.container}>
      <video
        className="absolute inset-0 h-screen w-screen object-cover"
        muted
        autoPlay
        loop
        src={video_url_large as string}
      ></video>

      <div className="relative  mx-auto mb-8  mt-32 h-1/2 md:mb-28">
        <div className="absolute left-0 -translate-x-full lg:-translate-x-2/3">
          <h1 className="hyam-text-h1 text-m-6xl text-hyam-black/25 lg:text-6xl">
            {keywords[0].keyword}
          </h1>
        </div>
        <div className="absolute left-2 w-12 translate-y-6 text-hyam-black sm:left-12 sm:w-16 sm:translate-y-24 lg:left-1/4 lg:-translate-x-1/2 ">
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
        <div className="absolute left-1/2 -translate-x-1/2">
          <h1 className="hyam-text-h1 text-m-6xl text-hyam-black sm:text-6xl">
            {keywords[1].keyword}
          </h1>
        </div>
        <div className="absolute right-2 w-12 translate-y-6 text-hyam-black sm:right-12  sm:w-16 sm:translate-y-24 lg:right-1/4 lg:translate-x-1/2">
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
        <div className="absolute  right-0 translate-x-full lg:translate-x-2/3">
          <h1 className="hyam-text-h1 text-m-6xl text-hyam-black/25 lg:text-6xl">
            {keywords[2].keyword}
          </h1>
        </div>
      </div>
      <button className="hyam-text-caption relative z-10 mx-auto block w-fit rounded-full  bg-hyam-black px-4 py-2 uppercase text-hyam-primary-600">
        Submit pitch deck +
      </button>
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
