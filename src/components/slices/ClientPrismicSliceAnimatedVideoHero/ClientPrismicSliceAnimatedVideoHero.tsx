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
  console.log("___ ClientPrismicSliceAnimatedVideoHero", slice);
  // console.log("___ This are items" + slice.items[0].keyword);
  return (
    <div className={styles.container}>
      <video
        className="h-screen w-screen absolute inset-0 opacity-10 object-cover"
        muted
        autoPlay
        loop
        src={video_url_large as string}
      ></video>

      <div className="flex justify-center mb-36 md:mb-28 mt-24">
        <div className="flex flex-row w-fit items-start [&>*:nth-child(odd)]:text-hyam-black/25">
          {slice.items.map(({ keyword }, i) => {
            return (
              <>
                <div
                  key={i}
                  className="flex w-[25rem] md:w-[44rem] justify-center relative"
                >
                  <h1 className="hyam-text-h1 w-fit md:text-6xl text-m-6xl">{keyword}</h1>
                </div>
              </>
            );
          })}
        </div>
      </div>
      <button className="w-fit px-4 py-2 rounded-full bg-hyam-black text-hyam-primary-600 hyam-text-caption  mx-auto block uppercase">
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
