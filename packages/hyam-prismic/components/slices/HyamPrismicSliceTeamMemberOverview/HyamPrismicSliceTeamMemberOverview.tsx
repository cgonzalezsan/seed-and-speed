import { TeamMemberOverviewSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicSliceTeamMemberOverviewStyles,
} from "./styles";

export type HyamPrismicSliceTeamMemberOverviewProps = {
  slice: TeamMemberOverviewSlice;
  styles?: Partial<HyamPrismicSliceTeamMemberOverviewStyles>;
  stylesReplace?: Partial<HyamPrismicSliceTeamMemberOverviewStyles>;
};

const _HyamPrismicSliceTeamMemberOverview = (
  props: HyamPrismicSliceTeamMemberOverviewProps
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceTeamMemberOverviewStyles;

  console.log("___ HyamPrismicSliceTeamMemberOverview", slice);

  return (
    <div className={styles.container}>
      TeamMemberOverview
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
