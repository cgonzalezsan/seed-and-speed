import { TestimonialsSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSliceTestimonialsStyles,
} from "./styles";

export type ClientPrismicSliceTestimonialsProps = {
  slice: TestimonialsSlice;
  styles?: Partial<ClientPrismicSliceTestimonialsStyles>;
  stylesReplace?: Partial<ClientPrismicSliceTestimonialsStyles>;
};

const _ClientPrismicSliceTestimonials = (
  props: ClientPrismicSliceTestimonialsProps
) => {
  const { slice } = props;
  const styles = props.styles as ClientPrismicSliceTestimonialsStyles;

  console.log("___ ClientPrismicSliceTestimonials", slice);

  return (
    <div className={styles.container}>
      Testimonials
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
