import { ImageField, RichTextField, LinkField } from "@prismicio/types";
import { FormattedMessage } from "react-intl";
import { PrismicNextImage } from "@prismicio/next";
import { PortfolioCompanyDocument } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  HyamPrismicLink,
  HyamPrismicRichText,
  HyamPrismicButton,
} from "hyam-prismic/components";
import {
  styles as moduleStyles,
  constants,
  // animationProps as moduleAnimationProps,
  HyamPrismicDocumentPortfolioCompanyStyles,
} from "./styles";

type PrevNextPage = {
  url: string;
  uid: string;
  hero_image: ImageField;
  id: string;
  type: string;
  tags: string;
  lang: string;
  link_type: string;
  title: string;
};

export type HyamPrismicDocumentPortfolioCompanyProps = {
  document: PortfolioCompanyDocument;
  styles?: Partial<HyamPrismicDocumentPortfolioCompanyStyles>;
  stylesReplace?: Partial<HyamPrismicDocumentPortfolioCompanyStyles>;
  nextCompany?: PrevNextPage;
  prevCompany?: PrevNextPage;
};

const Hero = (props: HyamPrismicDocumentPortfolioCompanyProps) => {
  const styles = props.styles as HyamPrismicDocumentPortfolioCompanyStyles;
  const {
    document: { data },
  } = props;

  return (
    <div className={styles.hero_container}>
      <div className={styles.hero_image_container}>
        <PrismicNextImage className={styles.hero_image} field={data.hero_image} />
      </div>
      <div className={styles.hero_content_container}>
        <PrismicNextImage
          className={styles.hero_content_logo}
          field={data.company_logo}
        />
        <div className={styles.hero_content_founders}>
          <HyamPrismicRichText field={data.founders} />
        </div>
      </div>
    </div>
  );
};

type MetadataItemProps = {
  styles: HyamPrismicDocumentPortfolioCompanyStyles;
  titleId: string;
  richTextField?: RichTextField;
  link?: { field: LinkField; label: string };
};

const MetadataItem = ({ styles, titleId, richTextField, link }: MetadataItemProps) => {
  return (
    <div className={styles.body_metadata_item}>
      <p className={styles.body_metadata_item_title}>
        <FormattedMessage id={titleId} />
      </p>
      {richTextField && <HyamPrismicRichText field={richTextField} />}
      {link && <HyamPrismicButton field={link.field}>{link.label}</HyamPrismicButton>}
    </div>
  );
};

const Body = (props: HyamPrismicDocumentPortfolioCompanyProps) => {
  const styles = props.styles as HyamPrismicDocumentPortfolioCompanyStyles;
  const {
    document: { data },
  } = props;

  return (
    <div className={styles.body_container}>
      <div className={styles.body_description_container}>
        <h1 className={styles.body_title}>{data.company_name}</h1>
        <HyamPrismicRichText field={data.company_description} />
      </div>
      <div className={styles.body_metadata_container}>
        <MetadataItem
          styles={styles}
          titleId="portfolio_company_website"
          link={{
            field: data.website,
            label: data.website_button_label || "MISSING DATA",
          }}
        />
        <MetadataItem styles={styles} titleId="portfolio_company_year_founded" />
        <MetadataItem styles={styles} titleId="portfolio_company_invested_in" />
        <MetadataItem styles={styles} titleId="portfolio_company_phase" />
        <MetadataItem styles={styles} titleId="portfolio_company_sector" />
        <MetadataItem
          styles={styles}
          titleId="portfolio_company_co_investors"
          richTextField={data.co_investor}
        />
      </div>
    </div>
  );
};

// TODONEXT move to elements/PageNextPrevRow. rename *Company to *Page
const Nav = (props: HyamPrismicDocumentPortfolioCompanyProps) => {
  const styles = props.styles as HyamPrismicDocumentPortfolioCompanyStyles;
  const { nextCompany, prevCompany } = props;
  return (
    <div className={styles.nav_container}>
      <HyamPrismicLink className={styles.nav_prevnext} field={prevCompany}>
        <div className={styles.nav_prev_image_container}>
          <span className={styles.nav_prev_label_lg}>
            <FormattedMessage id="button_previous_label" />
          </span>
          <PrismicNextImage
            className={styles.nav_image}
            field={prevCompany?.hero_image}
            height={constants.navImageHeight}
          />
          <span className={styles.nav_prev_company_name_lg}>{nextCompany?.title}</span>
        </div>
        <div className={styles.nav_prev_text_container_xl}>
          <span className={styles.nav_prevnext_label_xl}>
            <FormattedMessage id="button_previous_label" />
          </span>
          <span className={styles.nav_prevnext_company_name}>{prevCompany?.title}</span>
        </div>
      </HyamPrismicLink>
      <HyamPrismicLink className={styles.nav_prevnext} field={nextCompany}>
        <div className={styles.nav_next_text_container_xl}>
          <span className={styles.nav_prevnext_label_xl}>
            <FormattedMessage id="button_next_label" />
          </span>
          <span className={styles.nav_prevnext_company_name}>{nextCompany?.title}</span>
        </div>
        <div className={styles.nav_next_image_container}>
          <span className={styles.nav_next_label_lg}>
            <FormattedMessage id="button_next_label" />
          </span>
          <PrismicNextImage
            className={styles.nav_image}
            field={prevCompany?.hero_image}
            height={constants.navImageHeight}
          />
          <span className={styles.nav_next_company_name_lg}>{nextCompany?.title}</span>
        </div>
      </HyamPrismicLink>
    </div>
  );
};

const _HyamPrismicDocumentPortfolioCompany = (
  props: HyamPrismicDocumentPortfolioCompanyProps,
) => {
  const styles = props.styles as HyamPrismicDocumentPortfolioCompanyStyles;

  return (
    <div className={styles.container}>
      <Hero {...props} />
      <Body {...props} />
      <Nav {...props} />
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
