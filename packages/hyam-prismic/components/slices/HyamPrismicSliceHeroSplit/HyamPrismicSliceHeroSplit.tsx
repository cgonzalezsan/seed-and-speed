import { PrismicNextImage } from "@prismicio/next";
import { HeroSplitSlice } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceHeroSplitStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { HyamPrismicButton } from "hyam-prismic/components";
import { HyamPrismicRichText } from "hyam-prismic/components";

type Defaults = {};
type ConfigureProps = {
  styles?: Partial<HyamPrismicSliceHeroSplitStyles>;
  stylesReplace?: Partial<HyamPrismicSliceHeroSplitStyles>;
  defaults?: Defaults;
};
const config = {
  styles: moduleStyles,
  defaults: {} as Defaults,
};
const configure = ({
  styles = {},
  stylesReplace = {},
  defaults = {},
}: ConfigureProps) => {
  config.styles = mergeStyles(
    moduleStyles,
    styles,
    stylesReplace,
    "HyamPrismicSliceHeroSplit",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicSliceHeroSplitProps = {
  slice: HeroSplitSlice;
  styles?: Partial<HyamPrismicSliceHeroSplitStyles>;
  stylesReplace?: Partial<HyamPrismicSliceHeroSplitStyles>;
};

export const HyamPrismicSliceHeroSplit = (props: HyamPrismicSliceHeroSplitProps) => {
  const {
    styles: propsStyles = {},
    slice,
    stylesReplace: propsStylesReplace = {},
  } = props;
  const layout = slice.primary.layout || "Left";
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicSliceHeroSplit",
  );

  const styles_image = {
    Left: styles.image_left,
    Right: styles.image_right,
  }[layout];

  const styles_info = {
    Left: styles.info_left,
    Right: styles.info_right,
  }[layout];

  return (
    <div className={styles.container}>
      <div className={styles_info}>
        <HyamPrismicRichText
          styles={{ all: styles.headline }}
          field={slice.primary.headline}
        />
        <HyamPrismicRichText
          styles={{ all: styles.subheadline }}
          field={slice.primary.subheadline}
        />
        <HyamPrismicButton
          styles={{ container: styles.button }}
          field={slice.primary.button_link}
        >
          {slice.primary.button_label}
        </HyamPrismicButton>
      </div>
      <PrismicNextImage className={styles_image} field={slice.primary.image} />
    </div>
  );
};

HyamPrismicSliceHeroSplit.configure = configure;
