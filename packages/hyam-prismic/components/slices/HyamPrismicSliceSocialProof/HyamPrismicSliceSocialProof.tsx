import _ from "lodash";
import { PrismicNextImage } from "@prismicio/next";
import { SocialProofSlice } from ".slicemachine/prismicio";
import {
  styles as moduleStyles,
  constants,
  HyamPrismicSliceSocialProofStyles,
} from "./styles";
import { mergeStyles } from "hyam-core/utils";
import {
  HyamPrismicHeadlines,
  HyamPrismicHeadlinesStyles,
} from "hyam-prismic/components";
import { twMerge } from "hyam-core/utils/tailwindMerge";

type Defaults = {
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};
type ConfigureProps = {
  styles?: Partial<HyamPrismicSliceSocialProofStyles>;
  stylesReplace?: Partial<HyamPrismicSliceSocialProofStyles>;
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
    "HyamPrismicSliceSocialProof",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicSliceSocialProofProps = {
  slice: SocialProofSlice;
  styles?: Partial<HyamPrismicSliceSocialProofStyles>;
  stylesReplace?: Partial<HyamPrismicSliceSocialProofStyles>;
  headlinesStyles?: Partial<HyamPrismicHeadlinesStyles>;
};

export const HyamPrismicSliceSocialProof = (props: HyamPrismicSliceSocialProofProps) => {
  const {
    styles: propsStyles = {},
    slice,
    stylesReplace: propsStylesReplace = {},
    headlinesStyles = config.defaults.headlinesStyles,
  } = props;
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicSliceSocialProof",
  );
  const { items } = slice;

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

HyamPrismicSliceSocialProof.configure = configure;
