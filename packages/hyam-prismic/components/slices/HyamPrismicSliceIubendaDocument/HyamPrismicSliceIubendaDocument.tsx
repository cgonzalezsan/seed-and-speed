import { useRouter } from "next/router";
import {
  IubendaDocumentSlice,
  IubendaDocumentSliceDefaultPrimary,
} from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { styles as moduleStyles, HyamPrismicSliceIubendaDocumentStyles } from "./styles";
import { $PropertyType } from "utility-types";
import iubendaDocuments from "root/data/iubendaDcuments.json";
import { HyamHtml } from "hyam-core/components";

type DocumentType = $PropertyType<IubendaDocumentSliceDefaultPrimary, "document_type">;

export type HyamPrismicSliceIubendaDocumentProps = {
  slice: IubendaDocumentSlice;
  styles?: Partial<HyamPrismicSliceIubendaDocumentStyles>;
  stylesReplace?: Partial<HyamPrismicSliceIubendaDocumentStyles>;
};

const useIubendaDocument = (documentType: DocumentType) => {
  const { locale = "en" } = useRouter();
  const langShort = locale.split("-")[0];

  if (!documentType) return "";

  return ((iubendaDocuments as any)?.[langShort]?.[documentType] || "") as string;
};

const _HyamPrismicSliceIubendaDocument = (
  props: HyamPrismicSliceIubendaDocumentProps,
) => {
  const { slice } = props;
  const styles = props.styles as HyamPrismicSliceIubendaDocumentStyles;
  const documentType = slice?.primary?.document_type;
  const iubendaDocument = useIubendaDocument(documentType);

  if (!iubendaDocument) return <div>HyamPrismicSliceIubendaDocument: Missing data</div>;

  return (
    <div className={styles.container}>
      <HyamHtml
        html={iubendaDocument}
        textReplace={[{ from: "<hr />", to: "" }]}
        styles={{ container: styles.html_container, heading1: styles.html_heading1 }}
        stylesReplace={{
          oList: styles.html_oList,
          list: styles.html_list,
        }}
      />
    </div>
  );
};

export const HyamPrismicSliceIubendaDocument = withConfigure<
  HyamPrismicSliceIubendaDocumentProps,
  HyamPrismicSliceIubendaDocumentStyles
>({
  componentName: "HyamPrismicSliceIubendaDocument",
  Component: _HyamPrismicSliceIubendaDocument,
  moduleStyles,
});
