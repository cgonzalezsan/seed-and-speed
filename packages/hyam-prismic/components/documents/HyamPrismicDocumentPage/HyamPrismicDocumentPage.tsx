import { PageDocument } from ".slicemachine/prismicio";
import { HyamPrismicSliceZone } from "hyam-prismic/components";
import { styles as moduleStyles, HyamPrismicDocumentPageStyles } from "./styles";
import { withConfigure } from "hyam-core/utils/withConfigure";
import test_deleteme_linkedin from "root/data/test_deleteme_linkedin.json";

type HyamPrismicDocumentPageProps = {
  page: PageDocument;
  styles?: Partial<HyamPrismicDocumentPageStyles>;
  stylesReplace?: Partial<HyamPrismicDocumentPageStyles>;
};

const _HyamPrismicDocumentPage = (props: HyamPrismicDocumentPageProps) => {
  if (!props?.page?.data?.slices) return <div>HyamPrismicDocumentPage: Empty page</div>;

  const { page } = props;
  const styles = props.styles as HyamPrismicDocumentPageStyles;

  console.log("___ props", props);

  return (
    <div className={styles.container}>
      <HyamPrismicSliceZone
        slices={page.data.slices}
        slicesStyles={{
          rich_text: {
            container: styles.slice_rich_text_container,
            content_container: styles.slice_rich_text_content_container,
          },
        }}
      />
    </div>
  );
};

export const HyamPrismicDocumentPage = withConfigure<
  HyamPrismicDocumentPageProps,
  HyamPrismicDocumentPageStyles
>({
  componentName: "HyamPrismicDocumentPage",
  Component: _HyamPrismicDocumentPage,
  moduleStyles,
});
