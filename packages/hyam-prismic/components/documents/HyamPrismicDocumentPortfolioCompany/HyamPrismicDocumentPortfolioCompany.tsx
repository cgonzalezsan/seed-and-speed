import { ImageField } from "@prismicio/types";
import { FormattedMessage } from "react-intl";
import { PrismicNextImage } from "@prismicio/next";
import { PortfolioCompanyDocument } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { HyamPrismicLink } from "hyam-prismic/components/elements";
import {
  styles as moduleStyles,
  constants,
  // animationProps as moduleAnimationProps,
  HyamPrismicDocumentPortfolioCompanyStyles,
} from "./styles";

type PrevNextCompany = {
  url: string;
  uid: string;
  hero_image: ImageField;
  id: string;
  type: string;
  tags: string;
  lang: string;
  link_type: string;
};

export type HyamPrismicDocumentPortfolioCompanyProps = {
  document: PortfolioCompanyDocument;
  styles?: Partial<HyamPrismicDocumentPortfolioCompanyStyles>;
  stylesReplace?: Partial<HyamPrismicDocumentPortfolioCompanyStyles>;
  nextCompany?: PrevNextCompany;
  prevCompany?: PrevNextCompany;
};

const _HyamPrismicDocumentPortfolioCompany = (
  props: HyamPrismicDocumentPortfolioCompanyProps,
) => {
  const styles = props.styles as HyamPrismicDocumentPortfolioCompanyStyles;
  const { nextCompany, prevCompany } = props;

  console.log("___ HyamPrismicDocumentPortfolioCompany", props);

  return (
    <div className={styles.container}>
      <div className={styles.nav_container}>
        <HyamPrismicLink className={styles.nav_prev} field={prevCompany}>
          <FormattedMessage id="button_previous_label" />
          <PrismicNextImage
            field={prevCompany?.hero_image}
            height={constants.navImageHeight}
          />
        </HyamPrismicLink>
        <HyamPrismicLink className={styles.nav_next} field={nextCompany}>
          <FormattedMessage id="button_next_label" />
          <PrismicNextImage
            field={prevCompany?.hero_image}
            height={constants.navImageHeight}
          />
        </HyamPrismicLink>
      </div>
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
