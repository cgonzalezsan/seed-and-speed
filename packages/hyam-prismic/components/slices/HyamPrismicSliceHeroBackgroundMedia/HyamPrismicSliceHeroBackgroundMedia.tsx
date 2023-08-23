import cn from "classnames";
import { HeroBackgroundMediaSlice } from ".slicemachine/prismicio";
import { PrismicNextImageProps } from "@prismicio/next";
import { HyamPrismicRichText, HyamPrismicButton } from "hyam-prismic/components";
import {
  styles as moduleStyles,
  animationProps as moduleAnimationProps,
  HyamPrismicSliceHeroBackgroundMediaStyles,
} from "./styles";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { HyamPrismicImage } from "hyam-prismic/components";

export type HyamPrismicSliceHeroBackgroundMediaProps = {
  slice: HeroBackgroundMediaSlice;
  styles?: Partial<HyamPrismicSliceHeroBackgroundMediaStyles>;
  stylesReplace?: Partial<HyamPrismicSliceHeroBackgroundMediaStyles>;
  imageProps?: Partial<PrismicNextImageProps>;
};

export const _HyamPrismicSliceHeroBackgroundMedia = (
  props: HyamPrismicSliceHeroBackgroundMediaProps,
) => {
  const { slice, imageProps } = props;
  const { variation } = slice;
  const styles = props.styles as HyamPrismicSliceHeroBackgroundMediaStyles;
  const layout = slice.primary.layout || "Left";

  const styles_content_flex = cn(
    {
      Right: styles.content_flex_right,
      Left: styles.content_flex_left,
      Center: styles.content_flex_center,
    }[layout],
    variation === "cropped_image_background" ? styles.content_flex_cropped : "",
  );

  const styles_container = {
    fullscreen_image_background: styles.container_fullscreen,
    cropped_image_background: styles.container_cropped,
  }[variation];

  const styles_content_grid = {
    fullscreen_image_background: styles.content_grid_fullscreen,
    cropped_image_background: styles.content_grid_cropped,
  }[variation];

  // I couldn't figure out how to do the height for this kind of image using a regular <img> tag
  const backgroundImageStyle =
    variation === "cropped_image_background"
      ? {
          backgroundImage: `url('${slice.primary.image.url}')`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center center",
        }
      : undefined;

  return (
    <div className={styles_container} style={backgroundImageStyle}>
      <div className={styles_content_grid}>
        <div className={styles_content_flex}>
          <HyamPrismicRichText
            styles={{ all: styles.headline }}
            field={slice.primary.headline}
          />
          <HyamPrismicRichText
            styles={{ all: styles.subheadline }}
            field={slice.primary.subheadline}
          />
          <HyamPrismicButton field={slice.primary.button_link}>
            {slice.primary.button_label}
          </HyamPrismicButton>
        </div>
      </div>
      {variation === "fullscreen_image_background" ? (
        <div className={styles.fullscreen_image_container}>
          <HyamPrismicImage
            priority
            fill
            field={slice.primary.image}
            styles={{
              image: styles.image,
            }}
            sizesByBreakpoint={{
              sm: 1,
              lg: 1,
              xl: 1,
            }}
            {...imageProps}
          />
          <div className={styles.fullscreen_image_overlay}></div>
        </div>
      ) : null}
    </div>
  );
};

export const HyamPrismicSliceHeroBackgroundMedia = withConfigure<
  HyamPrismicSliceHeroBackgroundMediaProps,
  HyamPrismicSliceHeroBackgroundMediaStyles
>({
  componentName: "HyamPrismicSliceHeroBackgroundMedia",
  Component: _HyamPrismicSliceHeroBackgroundMedia,
  moduleStyles,
  moduleAnimationProps,
});
