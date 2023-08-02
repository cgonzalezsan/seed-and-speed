import _ from "lodash";
import { FooterDocument } from ".slicemachine/prismicio";
import {
  styles as moduleStyles,
  constants,
  HyamPrismicDocumentFooterStyles,
} from "./styles";
import { PrismicNextImage } from "@prismicio/next";
import {
  HyamPrismicRichText,
  renderSlicesToArray,
  HyamPrismicLink,
  HyamPrismicLangSwitchButton,
} from "hyam-prismic/components";
import { withConfigure } from "hyam-core/utils/withConfigure";

export type HyamPrismicDocumentFooterProps = {
  document: FooterDocument;
  styles?: Record<string, string>;
};

const _HyamPrismicDocumentFooter = ({
  document,
  ...props
}: HyamPrismicDocumentFooterProps) => {
  const styles = props.styles as HyamPrismicDocumentFooterStyles;

  if (!document?.data) return <div>HyamPrismicDocumentFooter: Missing data</div>;

  const { data } = document;
  const { slices } = data;

  return (
    <div className={styles.container}>
      <div className={styles.layout_container}>
        <div className={styles.top_container}>
          <div className={styles.brand_container}>
            <PrismicNextImage className={styles.brand_logo} field={data.logo} />
            <HyamPrismicRichText
              styles={{ all: styles.brand_description }}
              field={data.description}
            />
            <div className={styles.social_icons_container}>
              {_.map(
                data.social_media_links,
                ({ social_media_icon, social_media_link }, i) => (
                  <HyamPrismicLink key={i} field={social_media_link}>
                    <PrismicNextImage
                      className={styles.social_media_icon}
                      field={social_media_icon}
                      width={constants.social_media_icon_width}
                      height={constants.social_media_icon_width}
                    />
                  </HyamPrismicLink>
                ),
              )}
            </div>
          </div>
          <div className={styles.links_container}>
            {renderSlicesToArray({
              slices,
              styles: { all: { container: styles.link_col_container } },
            })}
          </div>
        </div>
        <div className={styles.bottom_container}>
          <HyamPrismicRichText
            styles={{ all: styles.copyright_information }}
            field={data.copyright_information}
          />
          <HyamPrismicLangSwitchButton
            styles={{
              container: styles.lang_switch_container,
              label: styles.lang_switch_label,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const HyamPrismicDocumentFooter = withConfigure<
  HyamPrismicDocumentFooterProps,
  HyamPrismicDocumentFooterStyles
>({
  componentName: "HyamPrismicDocumentFooter",
  Component: _HyamPrismicDocumentFooter,
  moduleStyles,
});
