import _ from "lodash";
import { motion } from "framer-motion";
import cn from "classnames";
import { useElementSize } from "usehooks-ts";
import { LogoSliderSlice } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceLogoSliderStyles } from "./styles";
import { PrismicNextImage } from "@prismicio/next";
import { mergeStyles } from "hyam-core/utils";
import {
  HyamPrismicLink,
  HyamPrismicHeadlines,
  HyamPrismicHeadlinesStyles,
} from "hyam-prismic/components";

type Defaults = {
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};
type ConfigureProps = {
  styles?: Partial<HyamPrismicSliceLogoSliderStyles>;
  stylesReplace?: Partial<HyamPrismicSliceLogoSliderStyles>;
  defaults?: Defaults;
};
const config = {
  styles: moduleStyles,
  defaults: {} as Defaults,
};
const configure = ({
  styles = {},
  stylesReplace = {},
  defaults = {},
}: ConfigureProps) => {
  config.styles = mergeStyles(
    moduleStyles,
    styles,
    stylesReplace,
    "HyamPrismicSliceLogoSlider",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicSliceLogoSliderProps = {
  slice: LogoSliderSlice;
  styles?: Partial<HyamPrismicSliceLogoSliderStyles>;
  stylesReplace?: Partial<HyamPrismicSliceLogoSliderStyles>;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};

const multiplyLogos = (logos: any[]) => {
  const ratio = Math.ceil(24 / logos.length);

  let multipliedLogos = [...logos];

  _.times(ratio, () => {
    multipliedLogos = [...multipliedLogos, ...logos];
  });

  return multipliedLogos;
};

const LogosContainerFullGrid = ({ slice, ...props }: HyamPrismicSliceLogoSliderProps) => {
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
      {_.map(slice.items, (item) => {
        return (
          <HyamPrismicLink
            className={styles_logo_container_full_grid}
            field={item.logo_link}
          >
            <PrismicNextImage className={styles.logo_image} field={item.logo} />
          </HyamPrismicLink>
        );
      })}
    </div>
  );
};

const LogosContainerSliding = ({
  styles = {},
  slice,
}: HyamPrismicSliceLogoSliderProps) => {
  const [itemRef, { width: itemWidth }] = useElementSize();

  const numItems = slice.items.length;
  const itemsWidth = numItems * itemWidth;

  const multipliedItems = multiplyLogos(slice.items);
  const numMultipliedItems = multipliedItems.length;
  const multipledItemsWidth = numMultipliedItems * itemWidth;

  const animationDuration = numItems * 2;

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
      {_.map(multipliedItems, (item, index) => {
        return (
          <div className={"_" + index} ref={index === 0 ? itemRef : undefined}>
            <HyamPrismicLink
              className={styles.logo_container_sliding}
              field={item.logo_link}
            >
              <PrismicNextImage className={styles.logo_image} field={item.logo} />
            </HyamPrismicLink>
          </div>
        );
      })}
    </motion.div>
  );
};

export const HyamPrismicSliceLogoSlider = (props: HyamPrismicSliceLogoSliderProps) => {
  const {
    slice,
    styles: propsStyles = {},
    stylesReplace: propsStylesReplace = {},
    headlinesStyles = config.defaults.headlinesStyles,
  } = props;
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicSliceLogoSlider",
  );

  return (
    <div className={styles.container}>
      <HyamPrismicHeadlines slice={slice} styles={headlinesStyles} />
      {slice.primary.layout === "Sliding" ? (
        <LogosContainerSliding {...props} styles={styles} />
      ) : null}
      {slice.primary.layout === "Full Grid" ? (
        <LogosContainerFullGrid {...props} styles={styles} />
      ) : null}
    </div>
  );
};

HyamPrismicSliceLogoSlider.configure = configure;
