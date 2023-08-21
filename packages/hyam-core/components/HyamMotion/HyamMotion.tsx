import { motion } from "framer-motion";
import { animationProps } from "./styles";

export type HyamMotionProps = {
  className?: string;
  children?: React.ReactNode;
  motionDisabled?: boolean;
};

type TagNames = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "ul" | "ol" | "div";

const make = (Tag: TagNames) => {
  const Motion = motion[Tag];

  // TODO create simpler withConfigure function that doesn't have styles and
  // stylesReplace

  return (props: HyamMotionProps) => {
    const { motionDisabled = false } = props;

    if (motionDisabled) {
      return <Tag className={props.className}>{props.children}</Tag>;
    }

    return (
      <Motion className={props.className} {...animationProps[Tag]}>
        {props.children}
      </Motion>
    );
  };
};

export const MotionH1 = make("h1");
export const MotionH2 = make("h2");
export const MotionH3 = make("h3");
export const MotionH4 = make("h4");
export const MotionH5 = make("h5");
export const MotionH6 = make("h6");
export const MotionP = make("p");
export const MotionUl = make("ul");
export const MotionOl = make("ol");
export const MotionDiv = make("div");
