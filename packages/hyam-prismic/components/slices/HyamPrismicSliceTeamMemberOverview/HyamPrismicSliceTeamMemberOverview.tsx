import { TeamMemberOverviewSlice, TeamMemberDocument } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSliceTeamMemberOverviewStyles,
} from "./styles";
import { PrismicNextImage } from "@prismicio/next";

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
            <div className="col-span-1 mb-6 even:translate-y-1/2 md:col-span-3 md:mb-20 xl:col-span-4 xl:even:translate-y-0 xl:[&:nth-child(3n+2)]:translate-y-1/3">
              {/* Block */}
              <div className="mb-4 aspect-hyam-34">
                <PrismicNextImage
                  className="h-full w-full"
                  field={team_members[0].team_member.data.profile_image}
                ></PrismicNextImage>
              </div>
              <div>
                <h5 className="hyam-text-h5 mb-1">Name Lastname</h5>
                <p className="hyam-text-body font-light">Role</p>
              </div>
            </div>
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
