import { PageDocumentData } from ".slicemachine/prismicio";

/** Common props for BlogPostDocument, PageDocument, etc. */
export type AnyPageDocument = {
  data: PageDocumentData;
  type: "home_page";
  lang: string;
  uid?: string;
  url: string;
  alternate_languages: {
    lang: string;
    type: string;
    uid?: string;
  }[];
};
