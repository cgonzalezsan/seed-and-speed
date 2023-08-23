import _ from "lodash";
import { motion } from "framer-motion";
import cn from "classnames";
import { useElementSize } from "usehooks-ts";
import { LogoSliderSlice } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceLogoSliderStyles } from "./styles";
import { PrismicNextImage } from "@prismicio/next";
import {
  HyamPrismicLink,
  HyamPrismicHeadlines,
  HyamPrismicHeadlinesStyles,
  HyamPrismicButton,
  getSizes,
} from "hyam-prismic/components";
import { withConfigure } from "hyam-core/utils/withConfigure";

export type HyamPrismicSliceLogoSliderProps = {
  slice: LogoSliderSlice;
  styles?: Partial<HyamPrismicSliceLogoSliderStyles>;
  stylesReplace?: Partial<HyamPrismicSliceLogoSliderStyles>;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
  logoSeparator?: JSX.Element;
};

const multiplyLogos = (logos: any[]) => {
  const ratio = Math.ceil(24 / logos.length);

  let multipliedLogos = [...logos];

  _.times(ratio, () => {
    multipliedLogos = [...multipliedLogos, ...logos];
  });

  return multipliedLogos;
};

const LogosContainerFullGrid = ({
  slice,
  logoSeparator,
  ...props
}: HyamPrismicSliceLogoSliderProps) => {
  const styles = props.styles as HyamPrismicSliceLogoSliderStyles;
  const numItems = slice?.items?.length || 0;

  const styles_logos_container_full_grid = cn({
    [styles.logos_container_full_grid_few_items]: numItems < 6,
    [styles.logos_container_full_grid]: numItems >= 6,
  });

  const styles_logo_container_full_grid = cn(styles.logo_container_full_grid, {
    [styles.logo_container_full_grid_few_items]: numItems < 6,
  });

  return (
    <div className={styles_logos_container_full_grid}>
      {_.map(slice.items, (item, i) => {
        return (
          <HyamPrismicLink
            key={i}
            className={styles_logo_container_full_grid}
            field={item.logo_link}
          >
            <PrismicNextImage className={styles.logo_image} field={item.logo} />
            {logoSeparator && logoSeparator}
          </HyamPrismicLink>
        );
      })}
    </div>
  );
};

const LogosContainerSliding = ({
  styles = {},
  slice,
  logoSeparator,
}: HyamPrismicSliceLogoSliderProps) => {
  const [itemRef, { width: itemWidth }] = useElementSize();

  const numItems = slice.items.length;
  const itemsWidth = numItems * itemWidth;

  const multipliedItems = multiplyLogos(slice.items);
  const numMultipliedItems = multipliedItems.length;
  const multipledItemsWidth = numMultipliedItems * itemWidth;

  const animationDuration = numItems * 2;

  const sizesByBreakpoint = {
    sm: 0.25,
    lg: 0.333,
    xl: 0.1,
  };

  const sizes = getSizes(sizesByBreakpoint);
  return (
    <motion.div
      className={cn(styles.logos_container_sliding)}
      animate={{ x: [0, -itemsWidth] }}
      transition={{
        duration: animationDuration,
        ease: "linear",
        repeat: Infinity,
      }}
      style={{
        width: `${multipledItemsWidth}px`,
      }}
    >
      {_.map(multipliedItems, (item, i) => {
        return (
          <div
            key={i}
            className={styles.logo_container_sliding}
            ref={i === 0 ? itemRef : undefined}
          >
            <HyamPrismicLink className={styles.logo_link_sliding} field={item.logo_link}>
              <PrismicNextImage
                className={styles.logo_image}
                field={item.logo}
                sizes={sizes}
              />
            </HyamPrismicLink>
            {logoSeparator && logoSeparator}
          </div>
        );
      })}
    </motion.div>
  );
};

const _HyamPrismicSliceLogoSlider = (props: HyamPrismicSliceLogoSliderProps) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceLogoSliderStyles;

  return (
    <div className={styles.container}>
      <HyamPrismicHeadlines slice={slice} styles={props?.headlinesStyles} />
      <div className={styles.button_container}>
        {slice.primary.button_label && (
          <HyamPrismicButton field={slice.primary.button_link}>
            {slice.primary.button_label}
          </HyamPrismicButton>
        )}
      </div>
      {slice.primary.layout === "Sliding" ? (
        <LogosContainerSliding {...props} styles={styles} />
      ) : null}
      {slice.primary.layout === "Full Grid" ? (
        <LogosContainerFullGrid {...props} styles={styles} />
      ) : null}
    </div>
  );
};

export const HyamPrismicSliceLogoSlider = withConfigure<
  HyamPrismicSliceLogoSliderProps,
  HyamPrismicSliceLogoSliderStyles
>({
  componentName: "HyamPrismicSliceLogoSlider",
  Component: _HyamPrismicSliceLogoSlider,
  moduleStyles,
});
