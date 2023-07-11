import _ from "lodash";
import { PrismicNextImage } from "@prismicio/next";
import { FeaturesSlice } from ".slicemachine/prismicio";
import {
  styles as moduleStyles,
  constants,
  HyamPrismicSliceFeaturesStyles,
} from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { HyamPrismicHeadlines, HyamPrismicButton } from "hyam-prismic/components";

export type HyamPrismicSliceFeaturesProps = {
  slice: FeaturesSlice;
  styles?: Partial<HyamPrismicSliceFeaturesStyles>;
  stylesReplace?: Partial<HyamPrismicSliceFeaturesStyles>;
  showButton?: boolean;
};

type Defaults = {
  showButton?: boolean;
};
type ConfigureProps = {
  styles?: Partial<HyamPrismicSliceFeaturesStyles>;
  stylesReplace?: Partial<HyamPrismicSliceFeaturesStyles>;
  defaults?: Defaults;
};
const config = {
  styles: moduleStyles,
  defaults: {
    showButton: true,
  } as Defaults,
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
    "HyamPrismicSliceFeatures",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

export const HyamPrismicSliceFeatures = (props: HyamPrismicSliceFeaturesProps) => {
  const {
    styles: propsStyles = {},
    stylesReplace: propsStylesReplace = {},
    slice,
    showButton = config.defaults.showButton,
  } = props;

  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicSliceFeatures",
  );

  const { primary, items } = slice;
  const layout = primary.layout || "Split";
  const headlineLayout = layout === "Split" ? "Left" : "Center8Columns";

  const styles_left_container = {
    Split: styles.left_container_split,
    Center: styles.left_container_center,
  }[layout];

  const styles_right_container = {
    Split: styles.right_container_split,
    Center: styles.right_container_center,
  }[layout];

  const styles_item_container = {
    Split: styles.item_container_split,
    Center: styles.item_container_center,
  }[layout];

  const styles_button_container = {
    Split: styles.button_container_split,
    Center: styles.button_container_center,
  }[layout];

  const styles_subheadline = {
    Split: styles.subheadline_split,
    Center: styles.subheadline_center,
  }[layout];

  const styles_container = {
    Split: styles.container_split,
    Center: styles.container_center,
  }[layout];

  return (
    <div className={styles_container}>
      <div className={styles_left_container}>
        <HyamPrismicHeadlines
          slice={slice}
          layout={headlineLayout}
          styles={{
            subheadline: styles_subheadline,
            headline_container_center: styles.headline_container_center,
          }}
        />
        {showButton && (
          <div className={styles_button_container}>
            <HyamPrismicButton field={slice.primary.button_link}>
              {slice.primary.button_label}
            </HyamPrismicButton>
          </div>
        )}
      </div>
      <div className={styles_right_container}>
        {_.map(items, (item) => {
          return (
            <div className={styles_item_container}>
              <div className={styles.item_icon}>
                <PrismicNextImage
                  width={constants.icon_width}
                  height={constants.icon_width}
                  field={item.icon}
                />
              </div>
              <div>
                <div className={styles.item_headline}>{item.headline}</div>
                <div className={styles.item_description}>{item.description}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
//

HyamPrismicSliceFeatures.configure = configure;
