import _ from "lodash";
import { AnyPageDocument } from "hyam-prismic/types";

type LinkResolverDoc = AnyPageDocument;

/** Link resolver for alternate languages */
export const linkResolverAltLang = (doc: LinkResolverDoc, lang: string) => {
  if (doc.type === "home_page") return "/";

  const altLang = _.find(doc?.alternate_languages, (alt) => {
    return alt?.lang === lang;
  });

  if (!altLang?.uid) return "/";

  if (doc.type === "page") return "/" + altLang.uid;

  if (doc.type === "blog_post") return "/blog/" + altLang.uid;

  if (doc.type === "job_post") return "/jobs/" + altLang.uid;

  if (doc.type === "case_study") return "/case-studies/" + altLang.uid;

  return "/";
};
