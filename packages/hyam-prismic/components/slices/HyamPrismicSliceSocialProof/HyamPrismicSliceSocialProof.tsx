import _ from "lodash";
import { PrismicNextImage } from "@prismicio/next";
import { SocialProofSlice } from ".slicemachine/prismicio";
import {
  styles as moduleStyles,
  constants,
  HyamPrismicSliceSocialProofStyles,
} from "./styles";
import {
  HyamPrismicHeadlines,
  HyamPrismicHeadlinesStyles,
} from "hyam-prismic/components";
import { twMerge } from "hyam-core/utils/tailwindMerge";
import { withConfigure } from "hyam-core/utils/withConfigure";


export type HyamPrismicSliceSocialProofProps = {
  slice: SocialProofSlice;
  styles?: Partial<HyamPrismicSliceSocialProofStyles>;
  stylesReplace?: Partial<HyamPrismicSliceSocialProofStyles>;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};

const _HyamPrismicSliceSocialProof = (props: HyamPrismicSliceSocialProofProps) => {
  const {
    slice,
    headlinesStyles,
  } = props;
  const { items } = slice;
  const styles = props.styles as HyamPrismicSliceSocialProofStyles;

  return (
    <div className={styles.container}>
      <HyamPrismicHeadlines
        slice={slice}
        styles={{
          ...headlinesStyles,
          subheadline: twMerge(styles.subheadline, headlinesStyles?.subheadline),
        }}
      />
      <div className={styles.content_grid}>
        {_.map(items, (item) => {
          return (
            <div className={styles.item_container}>
              <div className={styles.item_icon}>
                <PrismicNextImage
                  width={constants.icon_width}
                  height={constants.icon_width}
                  field={item.icon}
                />
              </div>
              <h2 className={styles.item_headline}>{item.headline}</h2>
              <h5 className={styles.item_subheadline}>{item.subheadline}</h5>
              <div className={styles.item_description}>{item.description}</div>
            </div>
          );
        })}
      </div>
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
