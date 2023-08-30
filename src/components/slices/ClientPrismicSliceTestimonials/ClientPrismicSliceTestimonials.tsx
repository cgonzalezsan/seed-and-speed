import { TestimonialsSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSliceTestimonialsStyles,
} from "./styles";
import { PrismicNextImage } from "@prismicio/next";
import { HyamPrismicRichText, getSizes } from "hyam-prismic/components";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export type ClientPrismicSliceTestimonialsProps = {
  slice: TestimonialsSlice;
  styles?: Partial<ClientPrismicSliceTestimonialsStyles>;
  stylesReplace?: Partial<ClientPrismicSliceTestimonialsStyles>;
};

const _ClientPrismicSliceTestimonials = (props: ClientPrismicSliceTestimonialsProps) => {
  const { slice } = props;
  const styles = props.styles as ClientPrismicSliceTestimonialsStyles;
  const [state, setState] = useState(0);
  const ref = useRef<any>();
  const changeTestimonial = () => {
    setState((s) => (s + 1) % slice.items.length);
  };

  useEffect(() => {
    const timer = setInterval(changeTestimonial, 9000); // Change testimonial every 9 seconds
    return () => clearInterval(timer);
  }, []);

  const sizesByBreakpoint = {
    sm: 0.25,
    lg: 0.25,
    xl: 0.25,
  };

  const sizes = getSizes(sizesByBreakpoint);
  return (
    <div className={styles.container} id={"testimonialContainer"}>
      <AnimatePresence mode="wait">
        {slice.items.map((testimonial, i) => {
          if (i === state) {
            return (
              <motion.div
                key={i}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ opacity: 0, x: -50 }}
                className={styles.content}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <div className={styles.text_container}>
                  <HyamPrismicRichText
                    field={testimonial.quote}
                    styles={{ all: styles.quote }}
                  />
                  <div className={styles.info_container}>
                    <p className={styles.name}>{testimonial.name}</p>
                    <p className={styles.role}>{testimonial.role}</p>
                  </div>
                </div>
                <div className={styles.image_container}>
                  <PrismicNextImage field={testimonial.avatar} sizes={sizes} />
                </div>
              </motion.div>
            );
          }
        })}
      </AnimatePresence>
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
