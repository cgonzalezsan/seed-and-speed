import _ from "lodash";
import parse, { domToReact } from "html-react-parser";

import { withConfigure } from "hyam-core/utils/withConfigure";
import { styles as moduleStyles, HyamHtmlStyles } from "./styles";

const parseHtml = (html: string, styles: HyamHtmlStyles) => {
  if (!html) return null;

  const options = {
    replace: ({ children, ...node }: any) => {
      if (_.isEmpty(children)) return null;

      switch (node?.name) {
        case "div":
          return <div>{domToReact(children, options)}</div>;
        case "h1":
          return <h1 className={styles.heading1}>{domToReact(children, options)}</h1>;
        case "h2":
          return <h2 className={styles.heading2}>{domToReact(children, options)}</h2>;
        case "h3":
          return <h3 className={styles.heading3}>{domToReact(children, options)}</h3>;
        case "h4":
          return <h4 className={styles.heading4}>{domToReact(children, options)}</h4>;
        case "h5":
          return <h5 className={styles.heading5}>{domToReact(children, options)}</h5>;
        case "h6":
          return <h6 className={styles.heading6}>{domToReact(children, options)}</h6>;
        case "p":
          return <p className={styles.paragraph}>{domToReact(children, options)}</p>;
        case "a":
          return (
            <a className={styles.hyperlink} href={node?.attribs?.href}>
              {domToReact(children, options)}
            </a>
          );
        case "ul":
          return <ul className={styles.list}>{domToReact(children, options)}</ul>;
        case "ol":
          return <ol className={styles.oList}>{domToReact(children, options)}</ol>;
        case "li":
          return <li className={styles.listItem}>{domToReact(children, options)}</li>;
        case "strong":
          return <strong>{domToReact(children, options)}</strong>;
        case "em":
          return <em>{domToReact(children, options)}</em>;
        case "br":
          return <br />;
        case "img":
          return <img className={styles.image} src={node?.attribs?.src} />;

        // TODO in case we want to parse <script> tags. use attribs for src,
        //      etc. and data for script content
        case "script":
          return null;
        //   const data: string[] = _.map(children, (child) => child?.data);
        //   console.log("___ script", node, node?.attribs, data.join());

        // TODO <hr /> is not being parsed, not sure why
        // case "hr":
        //   return <hr className={styles.horizontalRule} />;

        default:
          console.log("___ HyamHtml cannot find component for", node, children);
          throw new Error("HyamHtml cannot find component for " + node?.name);
      }
    },
  };

  return parse(html, options);
};

const doTextReplace = (props: HyamHtmlProps) => {
  if (!props.html || !props.textReplace) return props.html;

  let html = props.html;

  _.each(props.textReplace, ({ from, to }) => {
    html = html.replaceAll(from, to);
  });

  return html;
};

export type HyamHtmlProps = {
  html?: string;
  textReplace?: { from: string | RegExp; to: string }[];
  styles?: Partial<HyamHtmlStyles>;
  stylesReplace?: Partial<HyamHtmlStyles>;
};

export const _HyamHtml = (props: HyamHtmlProps) => {
  const styles = props.styles as HyamHtmlStyles;
  const html = doTextReplace(props);

  if (!html) return <div>HyamHtml: Missing data</div>;

  return <div className={styles.container}>{parseHtml(html, styles)}</div>;
};

export const HyamHtml = withConfigure<HyamHtmlProps, HyamHtmlStyles>({
  componentName: "HyamHtml",
  Component: _HyamHtml,
  moduleStyles,
});
