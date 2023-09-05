import _ from "lodash";
import { RichTextField, LinkField } from "@prismicio/types";
import { FormattedMessage } from "react-intl";
import { PrismicNextImage } from "@prismicio/next";
import { PortfolioCompanyDocument } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  HyamPrismicRichText,
  HyamPrismicButton,
  HyamPrismicPageNavRow,
  HyamPrismicPageNavRowPage,
  HyamPrismicBadge,
  getPortfolioCompanyPhaseBadges,
  getPortfolioCompanyIndustrySectorBadges,
  HyamPrismicImage,
} from "hyam-prismic/components";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicDocumentPortfolioCompanyStyles,
} from "./styles";
import { MotionP, MotionDiv, MotionH1 } from "hyam-core/components";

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
        <HyamPrismicImage
          className={styles?.hero_image}
          field={data?.hero_image}
          sizesByBreakpoint={{
            sm: 1,
            lg: 1,
            xl: 0.25,
          }}
        />
      </div>
      <div className={styles?.hero_content_container}>
        <PrismicNextImage
          className={styles?.hero_content_logo}
          field={data?.company_logo}
        />
        <MotionDiv className={styles?.hero_content_founders}>
          {data?.founders?.length >= 1 && (data as any)?.founders[0]?.text != "" ? (
            <>
              <MotionP className={styles?.hero_content_founders_label}>
                <FormattedMessage id="portfolio_company_founders" />
              </MotionP>
              <HyamPrismicRichText
                field={data?.founders}
                styles={{
                  paragraph: styles.hero_content_founders_paragraph,
                }}
              />
            </>
          ) : null}
        </MotionDiv>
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
    <MotionDiv className={styles.body_metadata_item}>
      <MotionP className={styles.body_metadata_item_title}>
        <FormattedMessage id={titleId} />
      </MotionP>
      {richTextField && (
        <HyamPrismicRichText
          field={richTextField}
          styles={{
            paragraph: styles.body_metadata_item_paragraph,
          }}
        />
      )}
      {link && <HyamPrismicButton field={link?.field}>{link?.label}</HyamPrismicButton>}
      {badges?.[0] && (
        <div className={styles.body_metadata_badges}>
          {_.map(badges, (badge, key) => (
            <HyamPrismicBadge key={key} label={badge} />
          ))}
        </div>
      )}
    </MotionDiv>
  );
};

const Body = (props: HyamPrismicDocumentPortfolioCompanyProps) => {
  const styles = props.styles as HyamPrismicDocumentPortfolioCompanyStyles;
  const {
    document: { data },
  } = props;
  //console.log("___data", data.industry_sector_tags);
  return (
    <div className={styles.body_container}>
      <div className={styles.body_description_container}>
        <MotionH1 className={styles.body_title}>{data?.company_name}</MotionH1>
        <HyamPrismicRichText
          field={data?.company_description}
          styles={{
            paragraph: styles.body_description_paragraph,
          }}
        />
      </div>
      <MotionDiv className={styles.body_metadata_container}>
        {data?.website && data?.website_button_label && (
          <MetadataItem
            styles={styles}
            titleId="portfolio_company_website"
            link={{
              field: data?.website,
              label: data?.website_button_label || "MISSING DATA",
            }}
          />
        )}
        {data?.year_founded != null && (
          <MetadataItem
            styles={styles}
            titleId="portfolio_company_year_founded"
            badges={[data?.year_founded]}
          />
        )}
        {data?.invested_in != null && (
          <MetadataItem
            styles={styles}
            titleId="portfolio_company_invested_in"
            badges={[data?.invested_in]}
          />
        )}
        {data?.phase_tags?.length >= 1 && (
          <MetadataItem
            styles={styles}
            titleId="portfolio_company_phase"
            badges={getPortfolioCompanyPhaseBadges(data?.phase_tags)}
          />
        )}
        {data?.industry_sector_tags?.length >= 1 && (
          <MetadataItem
            styles={styles}
            titleId="portfolio_company_sector"
            badges={getPortfolioCompanyIndustrySectorBadges(data?.industry_sector_tags)}
          />
        )}
        {/* https://community.prismic.io/t/how-to-tell-if-a-richtextblock-field-is-empty/2711/2 */}
        {data?.co_investor?.length >= 1 && (data as any)?.co_investor[0]?.text != "" ? (
          <MetadataItem
            styles={styles}
            titleId="portfolio_company_co_investors"
            richTextField={data?.co_investor}
          />
        ) : null}
      </MotionDiv>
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
      <MotionDiv>
        <HyamPrismicPageNavRow prevPage={props.prevPage} nextPage={props.nextPage} />
      </MotionDiv>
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
