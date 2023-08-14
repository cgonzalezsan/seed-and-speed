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
      <div
        className="hyam-layout-full-width full  mb-10 aspect-hyam-34 xl:left-0 xl:col-span-5 xl:ml-0 xl:mb-24 xl:w-full
      xl:-translate-x-0"
      >
        <PrismicImage field={person?.profile_image} />
      </div>
      <div className="xl:col-span-5 xl:col-start-7">
        <h1 className="hyam-text-h1 mb-10 xl:mb-4">
          {person?.first_name} {person?.last_name}
        </h1>
        <h5 className="hyam-text-h5 mb-12 xl:mb-19">{person?.role}</h5>
        <div className="mb-16">
          <HyamPrismicRichText
            field={person?.quote}
            styles={{
              paragraph:
                " font-light text-[1.375rem] leading-[2.25rem] italic border-l-hyam-primary-600 border-l-8 -translate-x-2 md:translate-x-0 pl-5",
            }}
          />
        </div>
      </div>
      <div className="xl:col-span-6 xl:col-start-2">
        <div className="mb-16  xl:mb-12">
          <HyamPrismicRichText
            field={person?.description}
            styles={{
              paragraph: "hyam-text-h5 font-light",
            }}
          />
        </div>
        <h6 className="hyam-text-body mb-4 font-bold">MY INVESTMENTS</h6>
        <div className="xl:hyam-w-cols-5 mb-6 flex flex-wrap gap-2 xl:mb-32">
          {person.portfolio_companies.map(({ company_name }) => {
            return <HyamPrismicBadge label={company_name}></HyamPrismicBadge>;
          })}
        </div>
      </div>
      <div className="xl:col-span-2 xl:col-start-10">
        <h6 className="hyam-text-body mb-4 font-bold">FOLLOW ME ON</h6>
        <div className="mb-6 flex flex-wrap gap-2 ">
          {person.social_media_links.map(({ social_media_link, social_media_type }) => {
            let icon = selectIcon(social_media_type);
            return (
              <HyamPrismicLink
                field={social_media_link}
                className="h-fit w-fit rounded-full border-[1px] border-hyam-black bg-hyam-primary-600 fill-current p-2 transition hover:bg-hyam-black hover:text-hyam-primary-600"
              >
                {icon}
              </HyamPrismicLink>
            );
          })}
        </div>
        <h6 className="hyam-text-body mb-4 font-bold">LIKES TO TALK ABOUT</h6>
        <div className="mb-16">
          <HyamPrismicRichText
            field={person?.additional_information}
            styles={{
              paragraph: "hyam-text-body mb-1 text-hyam-gray-700",
            }}
          />
        </div>
      </div>
      <div className="col-span-full">
        <HyamPrismicPageNavRow
          prevPage={props.prevPage}
          nextPage={props.nextPage}
          styles={{
            image: "!aspect-hyam-34 lg:!w-40 w-32",
          }}
        />
      </div>
    </div>
  );
};

const selectIcon = (
  social_media_type: TeamMemberDocumentDataSocialMediaLinksItem["social_media_type"],
) => {
  switch (social_media_type) {
    case "X":
      return <Twitter className={"h-4 w-4"}></Twitter>;

    case "LinkedIn":
      return <Linkedin className={"h-4 w-4"}></Linkedin>;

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
