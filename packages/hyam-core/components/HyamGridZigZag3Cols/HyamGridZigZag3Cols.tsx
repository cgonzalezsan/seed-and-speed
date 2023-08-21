import _ from "lodash";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { motion, useScroll, useTransform } from "framer-motion";
import { RefObject, useRef } from "react";
import { styles as moduleStyles, constants, HyamGridZigZag3ColsStyles } from "./styles";

export type HyamGridZigZag3ColsProps = {
  styles?: Partial<HyamGridZigZag3ColsStyles>;
  stylesReplace?: Partial<HyamGridZigZag3ColsStyles>;
  items?: React.ReactNode[];
};

function useAnimations(ref: RefObject<HTMLElement>) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["-500px start", "end"] });

  return [
    useTransform(scrollYProgress, [0, 1], ["0px", "0px"]),
    useTransform(scrollYProgress, [0, 1], [constants.middleColOffset, "0px"]),
    useTransform(scrollYProgress, [0, 1], ["0px", "0px"]),
  ];
}

export const _HyamGridZigZag3Cols = (props: HyamGridZigZag3ColsProps) => {
  const styles = props.styles as HyamGridZigZag3ColsStyles;
  const { items } = props;
  const ref = useRef(null);
  const animations = useAnimations(ref);

  return (
    <div ref={ref} className={styles.container}>
      {_.map(items, (item, index) => {
        return (
          <motion.div
            key={index}
            className={styles.item_container}
            style={{ translateY: animations[index % 3] }}
          >
            {item}
          </motion.div>
        );
      })}
    </div>
  );
};

export const HyamGridZigZag3Cols = withConfigure<
  HyamGridZigZag3ColsProps,
  HyamGridZigZag3ColsStyles
>({
  componentName: "HyamGridZigZag3Cols",
  Component: _HyamGridZigZag3Cols,
  moduleStyles,
});
