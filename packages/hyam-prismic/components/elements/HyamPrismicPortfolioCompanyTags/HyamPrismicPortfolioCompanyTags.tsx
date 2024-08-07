import { withConfigure } from "hyam-core/utils/withConfigure";
import { FilledContentRelationshipField, EmptyLinkField } from "@prismicio/types";
import _ from "lodash";
import {
  PortfolioCompanyDocument,
  PortfolioCompanyDocumentDataPhaseTagsItem,
  PortfolioCompanyPhaseTagDocument,
  PortfolioCompanyIndustrySectorTagDocument,
  PortfolioCompanyDocumentDataIndustrySectorTagsItem,
} from ".slicemachine/prismicio";
import { HyamPrismicBadge, HyamPrismicBadgeProps } from "hyam-prismic/components";
import { styles as moduleStyles, HyamPrismicPortfolioCompanyTagsStyles } from "./styles";
import { Simplify } from "@prismicio/types/dist/value/types";

export type HyamPrismicPortfolioCompanyTagsProps = {
  styles?: Partial<HyamPrismicPortfolioCompanyTagsStyles>;
  stylesReplace?: Partial<HyamPrismicPortfolioCompanyTagsStyles>;
  document?:
    | PortfolioCompanyDocument
    | EmptyLinkField<"Document">
    | FilledContentRelationshipField<"portfolio_company", string, unknown>;
  tagsType: "phase_tags" | "industry_sector_tags";
  badgeProps?: HyamPrismicBadgeProps;
};

export const getPortfolioCompanyPhaseBadges = (
  tags: PortfolioCompanyDocumentDataPhaseTagsItem[],
) => {
  const badges = _.compact(
    _.map(tags, (tag) => {
      const phase_tag = tag?.phase_tag as any as PortfolioCompanyPhaseTagDocument;
      return phase_tag?.data?.tag_label;
    }),
  );

  return _.isEmpty(badges) ? undefined : badges;
};

export const getPortfolioCompanyIndustrySectorBadges = (
  tags: PortfolioCompanyDocumentDataIndustrySectorTagsItem[],
) => {
  const badges = _.compact(
    _.map(tags, (tag) => {
      const phase_tag =
        tag?.industry_sector_tag as any as PortfolioCompanyIndustrySectorTagDocument;
      return phase_tag?.data?.tag_label;
    }),
  );

  return _.isEmpty(badges) ? undefined : badges;
};

const getBadges = (props: HyamPrismicPortfolioCompanyTagsProps) => {
  const { tagsType } = props;
  const document = props?.document as any as PortfolioCompanyDocument;

  switch (tagsType) {
    case "phase_tags":
      return getPortfolioCompanyPhaseBadges(document?.data?.phase_tags);
    case "industry_sector_tags":
      return getPortfolioCompanyIndustrySectorBadges(
        document?.data?.industry_sector_tags,
      );
    default:
      return undefined;
  }
};

export const checkExitLabel = (company: Simplify<PortfolioCompanyDocument["data"]>) => {
  return company?.phase_tags?.find(
    (tag) => (tag?.phase_tag as any)?.data?.tag_label == "Exit",
  );
};
const _HyamPrismicPortfolioCompanyTags = (
  props: HyamPrismicPortfolioCompanyTagsProps,
) => {
  const { badgeProps } = props;

  const styles = props.styles as HyamPrismicPortfolioCompanyTagsStyles;
  const badges = getBadges(props);

  if (!badges) return null;

  return (
    <div className={styles.container}>
      {_.map(badges, (badge, key) => (
        <HyamPrismicBadge key={key} label={badge} {...badgeProps} />
      ))}
    </div>
  );
};

export const HyamPrismicPortfolioCompanyTags = withConfigure<
  HyamPrismicPortfolioCompanyTagsProps,
  HyamPrismicPortfolioCompanyTagsStyles
>({
  componentName: "HyamPrismicPortfolioCompanyTags",
  Component: _HyamPrismicPortfolioCompanyTags,
  moduleStyles,
});
