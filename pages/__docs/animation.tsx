import { useState } from "react";
import { motion } from "framer-motion";
import _ from "lodash";
import cn from "classnames";
import { addStylesKeys } from "hyam-core/utils";
import {
  animationVariants as av,
  AnimationVariantsKeys,
} from "hyam-core/animation/defaults";
import { HyamPrismicButton } from "hyam-prismic/components";

const _styles = {
  container: cn("pt-hyam-navbar-h-sm lg:pt-hyam-navbar-h-xl xl:pt-hyam-navbar-h-xl"),
  item_container: cn(
    "bg-hyam-primary-600",
    "text-hyam-white",
    "flex",
    "justify-center",
    "items-center",
    "rounded-md",
    "w-[240px]",
    "h-[240px]",
  ),
  h1: cn("hyam-text-h1", "mb-10"),
  toggle_label: cn("hyam-text-h4", "mb-20", "mt-4"),

  example_container: cn("hyam-cols", "mb-20"),
  example_column: "col-span-3",
  example_description: "mb-6",
  example_title: "hyam-text-h4",
};
const styles = addStylesKeys(_styles, "AnimationDocs");

type AnimationExampleProps = {
  onKey: AnimationVariantsKeys;
  offKey: AnimationVariantsKeys;
  description: string;
  styles?: { example_container: string };
};

const AnimationExample = ({
  onKey = "rotate_180_on",
  offKey = "rotate_180_off",
  description,
  styles: propsStyles,
}: AnimationExampleProps) => {
  const [variant, setVariant] = useState("off" as "on" | "off");
  const buttonLabel = `variant = "${variant}"`;
  const variantName = variant === "on" ? onKey : offKey;

  const animationProps = {
    // animationProps keys should match the key of the styles. This makes it
    // easier to identify which elements are animated by inspecting the
    // elements classes in devTools. It also adds consistency to the code base.
    item_container: {
      variants: {
        on: av[onKey],
        off: av[offKey],
      },
    },
  };

  return (
    <div>
      <h4 className={styles.example_title}>
        Animation Variants: {onKey} and {offKey}
      </h4>
      <p className={styles.example_description}>{description}</p>
      <div className={cn(styles.example_container, propsStyles?.example_container)}>
        <HyamPrismicButton
          styles={{ prismic_link_wrapper: styles.example_column }}
          onClick={() => setVariant((val) => (val === "on" ? "off" : "on"))}
        >
          {buttonLabel}
        </HyamPrismicButton>
        <div className={styles.example_column}>
          <motion.div
            className={styles.item_container}
            {...animationProps.item_container}
            animate={variant}
          >
            {variantName}
          </motion.div>
        </div>
        <pre>
          <span></span>
          {variantName} ={" "}
          {JSON.stringify(animationProps.item_container.variants?.[variant], null, 2)}
        </pre>
      </div>
    </div>
  );
};

const AnimationDocs = () => {
  return (
    <div className={styles.container}>
      <div className={styles.h1}>__docs/animation.tsx</div>
      <AnimationExample
        onKey="rotate_180_on"
        offKey="rotate_180_off"
        description="These variants are used for elements such as chevron icons on accordions, dropdown fields, etc."
      />
      <AnimationExample
        description="These variants are used for the first time the app loads. Notice that we're using 0.05 opacity as opposed to 0. The reason for this is that doing a fade in from 0 makes Page Speed Insight think there's no content and it penalizes the performnace score of the app."
        onKey="first_load_on"
        offKey="first_load_off"
      />
      <AnimationExample
        description="These variants are used for page transitions."
        onKey="page_transition_on"
        offKey="page_transition_off"
      />
      <AnimationExample
        styles={{ example_container: "min-h-[312px]" }}
        description="These variants are used for elements such as a full viewport hero."
        onKey="image_zoom_on"
        offKey="image_zoom_off"
      />
    </div>
  );
};

export default AnimationDocs;
