import _ from "lodash";
import {
  PortfolioCompanyFeaturedSlice,
  PortfolioCompanyDocument,
  PortfolioCompanyFeaturedSliceCarousel,
} from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  HyamPrismicBadge,
  HyamPrismicButton,
  HyamPrismicHeadlines,
  HyamPrismicPortfolioCompanyTags,
  HyamPrismicRichText,
} from "hyam-prismic/components";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSlicePortfolioCompanyFeaturedStyles,
} from "./styles";
import { PrismicImage, PrismicRichText } from "@prismicio/react";
import Carousel from "nuka-carousel";

export type HyamPrismicSlicePortfolioCompanyFeaturedProps = {
  slice: PortfolioCompanyFeaturedSlice;
  styles?: Partial<HyamPrismicSlicePortfolioCompanyFeaturedStyles>;
  stylesReplace?: Partial<HyamPrismicSlicePortfolioCompanyFeaturedStyles>;
};

type RowPortfolioCompanyFeaturedProps = {
  styles: Partial<HyamPrismicSlicePortfolioCompanyFeaturedStyles>;
  portfolio_companies: { portfolio_company: PortfolioCompanyDocument }[];
};

type CarouselPortfolioCompanyFeaturedProps = {
  styles: Partial<HyamPrismicSlicePortfolioCompanyFeaturedStyles>;
  portfolio_companies: { portfolio_company: PortfolioCompanyDocument }[];
  slice: PortfolioCompanyFeaturedSliceCarousel;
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
            <div className={styles.text_container}>
              <h3 className={styles.headline}>{company?.company_name}</h3>
              <p className={styles.subheadline}>{company?.company_abstract}</p>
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
              <div className={styles.button_container}>
                <HyamPrismicButton>More</HyamPrismicButton>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const CarouselPortfolioCompanyFeatured = ({
  styles,
  portfolio_companies,
  slice,
}: CarouselPortfolioCompanyFeaturedProps) => {
  return (
    <div className={styles.container_carousel}>
      <div className={styles.text_container_carousel}>
        <HyamPrismicRichText
          field={slice.primary.headline}
          styles={{ heading2: "mb-6 text-center md:text-left" }}
        />
        <HyamPrismicRichText
          field={slice.primary.subheadline}
          styles={{ heading5: "mb-6 text-center md:text-left" }}
        />
      </div>
      <div className="mx-auto w-fit md:mx-0">
        <HyamPrismicButton>{slice?.primary.button_label}</HyamPrismicButton>
      </div>
      <div className="hyam-layout-full-width">
        <Carousel cellAlign="center" slidesToShow={4}>
          <div className="h-[10rem] w-[10rem] bg-sky-500"></div>
          <div className="h-[10rem] w-[10rem] bg-sky-500"></div>
          <div className="h-[10rem] w-[10rem] bg-sky-500"></div>
          <div className="h-[10rem] w-[10rem] bg-sky-500"></div>
          <div className="h-[10rem] w-[10rem] bg-sky-500"></div>
          <div className="h-[10rem] w-[10rem] bg-sky-500"></div>
        </Carousel>
      </div>
      {portfolio_companies.map(({ portfolio_company }: any, itemKey: any) => {
        const { data: company } = portfolio_company;
        return (
          <>
            <div></div>
          </>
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
  return (
    <CarouselPortfolioCompanyFeatured
      portfolio_companies={portfolio_companies}
      styles={styles}
      slice={slice}
    />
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
