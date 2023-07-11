import { PrismicNextImage } from "@prismicio/next";
import {
  ContentSlice,
  ContentSliceSplitWithImage,
  ContentSliceCroppedImageBackground,
} from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceContentStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { HyamPrismicButton } from "hyam-prismic/components";
import {
  HyamPrismicHeadlines,
  HyamPrismicHeadlinesStyles,
} from "hyam-prismic/components";
import { twMerge } from "hyam-core/utils/tailwindMerge";

export type HyamPrismicSliceContentProps = {
  slice: ContentSlice;
  styles?: Partial<HyamPrismicSliceContentStyles>;
  stylesReplace?: Partial<HyamPrismicSliceContentStyles>;
};

type Defaults = {
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};
type ConfigureProps = {
  styles?: Partial<HyamPrismicSliceContentStyles>;
  stylesReplace?: Partial<HyamPrismicSliceContentStyles>;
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
    "HyamPrismicSliceContent",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

type ContentSplitImageProps = {
  slice: ContentSliceSplitWithImage;
  styles: HyamPrismicSliceContentStyles;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};

const ContentSplitImage = (props: ContentSplitImageProps) => {
  const { styles, slice, headlinesStyles = config.defaults.headlinesStyles } = props;
  const layout = slice.primary.layout || "Left";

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
        <HyamPrismicHeadlines
          layout="Left"
          slice={slice}
          styles={{
            ...headlinesStyles,
            subheadline: twMerge(styles.subheadline, headlinesStyles?.subheadline),
          }}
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

type ContentCroppedImageProps = {
  slice: ContentSliceCroppedImageBackground;
  styles: HyamPrismicSliceContentStyles;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};

const ContentCroppedImage = (props: ContentCroppedImageProps) => {
  const { styles, slice, headlinesStyles = config.defaults.headlinesStyles } = props;

  // I couldn't figure out how to do the height for this kind of image using a
  // regular <img> tag
  const backgroundImageStyle = {
    backgroundImage: `url('${slice.primary.image.url}')`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center center",
  };

  return (
    <div className={styles.container_cropped}>
      <div className={styles.image_cropped} style={backgroundImageStyle}>
        <HyamPrismicHeadlines
          layout="Center8Columns"
          slice={slice}
          styles={{
            // TODO_SANTI TODO_CHRIS We need to find a better way to do this.
            // There's too much merging going on with headlinesStyles and with
            // styles
            ...headlinesStyles,
            subheadline: twMerge(
              styles.all_headlines_cropped,
              headlinesStyles?.subheadline,
            ),
            headline_left: twMerge(
              styles.all_headlines_cropped,
              headlinesStyles?.headline_left,
            ),
            headline_center: twMerge(
              styles.all_headlines_cropped,
              headlinesStyles?.headline_center,
            ),
            eyebrow_headline: twMerge(
              styles.all_headlines_cropped,
              headlinesStyles?.eyebrow_headline,
            ),
          }}
        />
        <HyamPrismicButton
          styles={{ container: styles.button_cropped }}
          field={slice.primary.button_link}
        >
          {slice.primary.button_label}
        </HyamPrismicButton>
      </div>
    </div>
  );
};

export const HyamPrismicSliceContent = ({
  slice,
  styles: propsStyles = {},
  stylesReplace: propsStylesReplace = {},
  ...props
}: HyamPrismicSliceContentProps) => {
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicSliceContent",
  );

  if (slice.variation === "split_with_image") {
    return (
      <ContentSplitImage
        {...props}
        styles={styles}
        slice={slice as ContentSliceSplitWithImage}
      />
    );
  }

  return (
    <ContentCroppedImage
      {...props}
      styles={styles}
      slice={slice as ContentSliceCroppedImageBackground}
    />
  );
};

HyamPrismicSliceContent.configure = configure;
