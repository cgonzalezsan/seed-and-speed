import { PrismicNextImage } from "@prismicio/next";
import {
  ContentSlice,
  ContentSliceSplitWithImage,
  ContentSliceVideoBackground,
  ContentSliceCroppedImageBackground,
} from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceContentStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { HyamPrismicButton, getSizes } from "hyam-prismic/components";
import {
  HyamPrismicHeadlines,
  HyamPrismicHeadlinesStyles,
} from "hyam-prismic/components";
import { twMerge } from "hyam-core/utils/tailwindMerge";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { ResponsiveVideos } from "hyam-prismic/scripts/vimeoTypes";
import { HyamPrismicVimeoVideo } from "hyam-prismic/components";
import { MotionDiv } from "hyam-core/components";

export type HyamPrismicSliceContentProps = {
  slice: ContentSlice;
  styles?: Partial<HyamPrismicSliceContentStyles>;
  stylesReplace?: Partial<HyamPrismicSliceContentStyles>;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};

type ContentSplitImageProps = {
  slice: ContentSliceSplitWithImage;
  styles: HyamPrismicSliceContentStyles;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};

type ContentVideoBackgroundProps = {
  slice: ContentSliceVideoBackground;
  styles: HyamPrismicSliceContentStyles;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};

const ContentSplitImage = (props: ContentSplitImageProps) => {
  const { styles, slice, headlinesStyles } = props;
  const layout = slice.primary.layout || "Left";
  const styles_image = {
    Left: styles.image_left,
    Right: styles.image_right,
  }[layout];

  const styles_info = {
    Left: styles.info_left,
    Right: styles.info_right,
  }[layout];

  const sizesByBreakpoint = {
    sm: 1,
    lg: 0.5,
    xl: 0.25,
  };

  const sizes = getSizes(sizesByBreakpoint);

  return (
    <div className={styles.container}>
      <MotionDiv className={styles_info}>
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
          variant={slice.primary.button_style}
        >
          {slice.primary.button_label}
        </HyamPrismicButton>
      </MotionDiv>
      <PrismicNextImage
        className={styles_image}
        field={slice.primary.image}
        sizes={sizes}
      />
    </div>
  );
  //Todo Find a way to make the animation work for this image
};

type ContentCroppedImageProps = {
  slice: ContentSliceCroppedImageBackground;
  styles: HyamPrismicSliceContentStyles;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};

const ContentCroppedImage = (props: ContentCroppedImageProps) => {
  const { styles, slice, headlinesStyles } = props;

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
          variant={slice.primary.button_style}
        >
          {slice.primary.button_label}
        </HyamPrismicButton>
      </div>
    </div>
  );
};

type PrimaryVimeos = {
  vimeo_data_desktop: ResponsiveVideos;
  vimeo_data_mobile: ResponsiveVideos;
};

const ContentVideoBackground = (props: ContentVideoBackgroundProps) => {
  const { styles, slice, headlinesStyles } = props;

  const primaryVimeos = slice.primary as any as PrimaryVimeos;

  return (
    <div className={styles.container_video}>
      <HyamPrismicVimeoVideo
        styles={{
          container: styles.video,
        }}
        videoProps={{
          muted: true,
          autoPlay: true,
          loop: true,
          playsInline: true,
        }}
        videoMobile={primaryVimeos?.vimeo_data_mobile}
        videoDesktop={primaryVimeos?.vimeo_data_desktop}
      />
      <div className={styles.text_video}>
        <HyamPrismicHeadlines
          layout="Center8Columns"
          slice={slice}
          styles={{
            ...headlinesStyles,
            subheadline: twMerge(styles.subheadline_video, headlinesStyles?.subheadline),
          }}
        />
        <HyamPrismicButton
          styles={{ container: styles.button }}
          field={slice.primary.button_link}
          variant={slice.primary.button_style}
        >
          {slice.primary.button_label}
        </HyamPrismicButton>
      </div>
    </div>
  );
};

export const _HyamPrismicSliceContent = ({
  slice,
  ...props
}: HyamPrismicSliceContentProps) => {
  const styles = props.styles as HyamPrismicSliceContentStyles;
  if (slice.variation === "split_with_image") {
    return (
      <ContentSplitImage
        {...props}
        styles={styles}
        slice={slice as ContentSliceSplitWithImage}
      />
    );
  }

  if (slice.variation === "videoBackground") {
    return (
      <ContentVideoBackground
        {...props}
        styles={styles}
        slice={slice as ContentSliceVideoBackground}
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

export const HyamPrismicSliceContent = withConfigure<
  HyamPrismicSliceContentProps,
  HyamPrismicSliceContentStyles
>({
  componentName: "HyamPrismicSliceContent",
  Component: _HyamPrismicSliceContent,
  moduleStyles,
});
