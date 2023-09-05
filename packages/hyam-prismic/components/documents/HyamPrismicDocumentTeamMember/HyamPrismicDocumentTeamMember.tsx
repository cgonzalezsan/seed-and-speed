import {
  RichTextSlice,
  TeamMemberDocument,
  TeamMemberDocumentDataSocialMediaLinksItem,
} from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import Twitter from "hyam-core/svg/twitter-16px.svg";
import Linkedin from "hyam-core/svg/linkedin-16px.svg";

import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicDocumentTeamMemberStyles,
} from "./styles";
import {
  HyamPrismicBadge,
  HyamPrismicImage,
  HyamPrismicLink,
  HyamPrismicPageNavRow,
  HyamPrismicPageNavRowPage,
  HyamPrismicRichText,
} from "hyam-prismic/components";
import { MotionDiv, MotionH1, MotionH5, MotionH6 } from "hyam-core/components";
import { FormattedMessage } from "react-intl";
import { RichTextField } from "@prismicio/types";

export type HyamPrismicDocumentTeamMemberProps = {
  document: TeamMemberDocument;
  styles?: Partial<HyamPrismicDocumentTeamMemberStyles>;
  stylesReplace?: Partial<HyamPrismicDocumentTeamMemberStyles>;
  nextPage?: HyamPrismicPageNavRowPage;
  prevPage?: HyamPrismicPageNavRowPage;
};

const _HyamPrismicDocumentTeamMember = (props: HyamPrismicDocumentTeamMemberProps) => {
  const styles = props.styles as HyamPrismicDocumentTeamMemberStyles;
  //console.log("___ page", props.nextPage);
  if (!props?.document?.data) {
    return <p>Missing data: Team Member</p>;
  }
  const { data: person } = props?.document;
  console.log("___data", (person as any)?.focuses[0]?.text);
  return (
    <div className={styles.container}>
      <MotionDiv className={styles.image_container}>
        <HyamPrismicImage
          field={person?.profile_image}
          sizesByBreakpoint={{
            sm: 1,
            lg: 1,
            xl: 1,
          }}
        />
      </MotionDiv>
      <div className={styles.text_container}>
        <MotionH1 className={styles.headline}>
          {person?.first_name} {person?.last_name}
        </MotionH1>
        <MotionH5 className={styles.subheadline}>{person?.role}</MotionH5>
        <MotionDiv className={styles.quote_container}>
          <HyamPrismicRichText
            field={person?.quote}
            styles={{
              paragraph: styles.quote,
            }}
          />
        </MotionDiv>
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
        {/* Portfolio companies */}
        {person?.portfolio_companies && person.portfolio_companies?.length > 0 ? (
          <>
            <MotionH6 className={styles.tag_headline}>
              <FormattedMessage id="team_member_portfolio_companies"></FormattedMessage>
            </MotionH6>
            <MotionDiv className={styles.company_name}>
              {person.portfolio_companies.map(({ company_name, company_link }, index) => {
                return (
                  <HyamPrismicLink key={index} field={company_link}>
                    <HyamPrismicBadge label={company_name}></HyamPrismicBadge>
                  </HyamPrismicLink>
                );
              })}
            </MotionDiv>
          </>
        ) : null}
      </div>
      <div className={styles.information_container}>
        {/* Focuses */}
        {/* https://community.prismic.io/t/how-to-tell-if-a-richtextblock-field-is-empty/2711/2 */}
        {person?.focuses?.length >= 1 && (person as any)?.focuses[0].text != "" ? (
          <>
            <MotionH6 className={styles.tag_headline}>
              <FormattedMessage id="team_member_focuses"></FormattedMessage>
            </MotionH6>
            <MotionDiv className={styles.focuses_container}>
              <HyamPrismicRichText
                field={person?.focuses}
                styles={{
                  paragraph: styles.passions,
                }}
              />
            </MotionDiv>
          </>
        ) : null}

        {/* Social Media */}
        {person?.social_media_links && person.social_media_links?.length > 0 ? (
          <>
            <MotionH6 className={styles.tag_headline}>
              <FormattedMessage id="team_member_social_media_links"></FormattedMessage>
            </MotionH6>
            <MotionDiv className={styles.social_container}>
              {person?.social_media_links.map(
                ({ social_media_link, social_media_type }, index) => {
                  let icon = selectIcon(social_media_type, styles);
                  return (
                    <HyamPrismicLink
                      key={index}
                      field={social_media_link}
                      className={styles.social_link}
                    >
                      {icon}
                    </HyamPrismicLink>
                  );
                },
              )}
            </MotionDiv>
          </>
        ) : null}

        {/* Additional Information */}

        {person?.additional_information?.length >= 1 &&
        (person as any)?.additional_information[0].text != "" ? (
          <>
            <MotionH6 className={styles.tag_headline}>
              <FormattedMessage id="team_member_additional_information"></FormattedMessage>
            </MotionH6>
            <MotionDiv className={styles.passions_container}>
              <HyamPrismicRichText
                field={person?.additional_information}
                styles={{
                  paragraph: styles.passions,
                }}
              />
            </MotionDiv>
          </>
        ) : null}
      </div>
      {/* Navigation */}
      <MotionDiv className={styles.navigation}>
        <HyamPrismicPageNavRow
          prevPage={props.prevPage}
          nextPage={props.nextPage}
          styles={{
            image: styles.navigation_image,
          }}
        />
      </MotionDiv>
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
      return <p>Missing Icon Type in Primsic</p>;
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
