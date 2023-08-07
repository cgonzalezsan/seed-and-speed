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
import { HyamPrismicButton } from "hyam-prismic/components/elements";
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

  if (_.isEmpty(portfolio_companies))
    return <div>PortfolioCompanyOverview: Missing Data</div>;

  console.log("___ portfolio_companies", portfolio_companies);
  console.log("___ slice", slice);
  // console.log("___ company", portfolio_companies[0]);
  return (
    <div className={styles.container}>
      {portfolio_companies.map(({ portfolio_company: { data: company } }: any) => {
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
                {/* Tags should be here */}
              </div>
              <HyamPrismicButton>More</HyamPrismicButton>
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
