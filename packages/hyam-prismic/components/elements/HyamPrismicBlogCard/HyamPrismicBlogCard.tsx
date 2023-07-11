import cn from "classnames";
import { mergeStyles } from "hyam-core/utils";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { styles as moduleStyles, HyamPrismicBlogCardStyles } from "./styles";
import { hasLongWord } from "hyam-prismic/utils/richText";

import _ from "lodash";
import { PrismicNextImage } from "@prismicio/next";
import {
  BlogPostDocument,
  AuthorDocument,
  BlogCategoryDocument,
} from ".slicemachine/prismicio";
import { HyamPrismicBadge, HyamPrismicLink } from "hyam-prismic/components";
import { HyamPrismicRichText, HyamPrismicAuthorAndDate } from "hyam-prismic/components";
import { replaceRichTextTypes, ReplaceRichTextRule } from "hyam-prismic/utils/richText";

export type HyamPrismicBlogCardProps = {
  styles?: Partial<HyamPrismicBlogCardStyles>;
  document: BlogPostDocument;
  headlineReplace?: ReplaceRichTextRule;
  layout?: "Columns" | "FullWidth";
};

const _HyamPrismicBlogCard = ({
  document,
  styles: propsStyles = {},
  headlineReplace,
  layout = "Columns",
}: HyamPrismicBlogCardProps) => {
  if (!document) return <div>HyamPrismicBlogCard: Missing data</div>;

  const styles = mergeStyles(moduleStyles, propsStyles);
  const { data } = document;
  if (!data) return <div>HyamPrismicBlogCard - Incomplete data</div>;

  const author = data.author as any as AuthorDocument;
  const blog_category = data.blog_category as any as BlogCategoryDocument;
  const blog_category_label = blog_category?.data?.blog_category;
  const date = data.publication_date;

  const headlineField = headlineReplace
    ? replaceRichTextTypes({
        field: data.headline,
        rules: [headlineReplace],
      })
    : data.headline;

  const styles_container = {
    Columns: styles.container_columns,
    FullWidth: styles.container_fullWidth,
  }[layout];

  const styles_data_container = {
    Columns: styles.data_container_columns,
    FullWidth: styles.data_container_fullWidth,
  }[layout];

  const styles_image = {
    Columns: styles.image_columns,
    FullWidth: styles.image_fullWidth,
  }[layout];

  const styles_headline = {
    Columns: styles.headline_columns,
    FullWidth: styles.headline_fullWidth,
  }[layout];

  const isLongHeadlineFullWidth = hasLongWord(headlineField) && layout === "FullWidth";

  return (
    <HyamPrismicLink field={document as any} className={styles_container}>
      <PrismicNextImage className={styles_image} field={data.feature_image} />
      <div className={styles_data_container}>
        {blog_category_label && (
          <HyamPrismicBadge
            label={blog_category_label}
            styles={{ container_primary: styles.badge }}
          />
        )}
        <h6 className={styles.eyeybrow_headline}>{data.eyebrow_headline}</h6>
        <HyamPrismicRichText
          field={headlineField}
          styles={{
            all: cn(styles_headline, {
              [styles.headline_longWord]: isLongHeadlineFullWidth,
            }),
          }}
        />
        <HyamPrismicRichText
          field={data.lead}
          styles={{
            all: styles.lead,
          }}
        />
        {author?.data && <HyamPrismicAuthorAndDate author={author} date={date} />}
      </div>
    </HyamPrismicLink>
  );
};

export const HyamPrismicBlogCard = withConfigure<
  HyamPrismicBlogCardProps,
  HyamPrismicBlogCardStyles
>({
  componentName: "HyamPrismicBlogCard",
  Component: _HyamPrismicBlogCard,
  moduleStyles,
});
