import { RichTextSlice } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceRichTextStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { HyamPrismicRichText } from "hyam-prismic/components";

type Defaults = {};
type ConfigureProps = {
  styles?: Partial<HyamPrismicSliceRichTextStyles>;
  stylesReplace?: Partial<HyamPrismicSliceRichTextStyles>;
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
    "HyamPrismicSliceRichText",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicSliceRichTextProps = {
  slice: RichTextSlice;
  styles?: Partial<HyamPrismicSliceRichTextStyles>;
  stylesReplace?: Partial<HyamPrismicSliceRichTextStyles>;
};

export const HyamPrismicSliceRichText = (props: HyamPrismicSliceRichTextProps) => {
  const {
    styles: propsStyles = {},
    slice,
    stylesReplace: propsStylesReplace = {},
  } = props;
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicSliceRichText",
  );

  return (
    <div className={styles.container}>
      <div className={styles.content_container}>
        <HyamPrismicRichText field={slice.primary.content} styles={styles} />
      </div>
    </div>
  );
};

HyamPrismicSliceRichText.configure = configure;
