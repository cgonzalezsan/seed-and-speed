import { ComponentType } from "react";
import { useCallback, useState } from "react";
import { PrismicNextImage } from "@prismicio/next";
import { TestimonialsSlice } from ".slicemachine/prismicio";
import {
  constants,
  styles as moduleStyles,
  HyamPrismicSliceTestimonialsStyles,
} from "./styles";
import { HyamPrismicHeadlines, HyamPrismicRichText } from "hyam-prismic/components";
import ArrowLeft from "hyam-core/svg/arrow-left-24px.svg";
import ArrowRight from "hyam-core/svg/arrow-right-24px.svg";
import { withConfigure } from "hyam-core/utils/withConfigure";

export type HyamPrismicSliceTestimonialsProps = {
  slice: TestimonialsSlice;
  styles?: Partial<HyamPrismicSliceTestimonialsStyles>;
  stylesReplace?: Partial<HyamPrismicSliceTestimonialsStyles>;
  ArrowLeftComponent?: ComponentType;
  ArrowRightComponent?: ComponentType;
};

const usePagination = (props: HyamPrismicSliceTestimonialsProps) => {
  const { slice } = props;
  const { items } = slice;

  const [itemIndex, setItemIndex] = useState(0);

  const movePage = useCallback(
    (step: -1 | 1) => {
      const newIndex = (itemIndex + step + items.length) % items.length;

      if (items?.[newIndex]) setItemIndex(newIndex);
    },
    [itemIndex],
  );

  const hasPagination = items?.length > 1;
  const item = items?.[itemIndex];

  return { item, hasPagination, movePage };
};

export const _HyamPrismicSliceTestimonials = (
  props: HyamPrismicSliceTestimonialsProps,
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceTestimonialsStyles;

  const ArrowLeftComponent = props?.ArrowLeftComponent || ArrowLeft;
  const ArrowRightComponent = props?.ArrowRightComponent || ArrowRight;

  const { item, hasPagination, movePage } = usePagination(props);

  return (
    <div className={styles.container}>
      {hasPagination && (
        <ArrowLeftComponent
          className={styles.pagination_arrow_left}
          onClick={() => movePage(-1)}
        />
      )}
      <div className={styles.content_container}>
        <HyamPrismicHeadlines
          slice={slice}
          styles={{
            headline_container: "flex",
          }}
        />
        <HyamPrismicRichText field={item.quote} styles={{ all: styles.quote }} />
        <div className={styles.item_container}>
          <PrismicNextImage
            width={constants.avatar_width}
            height={constants.avatar_width}
            className={styles.avatar}
            field={item.avatar}
          />
          <div className={styles.item_name}>{item.name}</div>
          <div className={styles.item_separator}>/</div>
          <div className={styles.item_role}>{item.role}</div>
        </div>
      </div>
      {hasPagination && (
        <ArrowRightComponent
          className={styles.pagination_arrow_right}
          onClick={() => movePage(1)}
        />
      )}
    </div>
  );
};

export const HyamPrismicSliceTestimonials = withConfigure<
  HyamPrismicSliceTestimonialsProps,
  HyamPrismicSliceTestimonialsStyles
>({
  componentName: "HyamPrismicSliceTestimonials",
  Component: _HyamPrismicSliceTestimonials,
  moduleStyles,
});
