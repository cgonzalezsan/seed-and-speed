import { PrismicRichText, PrismicLink } from "@prismicio/react";
import { RichTextField } from "@prismicio/types";
import { PrismicNextImage } from "@prismicio/next";
import { mergeStyles } from "hyam-core/utils";
import { styles as moduleStyles } from "./styles";
import { twMerge } from "hyam-core/utils/tailwindMerge";

export type HyamPrismicRichTextProps = {
  field: RichTextField;
  styles?: {
    paragraph?: string;
    heading1?: string;
    heading2?: string;
    heading3?: string;
    heading4?: string;
    heading5?: string;
    heading6?: string;
    listItem?: string;
    all?: string;
    container?: string;
  };
};

export const HyamPrismicRichText = ({
  field,
  styles: propsStyles = {},
}: HyamPrismicRichTextProps) => {
  const styles = mergeStyles(moduleStyles, propsStyles);

  return (
    <PrismicRichText
      field={field}
      components={{
        paragraph: ({ children }) => (
          <p className={twMerge(styles.paragraph, styles.all)}>{children}</p>
        ),
        heading1: ({ children }) => (
          <h1 className={twMerge(styles.heading1, styles.all)}>{children}</h1>
        ),
        heading2: ({ children }) => (
          <h2 className={twMerge(styles.heading2, styles.all)}>{children}</h2>
        ),
        heading3: ({ children }) => (
          <h3 className={twMerge(styles.heading3, styles.all)}>{children}</h3>
        ),
        heading4: ({ children }) => (
          <h4 className={twMerge(styles.heading4, styles.all)}>{children}</h4>
        ),
        heading5: ({ children }) => (
          <h5 className={twMerge(styles.heading5, styles.all)}>{children}</h5>
        ),
        heading6: ({ children }) => (
          <h6 className={twMerge(styles.heading6, styles.all)}>{children}</h6>
        ),
        image: ({ node }) => (
          <PrismicNextImage className={twMerge(styles.image, styles.all)} field={node} />
        ),
        hyperlink: ({ node, children, key }) => {
          return (
            <PrismicLink
              className={twMerge(styles.hyperlink, styles.all)}
              key={key}
              field={node.data}
            >
              {children}
            </PrismicLink>
          );
        },
        oList: ({ children }) => (
          <ol className={twMerge(styles.oList, styles.all)}>{children}</ol>
        ),
        oListItem: ({ children }) => (
          <li className={twMerge(styles.oListItem, styles.all)}>{children}</li>
        ),
        list: ({ children }) => (
          <ol className={twMerge(styles.list, styles.all)}>{children}</ol>
        ),
        listItem: ({ children }) => (
          <li className={twMerge(styles.listItem, styles.all)}>{children}</li>
        ),
      }}
    />
  );
};
