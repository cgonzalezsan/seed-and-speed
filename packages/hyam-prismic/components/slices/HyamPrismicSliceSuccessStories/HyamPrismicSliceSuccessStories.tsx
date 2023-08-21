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
import { withConfigure } from "hyam-core/utils/withConfigure";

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

export const _HyamPrismicSliceSuccessStories = (
  props: HyamPrismicSliceSuccessStoriesProps,
) => {
  const { slice, stylesReplace } = props;
  const { primary, items } = slice;
  const styles = props.styles as HyamPrismicSliceSuccessStoriesStyles;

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

export const HyamPrismicSliceSuccessStories = withConfigure<
  HyamPrismicSliceSuccessStoriesProps,
  HyamPrismicSliceSuccessStoriesStyles
>({
  componentName: "HyamPrismicSliceSuccessStories",
  Component: _HyamPrismicSliceSuccessStories,
  moduleStyles,
});
