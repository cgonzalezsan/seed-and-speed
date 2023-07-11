import { EmbedSlice } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { styles as moduleStyles, HyamPrismicSliceEmbedStyles } from "./styles";

export type HyamPrismicSliceEmbedProps = {
  slice: EmbedSlice;
  styles?: Partial<HyamPrismicSliceEmbedStyles>;
  stylesReplace?: Partial<HyamPrismicSliceEmbedStyles>;
};

const _HyamPrismicSliceEmbed = (props: HyamPrismicSliceEmbedProps) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceEmbedStyles;

  const embed_html = slice?.primary?.embed_html;

  if (!embed_html) return <div>HyamPrismicSliceEmbed: Missing data</div>;

  return (
    <div className={styles.container} dangerouslySetInnerHTML={{ __html: embed_html }} />
  );
};

export const HyamPrismicSliceEmbed = withConfigure<
  HyamPrismicSliceEmbedProps,
  HyamPrismicSliceEmbedStyles
>({
  componentName: "HyamPrismicSliceEmbed",
  Component: _HyamPrismicSliceEmbed,
  moduleStyles,
});
