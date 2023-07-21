import { TestimonialsSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSliceTestimonialsStyles,
} from "./styles";
import { PrismicNextImage } from "@prismicio/next";
import { HyamPrismicHeadlines, HyamPrismicRichText } from "hyam-prismic/components";

export type ClientPrismicSliceTestimonialsProps = {
  slice: TestimonialsSlice;
  styles?: Partial<ClientPrismicSliceTestimonialsStyles>;
  stylesReplace?: Partial<ClientPrismicSliceTestimonialsStyles>;
};

const _ClientPrismicSliceTestimonials = (props: ClientPrismicSliceTestimonialsProps) => {
  const { slice } = props;
  const styles = props.styles as ClientPrismicSliceTestimonialsStyles;

  console.log("___ ClientPrismicSliceTestimonials", slice);

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.text_container}>
          <HyamPrismicRichText
            field={slice.items[0].quote}
            styles={{ all: styles.quote }}
          />
          <div className={styles.info_container}>
            <p className={styles.name}>{slice.items[0].name}</p>
            <p className={styles.role}>{slice.items[0].role}</p>
          </div>
        </div>
        <div className={styles.image_container}>
          <PrismicNextImage field={slice.items[0].avatar} />
        </div>
      </div>
    </div>
  );
};

export const ClientPrismicSliceTestimonials = withConfigure<
  ClientPrismicSliceTestimonialsProps,
  ClientPrismicSliceTestimonialsStyles
>({
  componentName: "ClientPrismicSliceTestimonials",
  Component: _ClientPrismicSliceTestimonials,
  moduleStyles,
  // moduleAnimationProps,
});
