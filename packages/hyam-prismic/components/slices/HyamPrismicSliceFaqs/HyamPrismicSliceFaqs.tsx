import { useState } from "react";
import cn from "classnames";
import _ from "lodash";
import { FaqsSlice, FaqsSliceSplit, FaqsSliceWithImage } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceFaqsStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { HyamPrismicHeadlines, HyamPrismicButton } from "hyam-prismic/components";
import { PrismicNextImage } from "@prismicio/next";
import ChevronDown from "hyam-core/svg/chevron-down-16px.svg";

type Defaults = {};
type ConfigureProps = {
  styles?: Partial<HyamPrismicSliceFaqsStyles>;
  stylesReplace?: Partial<HyamPrismicSliceFaqsStyles>;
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
    "HyamPrismicSliceFaqs",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicSliceFaqsProps = {
  slice: FaqsSlice;
  styles?: Partial<HyamPrismicSliceFaqsStyles>;
  stylesReplace?: Partial<HyamPrismicSliceFaqsStyles>;
};

type FaqsSplitProps = {
  slice: FaqsSliceSplit;
  styles: HyamPrismicSliceFaqsStyles;
};

const FaqsSplit = (props: FaqsSplitProps) => {
  const { slice, styles } = props;

  return (
    <div className={styles.left_container}>
      <HyamPrismicHeadlines
        slice={slice}
        layout="Left"
        styles={{
          subheadline: styles.subheadline,
        }}
      />
      {slice?.primary?.button_link && (
        <HyamPrismicButton field={slice.primary.button_link}>
          {slice.primary.button_label}
        </HyamPrismicButton>
      )}
    </div>
  );
};

type FaqsWithImageProps = {
  slice: FaqsSliceWithImage;
  styles: HyamPrismicSliceFaqsStyles;
};

const FaqsWithImage = (props: FaqsWithImageProps) => {
  const { slice, styles } = props;

  return (
    <div className={styles.left_container}>
      <div className={styles.left_image_container}>
        <PrismicNextImage field={slice.primary.image} />
      </div>
    </div>
  );
};

export const HyamPrismicSliceFaqs = ({
  slice,
  styles: propsStyles = {},
  stylesReplace: propsStylesReplace = {},
  ...props
}: HyamPrismicSliceFaqsProps) => {
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicSliceFaqs",
  );
  const { items } = slice;

  // TODO move Accordion out of here
  const Accordion = () => {
    const [current, setCurrent] = useState(-1);

    const handleAccordion = (i: number) => {
      i == current ? setCurrent(-1) : setCurrent(i);
    };

    return (
      <div className={styles.right_container}>
        {_.map(items, (item, index) => {
          return (
            <div className={styles.item_container} onClick={() => handleAccordion(index)}>
              <div className={styles.item_heading}>
                <h6 className={styles.item_question}>{item.question}</h6>
                <div className={cn(styles.chevron, { [styles.flip]: index === current })}>
                  <ChevronDown />
                </div>
              </div>
              <div
                className={`${
                  current == index
                    ? `${styles.item_answer_open}`
                    : `${styles.item_answer}`
                }`}
              >
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <>
      {slice.variation === "withImage" ? (
        <div className={styles.container}>
          <div className={styles.headlines_container}>
            <HyamPrismicHeadlines
              slice={slice}
              layout="Left"
              styles={{
                subheadline: styles.subheadline,
              }}
            />
          </div>
          <div className={styles.image_container}>
            <FaqsWithImage
              {...props}
              styles={styles}
              slice={slice as FaqsSliceWithImage}
            />
            <Accordion />
          </div>
        </div>
      ) : (
        <div className={styles.split_container}>
          <FaqsSplit {...props} styles={styles} slice={slice as FaqsSliceSplit} />
          <Accordion />
        </div>
      )}
    </>
  );
};

HyamPrismicSliceFaqs.configure = configure;
