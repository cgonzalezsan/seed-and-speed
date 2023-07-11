import _ from "lodash";
import { RichTextField } from "@prismicio/types";

type RichTextType =
  | "*"
  | "heading1"
  | "heading2"
  | "heading3"
  | "heading4"
  | "heading5"
  | "heading6"
  | "paragraph";

export type ReplaceRichTextRule = { from: RichTextType; to: RichTextType };

export type ReplaceRichTextTypesProps = {
  field: RichTextField;
  rules: ReplaceRichTextRule[];
};

/**
 * NOTE_CHRIS: search the code for the usage of this function, we might need it for customizations.
 *
 * Selectivle replaces heading types (RichTextType). For example, it can be
 * used to replace all heading1 elements for heading2.
 *
 * NOTE: it only works for a single "*" replacement now, but it can be extended
 *       when needed
 */
export const replaceRichTextTypes = ({ field, rules }: ReplaceRichTextTypesProps) => {
  if (!rules?.[0]) return field;

  const newField = _.map(field, (node) => {
    const { from, to } = rules?.[0];

    if (from === "*") {
      return { ...node, type: to };
    }

    return node;
  }) as RichTextField;

  return newField;
};

/**
 * Checks if `element` is an empty string or an empty rich text node
 */
export const textIsEmpty = (element: any) => {
  if (_.isEmpty(element)) return true;
  if (_.isString(element)) return false;

  return !_.find(element, (el) => el?.text);
};

export const hasLongWord = (richTextNodes: any, longWordLengthThreshold = 14) => {
  function longestWord(string: string) {
    const str = string.split(" ");

    let word = "";
    let longest = 0;

    str.forEach(function (str) {
      if (longest < str.length) {
        longest = str.length;
        word = str;
      }
    });

    return word;
  }

  return !!_.find(richTextNodes, (node) => {
    const text = node.text;
    const longestWordLength = longestWord(text).length;
    return longestWordLength > longWordLengthThreshold;
  });
};
