import { TeamMemberDocument } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicDocumentTeamMemberStyles,
} from "./styles";
import {
  HyamPrismicPageNavRow,
  HyamPrismicPageNavRowPage,
} from "hyam-prismic/components";

export type HyamPrismicDocumentTeamMemberProps = {
  document: TeamMemberDocument;
  styles?: Partial<HyamPrismicDocumentTeamMemberStyles>;
  stylesReplace?: Partial<HyamPrismicDocumentTeamMemberStyles>;
  nextPage?: HyamPrismicPageNavRowPage;
  prevPage?: HyamPrismicPageNavRowPage;
};

const _HyamPrismicDocumentTeamMember = (props: HyamPrismicDocumentTeamMemberProps) => {
  const styles = props.styles as HyamPrismicDocumentTeamMemberStyles;

  console.log("___ HyamPrismicDocumentTeamMember", props);

  return (
    <div className={styles.container}>
      <HyamPrismicPageNavRow
        prevPage={props.prevPage}
        nextPage={props.nextPage}
        styles={{
          image: "!aspect-hyam-34",
        }}
      />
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
