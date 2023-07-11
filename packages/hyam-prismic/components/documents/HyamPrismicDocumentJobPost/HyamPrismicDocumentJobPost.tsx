import { JobPostDocument } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicDocumentJobPostStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { HyamPrismicSliceZone, HyamPrismicJobCard } from "hyam-prismic/components";

export type HyamPrismicDocumentJobPostProps = {
  document: JobPostDocument;
  styles?: Partial<HyamPrismicDocumentJobPostStyles>;
};

export const HyamPrismicDocumentJobPost = ({
  document,
  styles: propsStyles = {},
}: HyamPrismicDocumentJobPostProps) => {
  const styles = mergeStyles(moduleStyles, propsStyles);

  // TODO apply slice_zone_container style to rich text slice inside
  // HyamPrismicSliceZone. Instead of creating a container.
  return (
    <div className={styles.container}>
      <HyamPrismicJobCard document={document} layout="FullWidthCenter" />
      <div className={styles.slice_zone_container}>
        <HyamPrismicSliceZone slices={document?.data?.slices} />
      </div>
    </div>
  );
};
