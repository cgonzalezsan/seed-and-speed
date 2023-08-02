import { CallToActionSlice } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceCallToActionStyles } from "./styles";
import {
  HyamPrismicHeadlines,
  HyamPrismicButton,
  HyamPrismicButtonProps,
} from "hyam-prismic/components";
import { withConfigure } from "hyam-core/utils/withConfigure";

export type HyamPrismicSliceCallToActionProps = {
  slice: CallToActionSlice;
  styles?: Partial<HyamPrismicSliceCallToActionStyles>;
  stylesReplace?: Partial<HyamPrismicSliceCallToActionStyles>;
  headlinesLayout?: "Left" | "Center8Columns";
  buttonProps?: Partial<HyamPrismicButtonProps>;
};

const _HyamPrismicSliceCallToAction = (props: HyamPrismicSliceCallToActionProps) => {
  const { slice, headlinesLayout, buttonProps } = props;
  const styles = props.styles as HyamPrismicSliceCallToActionStyles;

  return (
    <div className={styles.container}>
      <HyamPrismicHeadlines
        layout={headlinesLayout}
        slice={slice}
        styles={{
          subheadline: styles.subheadline,
          headline_center: styles.headline,

          // NOTE: if we want to also customize headline_left, etc.
          // headline_left: styles.headline,
        }}
      />
      <div className={styles.button_container}>
        <HyamPrismicButton field={slice.primary.button_link} {...buttonProps}>
          {slice.primary.button_label}
        </HyamPrismicButton>
      </div>
      <div className={styles.email}>{slice.primary.email}</div>
    </div>
  );
};

export const HyamPrismicSliceCallToAction = withConfigure<
  HyamPrismicSliceCallToActionProps,
  HyamPrismicSliceCallToActionStyles
>({
  componentName: "HyamPrismicSliceCallToAction",
  Component: _HyamPrismicSliceCallToAction,
  moduleStyles,
});
