import { RichTextSlice } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceRichTextStyles } from "./styles";
import { HyamPrismicRichText } from "hyam-prismic/components";
import { withConfigure } from "hyam-core/utils/withConfigure";

export type HyamPrismicSliceRichTextProps = {
  slice: RichTextSlice;
  styles?: Partial<HyamPrismicSliceRichTextStyles>;
  stylesReplace?: Partial<HyamPrismicSliceRichTextStyles>;
};

export const _HyamPrismicSliceRichText = (props: HyamPrismicSliceRichTextProps) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceRichTextStyles;

  return (
    <div className={styles.container}>
      <div className={styles.content_container}>
        <HyamPrismicRichText field={slice.primary.content} styles={styles} />
      </div>
    </div>
  );
};

export const HyamPrismicSliceRichText = withConfigure<
  HyamPrismicSliceRichTextProps,
  HyamPrismicSliceRichTextStyles
>({
  componentName: "HyamPrismicSliceRichText",
  Component: _HyamPrismicSliceRichText,
  moduleStyles,
});
