import _ from "lodash";
import { FooterLinkColumnSlice } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceFooterLinkColumnStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { HyamPrismicRichText, HyamPrismicLink } from "hyam-prismic/components";

type Defaults = {};
type ConfigureProps = {
  styles?: Partial<HyamPrismicSliceFooterLinkColumnStyles>;
  stylesReplace?: Partial<HyamPrismicSliceFooterLinkColumnStyles>;
  defaults?: Defaults;
};
const config = {
  styles: moduleStyles,
  defaults: {} as Defaults,
};
const configure = ({
  styles = {},
  stylesReplace = {},
  defaults = {},
}: ConfigureProps) => {
  config.styles = mergeStyles(
    moduleStyles,
    styles,
    stylesReplace,
    "HyamPrismicSliceFooterLinkColumn",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicSliceFooterLinkColumnProps = {
  slice: FooterLinkColumnSlice;
  styles?: Partial<HyamPrismicSliceFooterLinkColumnStyles>;
  stylesReplace?: Partial<HyamPrismicSliceFooterLinkColumnStyles>;
};

export const HyamPrismicSliceFooterLinkColumn = (
  props: HyamPrismicSliceFooterLinkColumnProps,
) => {
  const {
    styles: propsStyles = {},
    slice,
    stylesReplace: propsStylesReplace = {},
  } = props;
  const { primary, items } = slice;
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicSliceFooterLinkColumn",
  );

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

HyamPrismicSliceFooterLinkColumn.configure = configure;
