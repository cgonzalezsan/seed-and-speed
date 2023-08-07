import _ from "lodash";
import { PortfolioCompanyFeaturedSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { HyamPrismicPortfolioCompanyTags } from "hyam-prismic/components";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSlicePortfolioCompanyFeaturedStyles,
} from "./styles";

export type HyamPrismicSlicePortfolioCompanyFeaturedProps = {
  slice: PortfolioCompanyFeaturedSlice;
  styles?: Partial<HyamPrismicSlicePortfolioCompanyFeaturedStyles>;
  stylesReplace?: Partial<HyamPrismicSlicePortfolioCompanyFeaturedStyles>;
};

const _HyamPrismicSlicePortfolioCompanyFeatured = (
  props: HyamPrismicSlicePortfolioCompanyFeaturedProps,
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSlicePortfolioCompanyFeaturedStyles;
  console.log("___ HyamPrismicSlicePortfolioCompanyFeatured", slice.variation, slice);

  return (
    <div className={styles.container}>
      PortfolioCompanyFeatured variation = {slice.variation}
      {_.map(slice?.items, (item, itemKey) => {
        return (
          <div key={itemKey}>
            <HyamPrismicPortfolioCompanyTags
              document={item?.portfolio_company}
              tagsType="phase_tags"
              badgeProps={{
                styles: { container_primary: "bg-teal-500" },
              }}
            />
            <HyamPrismicPortfolioCompanyTags
              document={item?.portfolio_company}
              tagsType="industry_sector_tags"
            />
          </div>
        );
      })}
    </div>
  );
};

export const HyamPrismicSlicePortfolioCompanyFeatured = withConfigure<
  HyamPrismicSlicePortfolioCompanyFeaturedProps,
  HyamPrismicSlicePortfolioCompanyFeaturedStyles
>({
  componentName: "HyamPrismicSlicePortfolioCompanyFeatured",
  Component: _HyamPrismicSlicePortfolioCompanyFeatured,
  moduleStyles,
  // moduleAnimationProps,
});
