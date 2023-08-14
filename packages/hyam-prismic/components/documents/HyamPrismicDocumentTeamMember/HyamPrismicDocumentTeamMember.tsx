import {
  TeamMemberDocument,
  TeamMemberDocumentDataSocialMediaLinksItem,
} from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import Twitter from "hyam-core/svg/twitter-16px.svg";
import Linkedin from "hyam-core/svg/linkedin-16px.svg";
import Globe from "hyam-core/svg/globe-24px.svg";

import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicDocumentTeamMemberStyles,
} from "./styles";
import {
  HyamPrismicBadge,
  HyamPrismicLink,
  HyamPrismicPageNavRow,
  HyamPrismicPageNavRowPage,
  HyamPrismicRichText,
} from "hyam-prismic/components";
import { RichText } from "root/slices";
import { PrismicImage, PrismicRichText } from "@prismicio/react";

export type HyamPrismicDocumentTeamMemberProps = {
  document: TeamMemberDocument;
  styles?: Partial<HyamPrismicDocumentTeamMemberStyles>;
  stylesReplace?: Partial<HyamPrismicDocumentTeamMemberStyles>;
  nextPage?: HyamPrismicPageNavRowPage;
  prevPage?: HyamPrismicPageNavRowPage;
};

const _HyamPrismicDocumentTeamMember = (props: HyamPrismicDocumentTeamMemberProps) => {
  const styles = props.styles as HyamPrismicDocumentTeamMemberStyles;
  console.log("___ slice data", props?.document?.data);
  if (!props?.document?.data) {
    return <p>Missing data: Team Member</p>;
  }
  const { data: person } = props?.document;
  return (
    <div className={styles.container}>
      <div className={styles.image_container}>
        <PrismicImage field={person?.profile_image} />
      </div>
      <div className={styles.text_container}>
        <h1 className={styles.headline}>
          {person?.first_name} {person?.last_name}
        </h1>
        <h5 className={styles.subheadline}>{person?.role}</h5>
        <div className={styles.quote_container}>
          <HyamPrismicRichText
            field={person?.quote}
            styles={{
              paragraph: styles.quote,
            }}
          />
        </div>
      </div>
      <div className={styles.content_container}>
        <div className={styles.description_container}>
          <HyamPrismicRichText
            field={person?.description}
            styles={{
              paragraph: styles.description,
            }}
          />
        </div>
        <h6 className={styles.tag_headline}>MY INVESTMENTS</h6>
        <div className={styles.company_name}>
          {person.portfolio_companies.map(({ company_name }) => {
            return <HyamPrismicBadge label={company_name}></HyamPrismicBadge>;
          })}
        </div>
      </div>
      <div className={styles.information_container}>
        <h6 className={styles.tag_headline}>FOLLOW ME ON</h6>
        <div className={styles.social_container}>
          {person.social_media_links.map(({ social_media_link, social_media_type }) => {
            let icon = selectIcon(social_media_type, styles);
            return (
              <HyamPrismicLink field={social_media_link} className={styles.social_link}>
                {icon}
              </HyamPrismicLink>
            );
          })}
        </div>
        <h6 className={styles.tag_headline}>LIKES TO TALK ABOUT</h6>
        <div className={styles.passions_container}>
          <HyamPrismicRichText
            field={person?.additional_information}
            styles={{
              paragraph: styles.passions,
            }}
          />
        </div>
      </div>
      <div className={styles.navigation}>
        <HyamPrismicPageNavRow
          prevPage={props.prevPage}
          nextPage={props.nextPage}
          styles={{
            image: styles.navigation_image,
          }}
        />
      </div>
    </div>
  );
};

const selectIcon = (
  social_media_type: TeamMemberDocumentDataSocialMediaLinksItem["social_media_type"],
  styles: HyamPrismicDocumentTeamMemberStyles,
) => {
  switch (social_media_type) {
    case "X":
      return <Twitter className={styles.icon}></Twitter>;

    case "LinkedIn":
      return <Linkedin className={styles.icon}></Linkedin>;

    default:
      //TODO: Add default Icon
      return <p>Icon</p>;
  }
};
export const HyamPrismicDocumentTeamMember = withConfigure<
  HyamPrismicDocumentTeamMemberProps,
  HyamPrismicDocumentTeamMemberStyles
>({
  componentName: "HyamPrismicDocumentTeamMember",
  Component: _HyamPrismicDocumentTeamMember,
  moduleStyles,
  // moduleAnimationProps,
});
