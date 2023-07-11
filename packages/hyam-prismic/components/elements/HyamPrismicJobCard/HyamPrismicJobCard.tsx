import { mergeStyles } from "hyam-core/utils";
import { JobPostDocument, DepartmentDocument } from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicJobCardStyles } from "./styles";
import {
  HyamPrismicRichText,
  HyamPrismicBadge,
  HyamPrismicButton,
} from "hyam-prismic/components";
import { replaceRichTextTypes } from "hyam-prismic/utils/richText";

export type HyamPrismicJobCardProps = {
  styles?: Partial<HyamPrismicJobCardStyles>;
  document: JobPostDocument;
  layout?: "Rows" | "FullWidthCenter";
  button?: {
    label: string | null;
    url: string | null;
  };
};

export const HyamPrismicJobCard = (props: HyamPrismicJobCardProps) => {
  const { styles: propsStyles = {}, document, layout = "Rows", button } = props;
  // TODO troubleshoot why document is undefined on build and fix
  if (!document) return null;

  const { data } = document;
  if (!data?.headline) return <div>HyamPrismicJobCard Missing data</div>;

  const styles = mergeStyles(moduleStyles, propsStyles);

  // NOTE_CHRIS Look at how replaceRichTextTypes() is used here to change the
  // rich text tags based on the layout. We need this because the data for this
  // card is used in two different prismic models. In prismic a headline is
  // defined as heading2, but for layout="Rows" we want to convert it to
  // heading4. Look at the comments in replaceRichTextTypes() for more info.
  const headlineField =
    layout === "Rows"
      ? replaceRichTextTypes({
          field: data.headline,
          rules: [{ from: "*", to: "heading4" }],
        })
      : data.headline;

  const leadField =
    layout === "Rows"
      ? replaceRichTextTypes({
          field: data.lead,
          rules: [{ from: "*", to: "paragraph" }],
        })
      : data.lead;

  const departmentLabel = (data.department as any as DepartmentDocument)?.data
    ?.department;

  const styles_container = {
    Rows: styles.container_rows,
    FullWidthCenter: styles.container_fullWidthCenter,
  }[layout];

  const styles_lead = {
    Rows: styles.lead_rows,
    FullWidthCenter: styles.lead_fullWidthCenter,
  }[layout];

  const buttonVariant = layout === "Rows" ? "Text Button" : "Contained Button";

  return (
    <div className={styles_container}>
      <HyamPrismicBadge
        label={departmentLabel}
        styles={{ container_primary: styles.badge }}
      />
      {layout === "FullWidthCenter" ? (
        <h6 className={styles.eyeybrow_headline}>{data.eyebrow_headline}</h6>
      ) : null}
      <HyamPrismicRichText
        field={headlineField}
        styles={{
          all: styles.headline,
        }}
      />
      <HyamPrismicRichText
        field={leadField}
        styles={{
          all: styles_lead,
        }}
      />
      {button ? (
        <HyamPrismicButton
          variant={buttonVariant}
          styles={{ container: styles.button }}
          href={button.url}
        >
          {button.label}
        </HyamPrismicButton>
      ) : (
        <HyamPrismicButton
          styles={{ container: styles.button }}
          field={data.apply_button_link}
        >
          {data.apply_button_label}
        </HyamPrismicButton>
      )}
    </div>
  );
};
