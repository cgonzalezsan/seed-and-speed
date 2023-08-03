import cn from "classnames";
import { HeroSimpleSlice } from ".slicemachine/prismicio";
import { HyamPrismicRichText, HyamPrismicButton } from "hyam-prismic/components";
import { styles as moduleStyles, HyamPrismicSliceHeroSimpleStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { hasLongWord } from "hyam-prismic/utils/richText";
import { withConfigure } from "hyam-core/utils/withConfigure";

export type HyamPrismicSliceHeroSimpleProps = {
  slice: HeroSimpleSlice;
  styles?: Partial<HyamPrismicSliceHeroSimpleStyles>;
  stylesReplace?: Partial<HyamPrismicSliceHeroSimpleStyles>;
};

export const _HyamPrismicSliceHeroSimple = (props: HyamPrismicSliceHeroSimpleProps) => {
  const {
    styles: propsStyles = {},
    slice,
    stylesReplace: propsStylesReplace = {},
  } = props;
  const styles = props.styles as HyamPrismicSliceHeroSimpleStyles;

  const layout = slice.primary.layout || "Left";

  const styles_content_flex = {
    Right: styles.content_flex_right,
    Left: styles.content_flex_left,
    Center: styles.content_flex_center,
    Full: styles.content_full,
    "Full Colored Background": styles.content_full_colored,
  }[layout];

  const styles_container = {
    Right: styles.container,
    Left: styles.container,
    Center: styles.container,
    Full: styles.container_full,
    "Full Colored Background": styles.container_full_colored,
  }[layout];

  const styles_headline = {
    Right: styles.headline,
    Left: styles.headline,
    Center: styles.headline,
    Full: styles.headline_full,
    "Full Colored Background": styles.headline_full_colored,
  }[layout];

  const styles_subheadline = {
    Right: styles.subheadline,
    Left: styles.subheadline,
    Center: styles.subheadline,
    Full: styles.subheadline_full,
    "Full Colored Background": styles.subheadline_full_colored,
  }[layout];

  const isLongHeadline = hasLongWord(slice.primary.headline);

  return (
    <div className={styles_container}>
      <div className={styles_content_flex}>
        <HyamPrismicRichText
          styles={{
            all: cn(styles_headline, {
              [styles.headline_longWord]: isLongHeadline,
            }),
          }}
          field={slice.primary.headline}
        />
        <HyamPrismicRichText
          styles={{ all: styles_subheadline }}
          field={slice.primary.subheadline}
        />
        <HyamPrismicButton
          field={slice.primary.button_link}
          variant={slice.primary.button_style}
        >
          {slice.primary.button_label}
        </HyamPrismicButton>
      </div>
    </div>
  );
};

export const HyamPrismicSliceHeroSimple = withConfigure<
  HyamPrismicSliceHeroSimpleProps,
  HyamPrismicSliceHeroSimpleStyles
>({
  componentName: "HyamPrismicSliceHeroSimple",
  Component: _HyamPrismicSliceHeroSimple,
  moduleStyles,
  // moduleAnimationProps,
});
