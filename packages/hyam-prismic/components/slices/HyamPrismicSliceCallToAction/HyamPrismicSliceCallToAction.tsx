import { CallToActionSlice } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceCallToActionStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import {
  HyamPrismicHeadlines,
  HyamPrismicButton,
  HyamPrismicHeadlinesStyles,
} from "hyam-prismic/components";

type Defaults = {
  headlinesLayout?: "Left" | "Center8Columns";
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};
type ConfigureProps = {
  styles?: Partial<HyamPrismicSliceCallToActionStyles>;
  stylesReplace?: Partial<HyamPrismicSliceCallToActionStyles>;
  defaults?: Defaults;
};
const config = {
  styles: moduleStyles,
  defaults: {
    headlinesLayout: "Center8Columns",
    headlinesStyles: {},
  } as Defaults,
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
    "HyamPrismicSliceCallToAction",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicSliceCallToActionProps = {
  slice: CallToActionSlice;
  styles?: Partial<HyamPrismicSliceCallToActionStyles>;
  stylesReplace?: Partial<HyamPrismicSliceCallToActionStyles>;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
  headlinesLayout?: "Left" | "Center8Columns";
};

export const HyamPrismicSliceCallToAction = (
  props: HyamPrismicSliceCallToActionProps,
) => {
  const {
    styles: propsStyles = {},
    slice,
    stylesReplace: propsStylesReplace = {},
    headlinesStyles = config.defaults.headlinesStyles || {},
    headlinesLayout = config.defaults.headlinesLayout,
  } = props;
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicSliceCallToAction",
  );

  return (
    <div className={styles.container}>
      <HyamPrismicHeadlines
        layout={headlinesLayout}
        slice={slice}
        styles={mergeStyles(headlinesStyles, {
          subheadline: styles.subheadline,
        })}
      />
      <div className={styles.button_container}>
        <HyamPrismicButton field={slice.primary.button_link}>
          {slice.primary.button_label}
        </HyamPrismicButton>
      </div>
    <div className={"text-center mt-6"}>
      {slice.primary.email}
    </div>  
    </div>
  );
};

HyamPrismicSliceCallToAction.configure = configure;
