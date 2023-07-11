import _ from "lodash";
import {
  SuccessStoriesSlice,
  SuccessStoriesSliceDefaultItem,
} from ".slicemachine/prismicio";
import { PrismicNextImage } from "@prismicio/next";
import {
  HyamPrismicHeadlines,
  HyamPrismicButton,
  HyamPrismicRichText,
} from "hyam-prismic/components";
import { styles as moduleStyles, HyamPrismicSliceSuccessStoriesStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";

type Defaults = {};
type ConfigureProps = {
  styles?: Partial<HyamPrismicSliceSuccessStoriesStyles>;
  stylesReplace?: Partial<HyamPrismicSliceSuccessStoriesStyles>;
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
    "HyamPrismicSliceSuccessStories",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

type ItemProps = {
  item: SuccessStoriesSliceDefaultItem;
  styles: HyamPrismicSliceSuccessStoriesStyles;
};

const Item = ({ item, styles }: ItemProps) => {
  return (
    <div className={styles.item_container}>
      <PrismicNextImage className={styles.item_image} field={item.image} />
      <div className={styles.item_eyebrow_headline}>{item.eyebrow_headline}</div>
      <HyamPrismicRichText styles={{ all: styles.item_headline }} field={item.headline} />
      <HyamPrismicRichText
        styles={{ all: styles.item_subheadline }}
        field={item.subheadline}
      />
      <HyamPrismicButton field={item.button_link} variant={item.button_style}>
        {item.button_label}
      </HyamPrismicButton>
    </div>
  );
};

export type HyamPrismicSliceSuccessStoriesProps = {
  slice: SuccessStoriesSlice;
  styles?: Partial<HyamPrismicSliceSuccessStoriesStyles>;
  stylesReplace?: Partial<HyamPrismicSliceSuccessStoriesStyles>;
};

export const HyamPrismicSliceSuccessStories = (
  props: HyamPrismicSliceSuccessStoriesProps,
) => {
  const {
    styles: propsStyles = {},
    slice,
    stylesReplace: propsStylesReplace = {},
  } = props;
  const { primary, items } = slice;
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicSliceSuccessStories",
  );

  return (
    <div className={styles.container}>
      <HyamPrismicHeadlines slice={slice} layout="Center8Columns" />
      <div className={styles.items_container}>
        {_.map(items, (item) => (
          <Item item={item} styles={styles} />
        ))}
      </div>
      <div className={styles.bottom_container}>
        <HyamPrismicButton
          field={primary.button_link}
          variant={primary.button_style}
          styles={{
            container: styles.button_container,
          }}
        >
          {primary.button_label}
        </HyamPrismicButton>
      </div>
    </div>
  );
};

HyamPrismicSliceSuccessStories.configure = configure;
