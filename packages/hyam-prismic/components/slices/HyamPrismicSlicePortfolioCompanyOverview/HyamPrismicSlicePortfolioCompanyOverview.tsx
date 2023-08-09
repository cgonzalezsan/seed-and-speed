import _ from "lodash";
import {
  PortfolioCompanyOverviewSlice,
  PortfolioCompanyDocument,
} from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSlicePortfolioCompanyOverviewStyles,
} from "./styles";
import {
  HyamPrismicButton,
  HyamPrismicPortfolioCompanyTags,
  HyamPrismicBadge,
} from "hyam-prismic/components";
import { PrismicImage } from "@prismicio/react";

export type HyamPrismicSlicePortfolioCompanyOverviewProps = {
  slice: PortfolioCompanyOverviewSlice;
  styles?: Partial<HyamPrismicSlicePortfolioCompanyOverviewStyles>;
  stylesReplace?: Partial<HyamPrismicSlicePortfolioCompanyOverviewStyles>;
};

const _HyamPrismicSlicePortfolioCompanyOverview = (
  props: HyamPrismicSlicePortfolioCompanyOverviewProps,
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSlicePortfolioCompanyOverviewStyles;

  const portfolio_companies: { portfolio_company: PortfolioCompanyDocument }[] = (
    slice?.primary?.sorting as any
  )?.data?.portfolio_companies;

  console.log("___ portfolio_company_overview", props);

  if (_.isEmpty(portfolio_companies))
    return <div>PortfolioCompanyOverview: Missing Data</div>;

  console.log("___ portfolio_companies", portfolio_companies);
  console.log("___ slice", slice);

  return (
    <div className={styles.container}>
      {portfolio_companies.map(({ portfolio_company }) => {
        const { data: company } = portfolio_company;

        return (
          <>
            <div className={styles.company_container}>
              <div className={styles.image_container}>
                <PrismicImage
                  field={company.company_logo}
                  className={styles.image}
                ></PrismicImage>
              </div>
              <div className={styles.info_container}>
                <p className={styles.subheadline}>{company.company_one_liner}</p>
                <HyamPrismicBadge
                  styles={{ container_primary: styles.badges }}
                  label={company.invested_in}
                />
                <HyamPrismicPortfolioCompanyTags
                  document={portfolio_company}
                  tagsType="phase_tags"
                  badgeProps={{ styles: { container_primary: styles.badges } }}
                />
                <HyamPrismicPortfolioCompanyTags
                  document={portfolio_company}
                  tagsType="industry_sector_tags"
                  badgeProps={{ styles: { container_primary: styles.badges } }}
                />
              </div>
              <div className={styles.button_container}>
                <HyamPrismicButton>More</HyamPrismicButton>
              </div>
            </div>
          </>
        );
      })}
    </div>
  );
};

export const HyamPrismicSlicePortfolioCompanyOverview = withConfigure<
  HyamPrismicSlicePortfolioCompanyOverviewProps,
  HyamPrismicSlicePortfolioCompanyOverviewStyles
>({
  componentName: "HyamPrismicSlicePortfolioCompanyOverview",
  Component: _HyamPrismicSlicePortfolioCompanyOverview,
  moduleStyles,
  // moduleAnimationProps,
});
2;
