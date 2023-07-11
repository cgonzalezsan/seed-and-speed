import _ from "lodash";
import { FooterSimpleDocument } from ".slicemachine/prismicio";
import { styles as moduleStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { PrismicNextImage } from "@prismicio/next";
import { HyamPrismicRichText, HyamPrismicLink } from "hyam-prismic/components";

export type HyamPrismicDocumentFooterSimpleProps = {
  document: FooterSimpleDocument;
  styles?: Record<string, string>;
};

export const HyamPrismicDocumentFooterSimple = ({
  document,
  styles: propsStyles = {},
}: HyamPrismicDocumentFooterSimpleProps) => {
  const styles = mergeStyles(moduleStyles, propsStyles);
  const { data } = document;

  return (
    <div className={styles.container}>
      <PrismicNextImage className={styles.logo} field={data.logo} />
      <div className={styles.description_container}>
        <HyamPrismicRichText
          styles={{ all: styles.description }}
          field={data.description}
        />
      </div>
      <div className={styles.links_grid}>
        <div className={styles.links_container}>
          {_.map(data.links, ({ link, link_label }, i) => (
            <HyamPrismicLink className={styles.link} key={i} field={link}>
              {link_label}
            </HyamPrismicLink>
          ))}
        </div>
      </div>
      <HyamPrismicRichText
        styles={{ all: styles.copyright_information }}
        field={data.copyright_information}
      />
    </div>
  );
};
