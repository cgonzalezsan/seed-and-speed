import _ from "lodash";
import { FooterLinkColumnSlice } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceFooterLinkColumnStyles } from "./styles";
import { HyamPrismicRichText, HyamPrismicLink } from "hyam-prismic/components";
import { withConfigure } from "hyam-core/utils/withConfigure";

export type HyamPrismicSliceFooterLinkColumnProps = {
  slice: FooterLinkColumnSlice;
  styles?: Partial<HyamPrismicSliceFooterLinkColumnStyles>;
  stylesReplace?: Partial<HyamPrismicSliceFooterLinkColumnStyles>;
};

const _HyamPrismicSliceFooterLinkColumn = (
  props: HyamPrismicSliceFooterLinkColumnProps,
) => {
  const { slice } = props;
  const { primary, items } = slice;
  const styles = props.styles as HyamPrismicSliceFooterLinkColumnStyles;

  return (
    <div className={styles.container}>
      <HyamPrismicRichText
        styles={{ all: styles.container }}
        field={primary.link_column_title}
      />
      <div className={styles.item_container}>
        {_.map(items, (item, i) => (
          <HyamPrismicLink className={styles.item_link} key={i} field={item.link}>
            {item.link_label}
          </HyamPrismicLink>
        ))}
      </div>
    </div>
  );
};

export const HyamPrismicSliceFooterLinkColumn = withConfigure<
  HyamPrismicSliceFooterLinkColumnProps,
  HyamPrismicSliceFooterLinkColumnStyles
>({
  componentName: "HyamPrismicSliceFooterLinkColumn",
  Component: _HyamPrismicSliceFooterLinkColumn,
  moduleStyles,
});
