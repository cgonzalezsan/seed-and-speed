import { BlogPostDocument } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicDocumentBlogPostStyles } from "./styles";
import { HyamPrismicBlogCard, HyamPrismicSliceZone } from "hyam-prismic/components";
import { withConfigure } from "hyam-core/utils/withConfigure";

export type HyamPrismicDocumentBlogPostProps = {
  document: BlogPostDocument;
  styles?: Record<string, string>;
};

const _HyamPrismicDocumentBlogPost = ({
  document,
  ...props
}: HyamPrismicDocumentBlogPostProps) => {
  const styles = props.styles as HyamPrismicDocumentBlogPostStyles;

  return (
    <div className={styles.container}>
      <HyamPrismicBlogCard document={document} layout="FullWidth" />
      <div className={styles.slice_zone_container}>
        <HyamPrismicSliceZone slices={document?.data?.slices} />
      </div>
    </div>
  );
};

export const HyamPrismicDocumentBlogPost = withConfigure<
  HyamPrismicDocumentBlogPostProps,
  HyamPrismicDocumentBlogPostStyles
>({
  componentName: "HyamPrismicDocumentBlogPost",
  Component: _HyamPrismicDocumentBlogPost,
  moduleStyles,
});
