import _ from "lodash";
import { FooterDocument } from ".slicemachine/prismicio";
import {
  styles as moduleStyles,
  constants,
  HyamPrismicFooterDocumentStyles,
} from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { PrismicNextImage } from "@prismicio/next";
import {
  HyamPrismicRichText,
  renderSlicesToArray,
  HyamPrismicLink,
  HyamPrismicLangSwitchButton,
} from "hyam-prismic/components";

type Defaults = {};
type ConfigureProps = {
  styles?: Partial<HyamPrismicFooterDocumentStyles>;
  stylesReplace?: Partial<HyamPrismicFooterDocumentStyles>;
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
    "HyamPrismicDocumentFooter",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicDocumentFooterProps = {
  document: FooterDocument;
  styles?: Record<string, string>;
};

export const HyamPrismicDocumentFooter = ({
  document,
  styles: propsStyles = {},
}: HyamPrismicDocumentFooterProps) => {
  const styles = mergeStyles(
    moduleStyles,
    propsStyles,
    config.styles,
    "HyamPrismicDocumentFooter",
  );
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

HyamPrismicDocumentFooter.configure = configure;
