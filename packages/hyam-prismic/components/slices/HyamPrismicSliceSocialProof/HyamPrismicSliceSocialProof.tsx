import _ from "lodash";
import { PrismicNextImage } from "@prismicio/next";
import { SocialProofSlice } from ".slicemachine/prismicio";
import {
  styles as moduleStyles,
  constants,
  HyamPrismicSliceSocialProofStyles,
} from "./styles";
import {
  HyamPrismicButton,
  HyamPrismicHeadlines,
  HyamPrismicHeadlinesStyles,
} from "hyam-prismic/components";
import { twMerge } from "hyam-core/utils/tailwindMerge";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { MotionDiv, MotionH2, MotionH5, MotionP } from "hyam-core/components";

export type HyamPrismicSliceSocialProofProps = {
  slice: SocialProofSlice;
  styles?: Partial<HyamPrismicSliceSocialProofStyles>;
  stylesReplace?: Partial<HyamPrismicSliceSocialProofStyles>;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};

const _HyamPrismicSliceSocialProof = (props: HyamPrismicSliceSocialProofProps) => {
  const { slice, headlinesStyles } = props;
  const { items } = slice;
  const styles = props.styles as HyamPrismicSliceSocialProofStyles;

  const { variation } = slice;

  const styles_item_container = {
    default: styles.item_container,
    secondary: styles.item_container_secondary,
  }[variation];

  const styles_subheadline = {
    default: styles.subheadline,
    secondary: styles.subheadline_secondary,
  }[variation];

  const styles_item_headline = {
    default: styles.item_headline,
    secondary: styles.item_headline_secondary,
  }[variation];

  const styles_item_subheadline = {
    default: styles.item_subheadline,
    secondary: styles.item_subheadline_secondary,
  }[variation];

  return (
    <div className={styles.container}>
      <HyamPrismicHeadlines
        slice={slice}
        styles={{
          ...headlinesStyles,
          subheadline: twMerge(headlinesStyles?.subheadline, styles_subheadline),
        }}
      />
      <div className={styles.content_grid}>
        {_.map(items, (item, index) => {
          return (
            <MotionDiv key={index} className={styles_item_container}>
              <div className={styles.item_icon}>
                <PrismicNextImage
                  width={constants.icon_width}
                  height={constants.icon_width}
                  field={item.icon}
                />
              </div>
              <MotionH2 className={styles_item_headline}>{item.headline}</MotionH2>
              <MotionH5 className={styles_item_subheadline}>{item.subheadline}</MotionH5>
              <MotionP className={styles.item_description}>{item.description}</MotionP>
            </MotionDiv>
          );
        })}
      </div>
      {slice.primary.button_label && (
        <div className={styles.button_container}>
          <HyamPrismicButton field={slice.primary.button_link}>
            {slice.primary.button_label}
          </HyamPrismicButton>
        </div>
      )}
    </div>
  );
};

export const HyamPrismicSliceSocialProof = withConfigure<
  HyamPrismicSliceSocialProofProps,
  HyamPrismicSliceSocialProofStyles
>({
  componentName: "HyamPrismicSliceSocialProof",
  Component: _HyamPrismicSliceSocialProof,
  moduleStyles,
});
