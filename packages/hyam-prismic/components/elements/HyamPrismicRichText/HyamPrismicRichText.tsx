import { PrismicRichText, PrismicLink } from "@prismicio/react";
import { RichTextField } from "@prismicio/types";
import { PrismicNextImage } from "@prismicio/next";
import { mergeStyles } from "hyam-core/utils";
import { styles as moduleStyles } from "./styles";
import { twMerge } from "hyam-core/utils/tailwindMerge";
import {
  MotionH1,
  MotionH2,
  MotionH3,
  MotionH4,
  MotionH5,
  MotionH6,
  MotionP,
  MotionOl,
  MotionUl,
} from "hyam-core/components";

export type HyamPrismicRichTextProps = {
  field: RichTextField;
  animation?: boolean;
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
  animation = true,
  styles: propsStyles = {},
}: HyamPrismicRichTextProps) => {
  const styles = mergeStyles(moduleStyles, propsStyles);

  return animation ? (
    //Rich text with animation
    <PrismicRichText
      field={field}
      components={{
        paragraph: ({ children }) => (
          <MotionP className={twMerge(styles.paragraph, styles.all)}>{children}</MotionP>
        ),
        heading1: ({ children }) => (
          <MotionH1 className={twMerge(styles.heading1, styles.all)}>{children}</MotionH1>
        ),
        heading2: ({ children }) => (
          <MotionH2 className={twMerge(styles.heading2, styles.all)}>{children}</MotionH2>
        ),
        heading3: ({ children }) => (
          <MotionH3 className={twMerge(styles.heading3, styles.all)}>{children}</MotionH3>
        ),
        heading4: ({ children }) => (
          <MotionH4 className={twMerge(styles.heading4, styles.all)}>{children}</MotionH4>
        ),
        heading5: ({ children }) => (
          <MotionH5 className={twMerge(styles.heading5, styles.all)}>{children}</MotionH5>
        ),
        heading6: ({ children }) => (
          <MotionH6 className={twMerge(styles.heading6, styles.all)}>{children}</MotionH6>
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
          <MotionOl className={twMerge(styles.oList, styles.all)}>{children}</MotionOl>
        ),
        oListItem: ({ children }) => (
          <li className={twMerge(styles.oListItem, styles.all)}>{children}</li>
        ),
        list: ({ children }) => (
          <MotionUl className={twMerge(styles.list, styles.all)}>{children}</MotionUl>
        ),
        listItem: ({ children }) => (
          <li className={twMerge(styles.listItem, styles.all)}>{children}</li>
        ),
      }}
    />
  ) : (
    //Rich Text with without Animation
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
          <ul className={twMerge(styles.list, styles.all)}>{children}</ul>
        ),
        listItem: ({ children }) => (
          <li className={twMerge(styles.listItem, styles.all)}>{children}</li>
        ),
      }}
    />
  );
};
