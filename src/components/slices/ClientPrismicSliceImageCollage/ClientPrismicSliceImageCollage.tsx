import { ImageCollageSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSliceImageCollageStyles,
} from "./styles";
import { PrismicNextImage } from "@prismicio/next";
import { useScroll, useTransform, motion, useSpring } from "framer-motion";
import { useRef } from "react";
import { MotionDiv, MotionH1, MotionP } from "hyam-core/components";
import { getSizes } from "hyam-prismic/components";

export type ClientPrismicSliceImageCollageProps = {
  slice: ImageCollageSlice;
  styles?: Partial<ClientPrismicSliceImageCollageStyles>;
  stylesReplace?: Partial<ClientPrismicSliceImageCollageStyles>;
};

const _ClientPrismicSliceImageCollage = (props: ClientPrismicSliceImageCollageProps) => {
  const { slice } = props;
  const styles = props.styles as ClientPrismicSliceImageCollageStyles;
  const ref = useRef(null);
  let { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const physics = { stiffness: 10, mass: 1, damping: 10 };

  let spring1 = useSpring(scrollYProgress, physics);
  let y1 = useTransform(spring1, [0, 1], ["300px", "-300px"]);

  let spring2 = useSpring(scrollYProgress, physics);
  let y2 = useTransform(spring2, [0, 1], ["400px", "-300px"]);

  let spring3 = useSpring(scrollYProgress, physics);
  let y3 = useTransform(spring3, [0, 1], ["300px", "-300px"]);

  let spring4 = useSpring(scrollYProgress, physics);
  let y4 = useTransform(spring4, [0, 1], ["400px", "-400px"]);

  let spring5 = useSpring(scrollYProgress, physics);
  let y5 = useTransform(spring5, [0, 1], ["200px", "-100px"]);

  let spring6 = useSpring(scrollYProgress, physics);
  let y6 = useTransform(spring6, [0, 1], ["200px", "-100px"]);

  const sizesByBreakpoint = {
    sm: 0.15,
    lg: 0.15,
    xl: 0.15,
  };

  const sizes = getSizes(sizesByBreakpoint);

  return (
    <div ref={ref} className={styles.container}>
      <MotionDiv className="relative z-20 mx-auto flex h-full max-w-[34rem] flex-col justify-center text-center">
        <MotionH1 className="hyam-text-h4 mb-6">{slice.primary.headline}</MotionH1>
        <MotionP className="hyam-text-h5">{slice.primary.subheadline}</MotionP>
      </MotionDiv>
      {/* Static image */}
      <div className="block lg:hidden">
        <div className="absolute top-0 left-0 max-w-[9rem] md:max-w-[16rem]">
          <PrismicNextImage field={slice.items[0].image} sizes={sizes} />
        </div>
        <div className="absolute right-32 top-24 z-10 max-w-[4rem] md:right-36 md:max-w-[9rem]">
          <PrismicNextImage field={slice.items[1].image} sizes={sizes} />
        </div>

        <div className="absolute top-6 right-0 max-w-[9rem] md:right-2 md:max-w-[16rem]">
          <PrismicNextImage field={slice.items[2].image} sizes={sizes} />
        </div>
        <div className="absolute left-0 bottom-0  z-10 max-w-[4rem] md:max-w-[9rem]">
          <PrismicNextImage field={slice.items[3].image} sizes={sizes} />
        </div>
        <div className="absolute left-8 bottom-20 max-w-[9rem] md:max-w-[16rem]">
          <PrismicNextImage field={slice.items[4].image} sizes={sizes} />
        </div>
        <div className="absolute right-0 bottom-0 max-w-[9rem] md:max-w-[16rem]">
          <PrismicNextImage field={slice.items[5].image} sizes={sizes} />
        </div>
      </div>
      {/* Parallax */}
      <div className="hidden lg:block">
        <motion.div
          className="absolute top-8 left-4 aspect-hyam-43 max-w-[15rem] xl:max-w-xs"
          style={{ y: y1 }}
        >
          <PrismicNextImage field={slice.items[0].image} sizes={sizes} />
        </motion.div>
        <motion.div
          className="absolute top-36 right-44 z-10 aspect-hyam-34 max-w-[8rem] xl:right-44 xl:max-w-[13rem]"
          style={{ translateY: y2 }}
        >
          <PrismicNextImage field={slice.items[1].image} sizes={sizes} />
        </motion.div>
        <motion.div
          className="absolute top-0 right-4  aspect-hyam-34 max-w-[15rem] xl:max-w-[15rem]"
          style={{ translateY: y3 }}
        >
          <PrismicNextImage field={slice.items[2].image} sizes={sizes} />
        </motion.div>

        <motion.div
          className="absolute bottom-8  left-4 z-10 aspect-hyam-43 max-w-[8rem] xl:max-w-[13rem]"
          style={{ translateY: y4 }}
        >
          <PrismicNextImage field={slice.items[3].image} sizes={sizes} />
        </motion.div>
        <motion.div
          className="absolute bottom-36 left-24  aspect-hyam-43 max-w-[15rem] xl:max-w-xs"
          style={{ translateY: y5 }}
        >
          <PrismicNextImage field={slice.items[4].image} sizes={sizes} />
        </motion.div>
        <motion.div
          className="absolute right-4 bottom-8  aspect-hyam-43 max-w-[15rem] xl:max-w-xs"
          style={{ translateY: y6 }}
        >
          <PrismicNextImage field={slice.items[5].image} sizes={sizes} />
        </motion.div>
      </div>
    </div>
  );
};

export const ClientPrismicSliceImageCollage = withConfigure<
  ClientPrismicSliceImageCollageProps,
  ClientPrismicSliceImageCollageStyles
>({
  componentName: "ClientPrismicSliceImageCollage",
  Component: _ClientPrismicSliceImageCollage,
  moduleStyles,
  // moduleAnimationProps,
});
