import { TeamMemberOverviewSlice, TeamMemberDocument } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSliceTeamMemberOverviewStyles,
} from "./styles";
import { PrismicNextImage } from "@prismicio/next";
import { HyamPrismicLink } from "hyam-prismic/components/elements";

export type HyamPrismicSliceTeamMemberOverviewProps = {
  slice: TeamMemberOverviewSlice;
  styles?: Partial<HyamPrismicSliceTeamMemberOverviewStyles>;
  stylesReplace?: Partial<HyamPrismicSliceTeamMemberOverviewStyles>;
};

const _HyamPrismicSliceTeamMemberOverview = (
  props: HyamPrismicSliceTeamMemberOverviewProps,
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceTeamMemberOverviewStyles;

  const team_members: { team_member: TeamMemberDocument }[] = (
    slice?.primary?.sorting as any
  )?.data?.team_members;

  console.log("___ team_members", team_members);

  return (
    <div className={styles.container}>
      {/* {team_members.map(({ team_member: { data: member } }) => {
        return <p>{member.first_name}</p>;
      })} */}
      <div className="hyam-cols">
        {new Array(12).fill(0).map(() => {
          return (
            // Block
            <HyamPrismicLink
              href={team_members[0].team_member.url}
              className="group col-span-1 mb-6 even:translate-y-1/2 md:col-span-3 md:mb-20 xl:col-span-4 xl:even:translate-y-0 xl:[&:nth-child(3n+2)]:translate-y-1/3"
            >
              <div className="relative mb-4 aspect-hyam-34">
                <PrismicNextImage
                  className="h-full w-full"
                  field={team_members[0].team_member.data.profile_image}
                ></PrismicNextImage>
                <span className="absolute top-2 right-2 block w-fit cursor-pointer rounded-full border-[1px] border-hyam-black bg-hyam-primary-600 fill-current stroke-none p-2 transition group-hover:bg-hyam-black group-hover:fill-hyam-primary-600 md:top-4 md:right-4">
                  <svg
                    className="close fill-inherit"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="17"
                    viewBox="0 0 16 17"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_4384_1874)">
                      <path d="M7.2 0.984375H8.8V16.9944H7.2V0.984375Z" />
                      <path d="M16 8.18888V9.78988H0L8.74228e-08 8.18888H16Z" />
                    </g>
                    <defs>
                      <clipPath id="clip0_4384_1874">
                        <rect
                          width="16"
                          height="16.01"
                          fill="white"
                          transform="translate(0 0.984375)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
              </div>
              <div>
                <h5 className="hyam-text-h5 mb-1">Name Lastname</h5>
                <p className="hyam-text-body font-light">Role</p>
              </div>
            </HyamPrismicLink>
          );
        })}
      </div>
    </div>
  );
};

export const HyamPrismicSliceTeamMemberOverview = withConfigure<
  HyamPrismicSliceTeamMemberOverviewProps,
  HyamPrismicSliceTeamMemberOverviewStyles
>({
  componentName: "HyamPrismicSliceTeamMemberOverview",
  Component: _HyamPrismicSliceTeamMemberOverview,
  moduleStyles,
  // moduleAnimationProps,
});
