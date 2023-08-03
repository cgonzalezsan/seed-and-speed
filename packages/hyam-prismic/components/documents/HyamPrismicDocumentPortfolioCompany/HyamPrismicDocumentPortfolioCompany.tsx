import { PortfolioCompanyDocument } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicDocumentPortfolioCompanyStyles,
} from "./styles";

export type HyamPrismicDocumentPortfolioCompanyProps = {
  document: PortfolioCompanyDocument;
  styles?: Partial<HyamPrismicDocumentPortfolioCompanyStyles>;
  stylesReplace?: Partial<HyamPrismicDocumentPortfolioCompanyStyles>;
};

const _HyamPrismicDocumentPortfolioCompany = (
  props: HyamPrismicDocumentPortfolioCompanyProps,
) => {
  const styles = props.styles as HyamPrismicDocumentPortfolioCompanyStyles;

  console.log("___ HyamPrismicDocumentPortfolioCompany", props);

  return (
    <div className={styles.container}>
      <pre>{JSON.stringify(props.document, null, 2)}</pre>
      PortfolioCompany
    </div>
  );
};

export const HyamPrismicDocumentPortfolioCompany = withConfigure<
  HyamPrismicDocumentPortfolioCompanyProps,
  HyamPrismicDocumentPortfolioCompanyStyles
>({
  componentName: "HyamPrismicDocumentPortfolioCompany",
  Component: _HyamPrismicDocumentPortfolioCompany,
  moduleStyles,
  // moduleAnimationProps,
});
