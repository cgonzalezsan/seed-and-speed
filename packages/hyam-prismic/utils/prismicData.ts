import _ from "lodash";
import { createClient } from "root/prismicio";
import globalData from "data/globalData.json";
import { AllDocumentTypes } from ".slicemachine/prismicio";
import { $PropertyType } from "utility-types";
import * as prismicH from "@prismicio/helpers";

const all_languages = globalData.all_languages;

type DocumentType = $PropertyType<AllDocumentTypes, "type">;

export const getSingleMultiLang = async (documentType: DocumentType) => {
  const client = createClient();
  const docs: Record<string, AllDocumentTypes> = {};

  try {
    for (let i = 0; i < all_languages.length; i++) {
      const lang = all_languages[i];
      const langShort = lang.split("-")[0];
      const doc = await client.getSingle(documentType, { lang });

      docs[langShort] = doc;
    }

    return docs;
  } catch (e) {
    throw e;
  }
};

export const getAllMultiLang = async (documentType: DocumentType) => {
  const client = createClient();
  const docs: Record<string, AllDocumentTypes[]> = {};

  try {
    for (let i = 0; i < all_languages.length; i++) {
      const lang = all_languages[i];
      const newDocs = await client.getAllByType(documentType, { lang });

      if (docs[lang]) {
        docs[lang] = [...docs[lang], ...newDocs];
      } else {
        docs[lang] = newDocs;
      }
    }

    return docs;
  } catch (e) {
    throw e;
  }
};

export const getPathsMultiLang = (documents: Record<string, AllDocumentTypes[]>) => {
  return _.flatten(
    _.map(documents, (pages, lang) => {
      return pages.map((page) => {
        return {
          params: {
            uid: (page.uid || "").replaceAll("/", ""),
          },
          locale: lang,
        };
      });
    }),
  );
};
