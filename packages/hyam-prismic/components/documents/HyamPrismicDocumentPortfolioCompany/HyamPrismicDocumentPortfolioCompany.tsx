import _ from "lodash";
import { RichTextField, LinkField } from "@prismicio/types";
import { FormattedMessage } from "react-intl";
import { PrismicNextImage } from "@prismicio/next";
import {
  PortfolioCompanyDocument,
  PortfolioCompanyPhaseTagDocument,
  PortfolioCompanyIndustrySectorTagDocument,
} from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  HyamPrismicRichText,
  HyamPrismicButton,
  HyamPrismicPageNavRow,
  HyamPrismicPageNavRowPage,
  HyamPrismicBadge,
} from "hyam-prismic/components";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicDocumentPortfolioCompanyStyles,
} from "./styles";

export type HyamPrismicDocumentPortfolioCompanyProps = {
  document: PortfolioCompanyDocument;
  styles?: Partial<HyamPrismicDocumentPortfolioCompanyStyles>;
  stylesReplace?: Partial<HyamPrismicDocumentPortfolioCompanyStyles>;
  nextPage?: HyamPrismicPageNavRowPage;
  prevPage?: HyamPrismicPageNavRowPage;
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
          <p className={styles.hero_content_founders_label}>
            <FormattedMessage id="portfolio_company_founders" />
          </p>
          <HyamPrismicRichText
            field={data.founders}
            styles={{
              paragraph: styles.hero_content_founders_paragraph,
            }}
          />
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
  badges?: (string | number | null)[];
};

const MetadataItem = ({
  styles,
  titleId,
  richTextField,
  link,
  badges,
}: MetadataItemProps) => {
  return (
    <div className={styles.body_metadata_item}>
      <p className={styles.body_metadata_item_title}>
        <FormattedMessage id={titleId} />
      </p>
      {richTextField && (
        <HyamPrismicRichText
          field={richTextField}
          styles={{
            paragraph: styles.body_metadata_item_paragraph,
          }}
        />
      )}
      {link && <HyamPrismicButton field={link.field}>{link.label}</HyamPrismicButton>}
      {badges?.[0] && (
        <div className={styles.body_metadata_badges}>
          {_.map(badges, (badge, key) => (
            <HyamPrismicBadge key={key} label={badge} />
          ))}
        </div>
      )}
    </div>
  );
};

const getPhaseBadges = (tags: { phase_tag: PortfolioCompanyPhaseTagDocument }[]) =>
  _.map(tags, (tag) => tag?.phase_tag?.data?.tag_label || "MISSING DATA");

const getIndustrySectorBadges = (
  tags: { industry_sector_tag: PortfolioCompanyIndustrySectorTagDocument }[],
) => _.map(tags, (tag) => tag?.industry_sector_tag?.data?.tag_label || "MISSING DATA");

const Body = (props: HyamPrismicDocumentPortfolioCompanyProps) => {
  const styles = props.styles as HyamPrismicDocumentPortfolioCompanyStyles;
  const {
    document: { data },
  } = props;

  return (
    <div className={styles.body_container}>
      <div className={styles.body_description_container}>
        <h1 className={styles.body_title}>{data.company_name}</h1>
        <HyamPrismicRichText
          field={data.company_description}
          styles={{
            paragraph: styles.body_description_paragraph,
          }}
        />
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
        <MetadataItem
          styles={styles}
          titleId="portfolio_company_year_founded"
          badges={[data.year_founded]}
        />
        <MetadataItem
          styles={styles}
          titleId="portfolio_company_invested_in"
          badges={[data.invested_in]}
        />
        <MetadataItem
          styles={styles}
          titleId="portfolio_company_phase"
          badges={getPhaseBadges(data.phase_tags as any)}
        />
        <MetadataItem
          styles={styles}
          titleId="portfolio_company_sector"
          badges={getIndustrySectorBadges(data.industry_sector_tags as any)}
        />
        <MetadataItem
          styles={styles}
          titleId="portfolio_company_co_investors"
          richTextField={data.co_investor}
        />
      </div>
    </div>
  );
};

const _HyamPrismicDocumentPortfolioCompany = (
  props: HyamPrismicDocumentPortfolioCompanyProps,
) => {
  const styles = props.styles as HyamPrismicDocumentPortfolioCompanyStyles;

  if (!props?.document?.data)
    return <div>HyamPrismicDocumentPortfolioCompany: Missing data</div>;

  return (
    <div className={styles.container}>
      <Hero {...props} />
      <Body {...props} />
      <HyamPrismicPageNavRow prevPage={props.prevPage} nextPage={props.nextPage} />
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
