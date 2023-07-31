import { ImageGallerySlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSliceImageGalleryStyles,
} from "./styles";
import { PrismicNextImage } from "@prismicio/next";

export type HyamPrismicSliceImageGalleryProps = {
  slice: ImageGallerySlice;
  styles?: Partial<HyamPrismicSliceImageGalleryStyles>;
  stylesReplace?: Partial<HyamPrismicSliceImageGalleryStyles>;
};

const _HyamPrismicSliceImageGallery = (props: HyamPrismicSliceImageGalleryProps) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceImageGalleryStyles;

  console.log("___ HyamPrismicSliceImageGallery", slice);

  return (
    <div className={styles.container}>
      <div className={styles.gallery}>
        {slice.items.map(({ image }) => {
          return (
            <>
              <div className={styles.image_container}>
                <PrismicNextImage field={image} className={styles.image} />
              </div>
            </>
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
