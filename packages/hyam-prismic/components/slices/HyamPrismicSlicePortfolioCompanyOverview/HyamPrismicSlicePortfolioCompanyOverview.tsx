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
import {
  HyamPrismicButton,
  HyamPrismicPortfolioCompanyTags,
  HyamPrismicBadge,
} from "hyam-prismic/components";
import { checkExitLabel } from "hyam-prismic/components/elements/HyamPrismicPortfolioCompanyTags";

import { PrismicImage } from "@prismicio/react";
import { MotionDiv, MotionP } from "hyam-core/components";
import React from "react";
import { FormattedMessage } from "react-intl";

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
  return (
    <div className={styles.container}>
      {portfolio_companies.map(({ portfolio_company }, index) => {
        // console.log("___ portfolio", portfolio_company);
        const { data: company } = portfolio_company;
        //React.Fragment is used because it is not possible to add a key
        //props using this syntax <></>
        let Exited = checkExitLabel(company);

        return (
          <React.Fragment key={index}>
            <MotionDiv className={styles.company_container}>
              <MotionDiv className={styles.image_container}>
                <PrismicImage
                  field={company?.company_logo}
                  className={styles.image}
                ></PrismicImage>
              </MotionDiv>
              <div className={styles.info_container}>
                <MotionP className={styles.subheadline}>
                  {company?.company_one_liner}
                </MotionP>
                <MotionDiv>
                  <HyamPrismicBadge
                    styles={{ container_primary: styles.badges }}
                    label={company?.invested_in}
                  />
                  <HyamPrismicPortfolioCompanyTags
                    document={portfolio_company}
                    tagsType="phase_tags"
                    badgeProps={{ styles: { container_primary: styles.badges } }}
                  />
                  <HyamPrismicPortfolioCompanyTags
                    document={portfolio_company}
                    tagsType="industry_sector_tags"
                    badgeProps={{ styles: { container_primary: styles.badges } }}
                  />
                </MotionDiv>
              </div>
              <MotionDiv className={styles.button_container}>
                <HyamPrismicButton href={portfolio_company?.url}>
                  <FormattedMessage id="button_more"></FormattedMessage>
                </HyamPrismicButton>
              </MotionDiv>
              {Exited && <div className={styles.exit}>EXIT</div>}
            </MotionDiv>
          </React.Fragment>
        );
      })}
    </div>
  );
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
2;
