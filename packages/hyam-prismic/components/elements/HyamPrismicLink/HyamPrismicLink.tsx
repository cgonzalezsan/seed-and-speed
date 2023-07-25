import cn from "classnames";
import { PrismicLink, PrismicLinkProps } from "@prismicio/react";
import { styles } from "./styles";

export const HyamPrismicLink = (props: PrismicLinkProps) => {
  const propsAny = props as any;
  const fieldUrl = propsAny?.field?.url || propsAny.href || "";

  const phoneNumber = fieldUrl.match(/https...(\+[0-9]+)/)?.[1];

  const styles_container_link = cn(styles.container_link, props?.className);

  if (phoneNumber) {
    return (
      <a className={styles_container_link} href={`tel:${phoneNumber}`}>
        {props.children}
      </a>
    );
  }

  // by default PrismicLink renders null if no link is found. Instead, we're
  // rendering a non-link div.
  if (!fieldUrl) {
    return (
      <div onClick={propsAny?.onClick} className={styles_container_link}>
        {props.children}
      </div>
    );
  }

  return (
    <PrismicLink className={styles_container_link} href={fieldUrl}>
      {props.children}
    </PrismicLink>
  );
};
