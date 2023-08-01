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
  const physics = { stiffness: 20, mass: 1, damping: 10 };

  let spring1 = useSpring(scrollYProgress, physics);
  let y1 = useTransform(spring1, [0, 1], ["300px", "-400px"]);

  let spring2 = useSpring(scrollYProgress, physics);
  let y2 = useTransform(spring2, [0, 1], ["500px", "-500px"]);

  let spring3 = useSpring(scrollYProgress, physics);
  let y3 = useTransform(spring3, [0, 1], ["300px", "-400px"]);

  let spring4 = useSpring(scrollYProgress, physics);
  let y4 = useTransform(spring4, [0, 1], ["500px", "-500px"]);

  let spring5 = useSpring(scrollYProgress, physics);
  let y5 = useTransform(spring5, [0, 1], ["200px", "-100px"]);

  let spring6 = useSpring(scrollYProgress, physics);
  let y6 = useTransform(spring6, [0, 1], ["200px", "-100px"]);

  return (
    <div ref={ref} className={styles.container}>
      <div className="relative z-20 mx-auto flex h-full max-w-lg flex-col justify-center text-center">
        <h1 className="hyam-text-h4 mb-6">{slice.primary.headline}</h1>
        <p className="hyam-text-h5">{slice.primary.subheadline}</p>
      </div>
      <div className="block lg:hidden">
        <div className="absolute top-0 left-0 max-w-[10rem] md:max-w-[12rem]">
          <PrismicNextImage field={slice.items[0].image} />
        </div>
        <div className="absolute right-19 top-19 z-10 max-w-[10rem] md:max-w-[12rem]">
          <PrismicNextImage field={slice.items[1].image} />
        </div>

        <div className="absolute top-0 right-2 max-w-[10rem] md:max-w-[12rem]">
          <PrismicNextImage field={slice.items[2].image} />
        </div>
        <div className="absolute left-0 bottom-0  z-10 max-w-[10rem] md:max-w-[12rem]">
          <PrismicNextImage field={slice.items[3].image} />
        </div>
        <div className="absolute left-8 bottom-8 max-w-[10rem] md:max-w-[12rem]">
          <PrismicNextImage field={slice.items[4].image} />
        </div>
        <div className="absolute right-0 bottom-0 max-w-[10rem] md:max-w-[12rem]">
          <PrismicNextImage field={slice.items[5].image} />
        </div>
      </div>
      <div className="hidden lg:block">
        <motion.div
          className="absolute top-8 left-4 aspect-hyam-43 max-w-[13rem] xl:max-w-xs"
          style={{ y: y1 }}
        >
          <PrismicNextImage field={slice.items[0].image} />
        </motion.div>
        <motion.div
          className="absolute top-36 right-14 z-10 aspect-hyam-34 max-w-[13rem] xl:right-36 xl:max-w-xs"
          style={{ translateY: y2 }}
        >
          <PrismicNextImage field={slice.items[1].image} />
        </motion.div>
        <motion.div
          className="absolute top-0 right-4  aspect-hyam-34 max-w-[13rem] xl:max-w-xs"
          style={{ translateY: y3 }}
        >
          <PrismicNextImage field={slice.items[2].image} />
        </motion.div>

        <motion.div
          className="absolute bottom-8  left-4 z-10 aspect-hyam-43 max-w-[13rem] xl:max-w-xs"
          style={{ translateY: y4 }}
        >
          <PrismicNextImage field={slice.items[3].image} />
        </motion.div>
        <motion.div
          className="absolute bottom-36 left-24  aspect-hyam-43 max-w-[13rem] xl:max-w-xs"
          style={{ translateY: y5 }}
        >
          <PrismicNextImage field={slice.items[4].image} />
        </motion.div>
        <motion.div
          className="absolute right-4 bottom-8  aspect-hyam-43 max-w-[13rem] xl:max-w-xs"
          style={{ translateY: y6 }}
        >
          <PrismicNextImage field={slice.items[5].image} />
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
