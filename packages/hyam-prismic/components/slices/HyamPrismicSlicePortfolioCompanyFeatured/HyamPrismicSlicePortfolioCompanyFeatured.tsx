import _ from "lodash";
import {
  PortfolioCompanyFeaturedSlice,
  PortfolioCompanyDocument,
} from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  HyamPrismicBadge,
  HyamPrismicButton,
  HyamPrismicPortfolioCompanyTags,
} from "hyam-prismic/components";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSlicePortfolioCompanyFeaturedStyles,
} from "./styles";
import { PrismicImage, PrismicRichText } from "@prismicio/react";

export type HyamPrismicSlicePortfolioCompanyFeaturedProps = {
  slice: PortfolioCompanyFeaturedSlice;
  styles?: Partial<HyamPrismicSlicePortfolioCompanyFeaturedStyles>;
  stylesReplace?: Partial<HyamPrismicSlicePortfolioCompanyFeaturedStyles>;
};

type RowPortfolioCompanyFeaturedProps = {
  styles: Partial<HyamPrismicSlicePortfolioCompanyFeaturedStyles>;
  portfolio_companies: { portfolio_company: PortfolioCompanyDocument }[];
};

const RowPortfolioCompanyFeatured = ({
  styles,
  portfolio_companies,
}: RowPortfolioCompanyFeaturedProps) => {
  return (
    <div className={styles.container}>
      {portfolio_companies.map(({ portfolio_company }: any, itemKey: any) => {
        const { data: company } = portfolio_company;
        return (
          <div key={itemKey} className={styles.content_container}>
            <div className={styles.image_container}>
              <PrismicImage field={company.featured_image}></PrismicImage>
            </div>
            <div className="lg:col-span-3 lg:col-start-4 xl:col-span-5 xl:col-start-7">
              <h3 className="hyam-text-h3 mb-4">{company?.company_name}</h3>
              <p className="mb-2 lg:mb-6">{company?.company_abstract}</p>
              <HyamPrismicBadge
                label={company?.invested_in}
                styles={{ container_primary: "mr-4 mt-2" }}
              ></HyamPrismicBadge>
              <HyamPrismicPortfolioCompanyTags
                document={portfolio_company}
                tagsType="phase_tags"
                badgeProps={{ styles: { container_primary: "mr-4 mt-2" } }}
              />
              <HyamPrismicPortfolioCompanyTags
                document={portfolio_company}
                tagsType="industry_sector_tags"
                badgeProps={{ styles: { container_primary: "mr-4 mt-2" } }}
              />
              <div className="mt-4 lg:mt-6">
                <HyamPrismicButton>More</HyamPrismicButton>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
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
  if (slice.variation === "rows") {
    return (
      <RowPortfolioCompanyFeatured
        portfolio_companies={portfolio_companies}
        styles={styles}
      />
    );
  }
  return null;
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
