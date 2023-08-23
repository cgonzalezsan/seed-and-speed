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
  HyamPrismicImage,
  HyamPrismicPortfolioCompanyTags,
  HyamPrismicRichText,
} from "hyam-prismic/components";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSlicePortfolioCompanyFeaturedStyles,
  styles,
} from "./styles";
import Carousel from "nuka-carousel";
import { PrismicNextImage } from "@prismicio/next";
import { useWindowSize } from "usehooks-ts";
import { MotionDiv, MotionH3, MotionP } from "hyam-core/components";
import cn from "classnames";
import { FormattedMessage } from "react-intl";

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

// This function return the number of company that the carousel
// display based on the window size
const numberToDisplay = (windowWidth: number) => {
  if (windowWidth <= 640) {
    return 1.1;
  } else if (windowWidth > 640 && windowWidth <= 1024) {
    return 1.7;
  } else if (windowWidth > 1024 && windowWidth <= 1280) {
    return 2.1;
  } else {
    return 3.1;
  }
};

//https://formidable.com/open-source/nuka-carousel/api
const carouselOptions: any = {
  cellAlign: "left",
  cellSpacing: 0,
  className: "[&_.slide]:mr-2 md:[&_.slide]:mr-6",
  style: { overflow: "visible" },
  defaultControlsConfig: {
    pagingDotsClassName: "hidden",
    nextButtonClassName: "hidden",
    prevButtonClassName: "hidden",
  },
  renderBottomLeftControls: (props: any) => (
    <button className={styles.carousel_left_button} onClick={() => props.previousSlide()}>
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
          stroke="currentColor"
        />
      </svg>
    </button>
  ),
  renderBottomRightControls: (props: any) => (
    <button className={styles.carousel_right_button} onClick={() => props.nextSlide()}>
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
          stroke="currentColor"
        />
      </svg>
    </button>
  ),
};

const RowPortfolioCompanyFeatured = ({
  styles,
  portfolio_companies,
}: RowPortfolioCompanyFeaturedProps) => {
  return (
    <div className={styles.container}>
      {portfolio_companies.map(({ portfolio_company }, itemKey) => {
        const { data: company } = portfolio_company;
        return (
          <MotionDiv key={itemKey} className={styles.content_container}>
            <div className={styles.image_container}>
              <HyamPrismicImage
                field={company?.featured_image}
                sizesByBreakpoint={{
                  sm: 1,
                  lg: 0.75,
                  xl: 0.33,
                }}
              ></HyamPrismicImage>
            </div>
            <div className={styles.text_container}>
              <MotionH3 className={styles.headline}>{company?.company_name}</MotionH3>
              <MotionP className={styles.subheadline}>
                {company?.company_abstract}
              </MotionP>
              <MotionDiv>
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
              </MotionDiv>
              <MotionDiv className={styles.button_container}>
                <HyamPrismicButton href={portfolio_company.url}>
                  <FormattedMessage id="button_more"></FormattedMessage>
                </HyamPrismicButton>
              </MotionDiv>
            </div>
          </MotionDiv>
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

  let number_of_company = numberToDisplay(windowWidth);
  const hideCarouselButtons =
    portfolio_companies.length < 4 ? "[&_.button-carousel]:hidden" : null;
  return (
    <div className={cn(styles.carousel_container_slice, hideCarouselButtons)}>
      <div className={styles.carousel_text_container}>
        <HyamPrismicRichText
          field={slice.primary.headline}
          styles={{ heading2: styles.carousel_heading }}
        />
        <HyamPrismicRichText
          field={slice.primary.subheadline}
          styles={{ heading5: styles.carousel_subheading }}
        />
      </div>
      <div className={styles.carousel_cta_desktop}>
        <HyamPrismicButton field={slice?.primary.button_link}>
          {slice?.primary.button_label}
        </HyamPrismicButton>
      </div>
      {/* Carousel */}
      <div className={styles.carousel_container}>
        <Carousel slidesToShow={number_of_company} {...carouselOptions}>
          {portfolio_companies.map(({ portfolio_company }, index) => {
            return <CardCompany key={index} portfolio_company={portfolio_company} />;
          })}
        </Carousel>
      </div>
      <div className={styles.carousel_cta_mobile}>
        <HyamPrismicButton field={slice?.primary.button_link}>
          {slice?.primary.button_label}
        </HyamPrismicButton>
      </div>
    </div>
  );
};

const CardCompany = ({
  portfolio_company,
}: {
  portfolio_company: PortfolioCompanyDocument;
}) => {
  const { data: company } = portfolio_company;
  //console.log("___ comp", portfolio_company);
  return (
    <div className={styles.carousel_company_container}>
      <div className={styles.carousel_top_gradient}></div>
      <div className={styles.carousel_bottom_gradient}></div>
      <div className={styles.carousel_overlay}></div>
      <div className={styles.carousel_image_container}>
        <HyamPrismicImage
          field={company?.featured_image}
          className={styles.carousel_image}
          sizesByBreakpoint={{
            sm: 0.75,
            lg: 0.33,
            xl: 0.25,
          }}
        ></HyamPrismicImage>
      </div>
      <div className={styles.carousel_badges_container}>
        <HyamPrismicBadge
          label={company?.invested_in}
          styles={{
            container_primary: styles.carousel_badges,
            label_primary: styles.carousel_badges_text,
          }}
        ></HyamPrismicBadge>
        <HyamPrismicPortfolioCompanyTags
          document={portfolio_company}
          tagsType="phase_tags"
          badgeProps={{
            styles: {
              container_primary: styles.carousel_badges,
              label_primary: styles.carousel_badges_text,
            },
          }}
        />
      </div>
      <div className={styles.carousel_company_button}>
        <HyamPrismicButton href={portfolio_company.url}>
          <FormattedMessage id="button_more"></FormattedMessage>
        </HyamPrismicButton>
      </div>
    </div>
  );
};

const _HyamPrismicSlicePortfolioCompanyFeatured = (
  props: HyamPrismicSlicePortfolioCompanyFeaturedProps,
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSlicePortfolioCompanyFeaturedStyles;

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
