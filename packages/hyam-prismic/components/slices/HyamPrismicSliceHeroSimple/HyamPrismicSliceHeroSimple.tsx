import cn from "classnames";
import { HeroSimpleSlice } from ".slicemachine/prismicio";
import { HyamPrismicRichText, HyamPrismicButton } from "hyam-prismic/components";
import { styles as moduleStyles, HyamPrismicSliceHeroSimpleStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { hasLongWord } from "hyam-prismic/utils/richText";

type Defaults = {};
type ConfigureProps = {
  styles?: Partial<HyamPrismicSliceHeroSimpleStyles>;
  stylesReplace?: Partial<HyamPrismicSliceHeroSimpleStyles>;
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
    "HyamPrismicSliceHeroSimple",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicSliceHeroSimpleProps = {
  slice: HeroSimpleSlice;
  styles?: Partial<HyamPrismicSliceHeroSimpleStyles>;
  stylesReplace?: Partial<HyamPrismicSliceHeroSimpleStyles>;
};

export const HyamPrismicSliceHeroSimple = (props: HyamPrismicSliceHeroSimpleProps) => {
  const {
    styles: propsStyles = {},
    slice,
    stylesReplace: propsStylesReplace = {},
  } = props;
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicSliceHeroSimple",
  );
  const layout = slice.primary.layout || "Left";

  const styles_content_flex = {
    Right: styles.content_flex_right,
    Left: styles.content_flex_left,
    Center: styles.content_flex_center,
    Full: styles.content_full, 
  }[layout];

  const styles_container = {
    Right: styles.container,
    Left: styles.container,
    Center: styles.container,
    Full: styles.container_full, 
  }[layout];

  const styles_subheadline = {
    Right: styles.subheadline,
    Left: styles.subheadline,
    Center: styles.subheadline,
    Full: styles.subheadline_full, 
  }[layout];

  const isLongHeadline = hasLongWord(slice.primary.headline);

  return (
    <div className={styles_container}>
      <div className={styles_content_flex}>
        <HyamPrismicRichText
          styles={{
            all: cn(styles.headline, {
              [styles.headline_longWord]: isLongHeadline,
            }),
          }}
          field={slice.primary.headline}
        />
        <HyamPrismicRichText
          styles={{ all: styles_subheadline }}
          field={slice.primary.subheadline}
        />
        <HyamPrismicButton field={slice.primary.button_link}>
          {slice.primary.button_label}
        </HyamPrismicButton>
      </div>
    </div>
  );
};

HyamPrismicSliceHeroSimple.configure = configure;
