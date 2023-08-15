import { useRef } from "react";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicImageStyles,
} from "./styles";
import { PrismicNextImage, PrismicNextImageProps } from "@prismicio/next";

export type HyamPrismicImageProps = PrismicNextImageProps & {
  styles?: Partial<HyamPrismicImageStyles>;
  stylesReplace?: Partial<HyamPrismicImageStyles>;
};

const _HyamPrismicImage = (props: HyamPrismicImageProps) => {
  const ref = useRef(null);
  const styles = props.styles as HyamPrismicImageStyles;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <motion.div
      ref={ref}
      className={styles.container}
      style={{ scaleX: scale, scaleY: scale }}
    >
      <PrismicNextImage fill className={styles.image} field={props.field} />
    </motion.div>
  );
};

export const HyamPrismicImage = withConfigure<
  HyamPrismicImageProps,
  HyamPrismicImageStyles
>({
  componentName: "HyamPrismicImage",
  Component: _HyamPrismicImage,
  moduleStyles,
  // moduleAnimationProps,
});
