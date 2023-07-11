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
  props: ClientPrismicSliceAnimatedVideoHeroProps
) => {
  const { slice } = props;
  const styles = props.styles as ClientPrismicSliceAnimatedVideoHeroStyles;

  console.log("___ ClientPrismicSliceAnimatedVideoHero", slice);

  return (
    <div className={styles.container}>
      AnimatedVideoHero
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
