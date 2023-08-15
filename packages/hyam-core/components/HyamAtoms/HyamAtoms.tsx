import { motion } from "framer-motion";
import { animationProps } from "./styles";

export type AtomsProps = {
  className?: string;
  children?: React.ReactNode;
};

type TagNames = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "div";

const make = (tagName: TagNames) => {
  const Motion = motion[tagName];

  return (props: AtomsProps) => {
    return (
      <Motion className={props.className} {...animationProps[tagName]}>
        {props.children}
      </Motion>
    );
  };
};

export const H1 = make("h1");
export const H2 = make("h2");
export const H3 = make("h3");
export const H4 = make("h4");
export const H5 = make("h5");
export const H6 = make("h6");
export const P = make("p");
export const Div = make("div");
