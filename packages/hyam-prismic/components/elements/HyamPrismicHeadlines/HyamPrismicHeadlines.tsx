// import cn from "classnames";
import { mergeStyles } from "hyam-core/utils";
import { styles as moduleStyles, HyamPrismicHeadlinesStyles } from "./styles";
import { HyamPrismicRichText } from "hyam-prismic/components";
import { textIsEmpty } from "hyam-prismic/utils/richText";
import { classNamesWithMerge as cn } from "hyam-core/utils/tailwindMerge";

type Defaults = {};
type ConfigureProps = {
  styles?: Partial<HyamPrismicHeadlinesStyles>;
  stylesReplace?: Partial<HyamPrismicHeadlinesStyles>;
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
    "HyamPrismicHeadlines",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicHeadlinesProps = {
  styles?: Partial<HyamPrismicHeadlinesStyles>;
  stylesReplace?: Partial<HyamPrismicHeadlinesStyles>;
  layout?: "Center8Columns" | "Left";
  slice: {
    primary: {
      eyebrow_headline: string | null;
      headline: any; // TODO any
      subheadline: any; // TODO any
    };
  };
};

export const HyamPrismicHeadlines = (props: HyamPrismicHeadlinesProps) => {
  const {
    styles: propsStyles = {},
    stylesReplace: propsStylesReplace = {},
    slice,
    layout = "Center8Columns",
  } = props;
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicHeadlines",
  );

  const styles_headlines_container = {
    Center8Columns: styles.headlines_container_center,
    Left: styles.headlines_container_left,
  }[layout];

  const styles_headline = {
    Center8Columns: styles.headline_center,
    Left: styles.headline_left,
  }[layout];

  const styles_subheadline = cn(
    styles.subheadline,
    {
      Center8Columns: styles.subheadline_center,
      Left: styles.subheadline_left,
    }[layout],
  );

  const styles_headline_container = cn(
    styles.headline_container,
    {
      Center8Columns: styles.headline_container_center,
      Left: styles.headline_container_left,
    }[layout],
  );

  const styles_eyebrow_headline = cn(
    styles.eyebrow_headline,
    {
      Center8Columns: styles.eyebrow_headline_center,
      Left: styles.eyebrow_headline_left,
    }[layout],
  );

  if (
    textIsEmpty(slice?.primary?.eyebrow_headline) &&
    textIsEmpty(slice?.primary?.headline) &&
    textIsEmpty(slice?.primary?.subheadline)
  ) {
    console.log("___ all fields are empty", JSON.stringify(slice?.primary, null, 2));
    return null;
  }

  return (
    <div className={styles_headlines_container}>
      {slice?.primary?.eyebrow_headline && (
        <h2 className={styles_eyebrow_headline}>{slice.primary.eyebrow_headline}</h2>
      )}
      {slice?.primary?.headline && (
        <div className={styles_headline_container}>
          <HyamPrismicRichText
            styles={{ all: styles_headline }}
            field={slice.primary.headline}
          />
        </div>
      )}
      {slice?.primary?.subheadline && (
        <HyamPrismicRichText
          styles={{ all: styles_subheadline }}
          field={slice.primary.subheadline}
        />
      )}
    </div>
  );
};

HyamPrismicHeadlines.configure = configure;
