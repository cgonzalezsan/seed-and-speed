import { useState, ComponentType } from "react";
import { FormattedMessage } from "react-intl";
import _ from "lodash";
import { BlogPostOverviewSlice, BlogPostDocument } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceBlogPostOverviewStyles } from "./styles";
import {
  HyamPrismicHeadlines,
  HyamPrismicButton,
  HyamPrismicBlogCard,
} from "hyam-prismic/components";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { useBreakpointIndex } from "hyam-core/hooks/useBreakpoint";
import ArrowLeft from "hyam-core/svg/arrow-left-24px.svg";
import ArrowRight from "hyam-core/svg/arrow-right-24px.svg";

export type HyamPrismicSliceBlogPostOverviewProps = {
  slice: BlogPostOverviewSlice;
  styles?: Partial<HyamPrismicSliceBlogPostOverviewStyles>;
  stylesReplace?: Partial<HyamPrismicSliceBlogPostOverviewStyles>;
  paginationNumItems?: { mobile: 4; desktop: 6 };
  ArrowLeftComponent?: ComponentType;
  ArrowRightComponent?: ComponentType;
};

const usePagination = (props: HyamPrismicSliceBlogPostOverviewProps) => {
  const { paginationNumItems, slice } = props;
  const { items } = slice;

  const breakpointIndex = useBreakpointIndex();
  const hasPagination = !!paginationNumItems?.desktop;
  const [indexStart, setIndexStart] = useState(0);

  if (!hasPagination) return { items, hasPagination, movePage: _.noop };

  const numItemsPerPage =
    breakpointIndex < 2 ? paginationNumItems?.mobile : paginationNumItems?.desktop;
  const indexEnd = indexStart + numItemsPerPage;

  const itemsWithPagination = items.slice(indexStart, indexEnd);

  const movePage = (step: 1 | -1) => {
    setIndexStart((prevIndexStart) => {
      const nextIndexStart = prevIndexStart + numItemsPerPage * step;

      if (nextIndexStart < 0) return 0;
      if (nextIndexStart >= items?.length) return prevIndexStart;

      return nextIndexStart;
    });
  };

  return {
    items: itemsWithPagination,
    hasPagination,
    movePage,
    pageNumber: (indexStart + numItemsPerPage) / numItemsPerPage,
    numPages: Math.ceil(items?.length / numItemsPerPage),
  };
};

export const _HyamPrismicSliceBlogPostOverview = (
  props: HyamPrismicSliceBlogPostOverviewProps,
) => {
  const { slice } = props;
  const { primary } = slice;
  const styles = props.styles as HyamPrismicSliceBlogPostOverviewStyles;
  const ArrowLeftComponent = props?.ArrowLeftComponent || ArrowLeft;
  const ArrowRightComponent = props?.ArrowRightComponent || ArrowRight;

  const { items, hasPagination, movePage, pageNumber, numPages } = usePagination(props);

  return (
    <div className={styles.container}>
      <HyamPrismicHeadlines slice={slice} layout="Center8Columns" />
      <div className={styles.blog_cards_container}>
        {_.map(items, (item) => {
          return (
            <HyamPrismicBlogCard
              document={item.blog_post as any as BlogPostDocument}
              headlineReplace={{ from: "*", to: "heading4" }}
              styles={{
                container_columns: styles.blog_card_container_columns,
                image_columns: styles.blog_card_image_columns,
              }}
            />
          );
        })}
      </div>
      <div className={styles.button_container}>
        <HyamPrismicButton variant="Text Button" field={primary.button_link}>
          {primary.button_label}
        </HyamPrismicButton>
      </div>
      {hasPagination && (
        <div className={styles.pagination_container}>
          <ArrowLeftComponent
            className={styles.pagination_arrow}
            onClick={() => movePage(-1)}
          />
          <FormattedMessage id="pagination_page" /> {pageNumber}{" "}
          <FormattedMessage id="pagination_of" /> {numPages}
          <ArrowRightComponent
            className={styles.pagination_arrow}
            onClick={() => movePage(1)}
          />
        </div>
      )}
    </div>
  );
};

export const HyamPrismicSliceBlogPostOverview = withConfigure<
  HyamPrismicSliceBlogPostOverviewProps,
  HyamPrismicSliceBlogPostOverviewStyles
>({
  componentName: "HyamPrismicSliceBlogPostOverview",
  Component: _HyamPrismicSliceBlogPostOverview,
  moduleStyles,
});
