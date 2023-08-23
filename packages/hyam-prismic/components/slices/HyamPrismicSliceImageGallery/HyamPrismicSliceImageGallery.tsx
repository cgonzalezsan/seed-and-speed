import { ImageGallerySlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSliceImageGalleryStyles,
} from "./styles";
import { PrismicNextImage } from "@prismicio/next";
import React from "react";
import { HyamPrismicImage } from "hyam-prismic/components/elements";

export type HyamPrismicSliceImageGalleryProps = {
  slice: ImageGallerySlice;
  styles?: Partial<HyamPrismicSliceImageGalleryStyles>;
  stylesReplace?: Partial<HyamPrismicSliceImageGalleryStyles>;
};

const _HyamPrismicSliceImageGallery = (props: HyamPrismicSliceImageGalleryProps) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceImageGalleryStyles;

  return (
    <div className={styles.container}>
      <div className={styles.gallery}>
        {slice.items.map(({ image }, index) => {
          return (
            <React.Fragment key={index}>
              <div className={styles.image_container}>
                <HyamPrismicImage
                  field={image}
                  className={styles.image}
                  sizesByBreakpoint={{
                    sm: 0.5,
                    lg: 0.3,
                    xl: 0.3,
                  }}
                />
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export const HyamPrismicSliceImageGallery = withConfigure<
  HyamPrismicSliceImageGalleryProps,
  HyamPrismicSliceImageGalleryStyles
>({
  componentName: "HyamPrismicSliceImageGallery",
  Component: _HyamPrismicSliceImageGallery,
  moduleStyles,
  // moduleAnimationProps,
});
