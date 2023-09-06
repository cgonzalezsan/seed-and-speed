import { withConfigure } from "hyam-core/utils/withConfigure";
import { ImageField } from "@prismicio/types";
import { FormattedMessage } from "react-intl";
import { PrismicNextImage } from "@prismicio/next";
import { HyamPrismicLink } from "hyam-prismic/components";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  HyamPrismicPageNavRowStyles,
  constants,
} from "./styles";

export type HyamPrismicPageNavRowPage = {
  url: string;
  uid: string;
  image: ImageField;
  id: string;
  type: string;
  tags: string[];
  lang: string;
  link_type: string;
  title: string;
  role: string;
};

export type HyamPrismicPageNavRowProps = {
  styles?: Partial<HyamPrismicPageNavRowStyles>;
  stylesReplace?: Partial<HyamPrismicPageNavRowStyles>;
  prevPage?: HyamPrismicPageNavRowPage;
  nextPage?: HyamPrismicPageNavRowPage;
};

const _HyamPrismicPageNavRow = (props: HyamPrismicPageNavRowProps) => {
  const styles = props.styles as HyamPrismicPageNavRowStyles;
  const { prevPage, nextPage } = props;

  return (
    <div className={styles.container}>
      <HyamPrismicLink className={styles.prevnext} field={prevPage}>
        <div className={styles.prev_image_container}>
          <span className={styles.prev_label_lg}>
            <FormattedMessage id="button_previous_label" />
          </span>
          <PrismicNextImage
            className={styles.image}
            field={prevPage?.image}
            height={constants.navImageHeight}
          />
          <span>
            <span className={styles.prev_company_name_lg}>{prevPage?.title}</span>
            <span className={styles.role_lg}>{prevPage?.role}</span>
          </span>
        </div>
        <div className={styles.prev_text_container_xl}>
          <span className={styles.prevnext_label_xl}>
            <FormattedMessage id="button_previous_label" />
          </span>
          <span>
            <span className={styles.prevnext_company_name}>{prevPage?.title}</span>
            <span className={styles.role}>{prevPage?.role}</span>
          </span>
        </div>
      </HyamPrismicLink>
      <HyamPrismicLink className={styles.prevnext} field={nextPage}>
        <div className={styles.next_text_container_xl}>
          <span className={styles.prevnext_label_xl}>
            <FormattedMessage id="button_next_label" />
          </span>
          <span>
            <span className={styles.prevnext_company_name}>{nextPage?.title}</span>
            <span className={styles.role}>{nextPage?.role}</span>
          </span>
        </div>
        <div className={styles.next_image_container}>
          <span className={styles.next_label_lg}>
            <FormattedMessage id="button_next_label" />
          </span>
          <PrismicNextImage
            className={styles.image}
            field={nextPage?.image}
            height={constants.navImageHeight}
          />
          <span>
            <span className={styles.next_company_name_lg}>{nextPage?.title}</span>
            <span className={styles.role_lg}>{nextPage?.role}</span>
          </span>
        </div>
      </HyamPrismicLink>
    </div>
  );
};

export const HyamPrismicPageNavRow = withConfigure<
  HyamPrismicPageNavRowProps,
  HyamPrismicPageNavRowStyles
>({
  componentName: "HyamPrismicPageNavRow",
  Component: _HyamPrismicPageNavRow,
  moduleStyles,
  // moduleAnimationProps,
});
