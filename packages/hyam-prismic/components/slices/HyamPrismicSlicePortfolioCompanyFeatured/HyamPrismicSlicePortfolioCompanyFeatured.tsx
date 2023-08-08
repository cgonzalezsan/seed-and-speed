import _ from "lodash";
import {
  PortfolioCompanyFeaturedSlice,
  PortfolioCompanyDocument,
} from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { HyamPrismicPortfolioCompanyTags } from "hyam-prismic/components";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSlicePortfolioCompanyFeaturedStyles,
} from "./styles";
import { PrismicRichText } from "@prismicio/react";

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

  const portfolio_companies: { portfolio_company: PortfolioCompanyDocument }[] =
    slice?.items as any;

  if (_.isEmpty(portfolio_companies))
    return <div>PortfolioCompanyOverview: Missing Data</div>;

  return (
    <div className={styles.container}>
      PortfolioCompanyFeatured variation = {slice.variation}
      {portfolio_companies.map((company, itemKey) => {
        return (
          <div key={itemKey}>
            {portfolio_companies.map(({ portfolio_company }) => {
              const { data: company } = portfolio_company;
              return (
                <div>
                  <h3 className="hyam-text-h3">{company?.company_name}</h3>
                </div>
              );
            })}

            {/* <HyamPrismicPortfolioCompanyTags
              document={item?.portfolio_company}
              tagsType="phase_tags"
              badgeProps={{
                styles: { container_primary: "bg-teal-500" },
              }}
            />
            <HyamPrismicPortfolioCompanyTags
              document={item?.portfolio_company}
              tagsType="industry_sector_tags"
            /> */}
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
