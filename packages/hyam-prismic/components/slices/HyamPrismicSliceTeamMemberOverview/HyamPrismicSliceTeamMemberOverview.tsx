import { TeamMemberOverviewSlice, TeamMemberDocument } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  HyamPrismicSliceTeamMemberOverviewStyles,
} from "./styles";
import { HyamPrismicImage, HyamPrismicLink } from "hyam-prismic/components";
import { HyamGridZigZag } from "hyam-core/components";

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

  return (
    <div className={styles.container}>
      <HyamGridZigZag
        items={team_members.map(({ team_member }, index) => (
          <TeamCard
            key={index}
            team_member={team_member}
            member={team_member.data}
            styles={styles}
          />
        ))}
      />
    </div>
  );
};

const TeamCard = ({
  team_member,
  member,
  styles,
}: {
  team_member: TeamMemberDocument;
  member: TeamMemberDocument["data"];
  styles: HyamPrismicSliceTeamMemberOverviewStyles;
}) => {
  return (
    <HyamPrismicLink href={team_member?.url}>
      <div className={styles?.image_container}>
        <HyamPrismicImage
          className={styles?.image}
          field={member?.profile_image}
          sizesByBreakpoint={{
            sm: 0.5,
            lg: 0.5,
            xl: 0.7,
          }}
        ></HyamPrismicImage>
        <span className={styles.button}>
          <svg
            className="close fill-inherit"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="17"
            viewBox="0 0 16 17"
            fill="none"
          >
            <g>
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
        <h5 className={styles.name}>
          {member?.first_name} {member?.last_name}
        </h5>
        <p className={styles.role}>{member?.role}</p>
      </div>
    </HyamPrismicLink>
  );
};

export const HyamPrismicSliceTeamMemberOverview = withConfigure<
  HyamPrismicSliceTeamMemberOverviewProps,
  HyamPrismicSliceTeamMemberOverviewStyles
>({
  componentName: "HyamPrismicSliceTeamMemberOverview",
  Component: _HyamPrismicSliceTeamMemberOverview,
  moduleStyles,
});
