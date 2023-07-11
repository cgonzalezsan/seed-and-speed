import { CaseStudyDocument } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicDocumentCaseStudyStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { HyamPrismicSliceZone } from "hyam-prismic/components";

export type HyamPrismicDocumentCaseStudyProps = {
  document: CaseStudyDocument;
  styles?: Partial<HyamPrismicDocumentCaseStudyStyles>;
};

export const HyamPrismicDocumentCaseStudy = ({
  document,
  styles: propsStyles = {},
}: HyamPrismicDocumentCaseStudyProps) => {
  const styles = mergeStyles(moduleStyles, propsStyles);

  return (
    <div className={styles.container}>
      <div className={styles.slice_zone_container}>
        <HyamPrismicSliceZone
          slices={document?.data?.slices}
          slicesStyles={{
            rich_text: {
              content_container: styles.slice_rich_text_content_container,
              container: styles.slice_rich_text_container,
            },
          }}
        />
      </div>
    </div>
  );
};
