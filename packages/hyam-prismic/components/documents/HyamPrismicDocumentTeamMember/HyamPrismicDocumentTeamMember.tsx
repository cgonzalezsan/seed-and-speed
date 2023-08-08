import { TeamMemberDocument } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicDocumentTeamMemberStyles,
} from "./styles";

export type HyamPrismicDocumentTeamMemberProps = {
  document: TeamMemberDocument;
  styles?: Partial<HyamPrismicDocumentTeamMemberStyles>;
  stylesReplace?: Partial<HyamPrismicDocumentTeamMemberStyles>;
};

const _HyamPrismicDocumentTeamMember = (
  props: HyamPrismicDocumentTeamMemberProps
) => {
  const styles = props.styles as HyamPrismicDocumentTeamMemberStyles;

  console.log("___ HyamPrismicDocumentTeamMember", props);

  return (
    <div className={styles.container}>
      TeamMember
    </div>
  );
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
