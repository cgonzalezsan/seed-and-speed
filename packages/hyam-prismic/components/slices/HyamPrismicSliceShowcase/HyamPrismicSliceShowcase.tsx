import { useState } from "react";
import { motion } from "framer-motion";
import cn from "classnames";
import _ from "lodash";
import { ShowcaseSlice } from ".slicemachine/prismicio";
import { PrismicNextImage } from "@prismicio/next";
import {
  styles as moduleStyles,
  animationProps,
  constants,
  HyamPrismicSliceShowcaseStyles,
} from "./styles";
import { mergeStyles } from "hyam-core/utils";
import {
  HyamPrismicHeadlines,
  HyamPrismicRichText,
  HyamPrismicHeadlinesStyles,
} from "hyam-prismic/components";
import Plus from "hyam-core/svg/plus-16px.svg";
import Minus from "hyam-core/svg/minus-16px.svg";
import { useBreakpointIndex } from "hyam-core/hooks/useBreakpoint";
import { withConfigure } from "hyam-core/utils/withConfigure";

type Defaults = {
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};

export type HyamPrismicSliceShowcaseProps = {
  slice: ShowcaseSlice;
  styles?: Partial<HyamPrismicSliceShowcaseStyles>;
  stylesReplace?: Partial<HyamPrismicSliceShowcaseStyles>;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};

export const _HyamPrismicSliceShowcase = (props: HyamPrismicSliceShowcaseProps) => {
  const {
    styles: propsStyles = {},
    slice,
    stylesReplace: propsStylesReplace = {},
    headlinesStyles,
  } = props;
  const styles = props.styles as HyamPrismicSliceShowcaseStyles;

  const breakpoint = useBreakpointIndex();
  const { items } = slice;
  const [current, setCurrent] = useState(-1);

  const handleAccordion = (i: number) => {
    i == current ? setCurrent(-1) : setCurrent(i);
  };

  const hasItemsIcons = !!items?.[0]?.icon?.url;

  const openMode = breakpoint < 2 ? "openOnTap" : "openOnHover";

  return (
    <div className={styles.container}>
      <div className={styles.left_container}>
        <div className={styles.headlines_container}>
          <div className={styles.headlines}>
            <HyamPrismicHeadlines slice={slice} layout="Left" styles={headlinesStyles} />
          </div>
        </div>
        <div className={styles.items_container}>
          {_.map(items, (item, index) => {
            const isOpen = current === index;
            const itemContainerProps = {
              openOnTap: {
                ...animationProps.item_container,
                whileHover: undefined,
                animate: isOpen ? "open" : "close",
              },
              openOnHover: animationProps.item_container,
            }[openMode];

            return (
              <motion.div
                className={styles.item_container}
                onClick={() => handleAccordion(index)}
                {...itemContainerProps}
              >
                <div className={styles.item_headline}>
                  <div className={styles.icon_and_headline}>
                    {item?.icon?.url && (
                      <div className={styles.item_icon}>
                        <PrismicNextImage
                          width={constants.icon_width}
                          height={constants.icon_width}
                          field={item.icon}
                        />
                      </div>
                    )}
                    <HyamPrismicRichText field={item.headline} />
                  </div>
                  <span className={styles.fold_icon}>
                    {isOpen ? <Minus /> : <Plus />}
                  </span>
                </div>
                <motion.div
                  className={styles.item_description_container}
                  {...animationProps.item_description_container}
                >
                  <div
                    className={cn(styles.item_description, {
                      [styles.item_description_with_icons]: hasItemsIcons,
                    })}
                  >
                    <HyamPrismicRichText field={item.description} />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <div className={styles.right_container}>
        <PrismicNextImage field={slice.primary.image} />
      </div>
    </div>
  );
};

export const HyamPrismicSliceShowcase = withConfigure<
  HyamPrismicSliceShowcaseProps,
  HyamPrismicSliceShowcaseStyles
>({
  componentName: "HyamPrismicSliceShowcase",
  Component: _HyamPrismicSliceShowcase,
  moduleStyles,
});
