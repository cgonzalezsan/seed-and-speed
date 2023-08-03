import { PortfolioCompanyFeaturedSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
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
  props: HyamPrismicSlicePortfolioCompanyFeaturedProps
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSlicePortfolioCompanyFeaturedStyles;

  console.log("___ HyamPrismicSlicePortfolioCompanyFeatured", slice);

  return (
    <div className={styles.container}>
      PortfolioCompanyFeatured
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
