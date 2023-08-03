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

  return <div className={styles.container}>PortfolioCompanyOverview</div>;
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
