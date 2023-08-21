import _ from "lodash";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { motion, useScroll, useTransform } from "framer-motion";
import { RefObject, useRef } from "react";
import { styles as moduleStyles, constants, HyamGridZigZag2ColsStyles } from "./styles";

export type HyamGridZigZag2ColsProps = {
  styles?: Partial<HyamGridZigZag2ColsStyles>;
  stylesReplace?: Partial<HyamGridZigZag2ColsStyles>;
  items?: React.ReactNode[];
};

function useAnimations(ref: RefObject<HTMLElement>) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["-500px start", "end"] });

  return [
    useTransform(scrollYProgress, [0, 1], ["0px", "0px"]),
    useTransform(scrollYProgress, [0, 1], [constants.secondColOffset, "0px"]),
  ];
}

export const _HyamGridZigZag2Cols = (props: HyamGridZigZag2ColsProps) => {
  const styles = props.styles as HyamGridZigZag2ColsStyles;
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
            style={{ translateY: animations[index % 2] }}
          >
            {item}
          </motion.div>
        );
      })}
    </div>
  );
};

export const HyamGridZigZag2Cols = withConfigure<
  HyamGridZigZag2ColsProps,
  HyamGridZigZag2ColsStyles
>({
  componentName: "HyamGridZigZag2Cols",
  Component: _HyamGridZigZag2Cols,
  moduleStyles,
});
