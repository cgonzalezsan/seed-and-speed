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
import { PrismicNextImage } from "@prismicio/next";
import { useBreakpoint } from "hyam-core/hooks/useBreakpoint";
import { useWindowSize } from "usehooks-ts";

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
  const { width: windowWidth } = useWindowSize();
  let number_of_company;
  if (windowWidth <= 640) {
    number_of_company = 1.1;
  } else if (windowWidth > 640 && windowWidth <= 1024) {
    number_of_company = 1.7;
  } else if (windowWidth > 1024 && windowWidth <= 1280) {
    number_of_company = 2.1;
  } else {
    number_of_company = 3.1;
  }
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
      {/* Carousel */}
      <div className=" z-50 mt-8">
        <Carousel
          cellAlign="left"
          slidesToShow={number_of_company}
          cellSpacing={16}
          style={{ overflow: "visible" }}
          defaultControlsConfig={{
            nextButtonClassName: "hidden",
            prevButtonClassName: "hidden",
          }}
          renderBottomLeftControls={(props) => (
            <button
              className="absolute -bottom-19  z-50 hidden rounded-full border-[1px] border-hyam-black bg-hyam-primary-600 p-2 md:block"
              onClick={() => props.previousSlide()}
            >
              <svg
                className="h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M2 8.0026H14M4.66667 10.6693L2 8.0026L4.66667 10.6693ZM2 8.0026L4.66667 5.33594L2 8.0026Z"
                  stroke="#111111"
                />
              </svg>
            </button>
          )}
          renderBottomRightControls={(props) => (
            <button
              className="absolute -bottom-19 z-50 hidden -translate-x-full rounded-full border-[1px] border-hyam-black bg-hyam-primary-600 p-2 md:block"
              onClick={() => props.nextSlide()}
            >
              <svg
                className="h-4 w-4 rotate-180"
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M2 8.0026H14M4.66667 10.6693L2 8.0026L4.66667 10.6693ZM2 8.0026L4.66667 5.33594L2 8.0026Z"
                  stroke="#111111"
                />
              </svg>
            </button>
          )}
        >
          {portfolio_companies.map(({ portfolio_company }) => {
            return <CardCompany portfolio_company={portfolio_company} />;
          })}
        </Carousel>
      </div>
    </div>
  );
};

const CardCompany = ({ portfolio_company }: any) => {
  const { data: company } = portfolio_company;
  return (
    <div className="relative aspect-hyam-34 w-auto ">
      <div className="absolute top-0 z-10 h-1/3 w-full bg-gradient-to-b from-hyam-black/40 "></div>
      <div className="absolute bottom-0 z-10 h-1/5 w-full bg-gradient-to-t from-hyam-black "></div>
      <div className="absolute top-0 z-10 h-full w-full bg-black/20 "></div>
      <div className="h-full w-full">
        <PrismicNextImage
          field={company.featured_image}
          className="h-full w-full"
        ></PrismicNextImage>
      </div>
      <div className="absolute left-6 top-6 z-20 ">
        <HyamPrismicBadge
          label={company.invested_in}
          styles={{
            container_primary: "mr-2 mt-2 border-hyam-white",
            label_primary: "text-hyam-white",
          }}
        ></HyamPrismicBadge>
        <HyamPrismicPortfolioCompanyTags
          document={portfolio_company}
          tagsType="phase_tags"
          badgeProps={{
            styles: {
              container_primary: "mr-2 mt-2 border-hyam-white",
              label_primary: "text-hyam-white",
            },
          }}
        />
      </div>
      <div className="absolute bottom-6 left-6 z-20">
        <HyamPrismicButton>More</HyamPrismicButton>
      </div>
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
