import { useState } from "react";
import { motion } from "framer-motion";
import _ from "lodash";
import { PrismicNextImage } from "@prismicio/next";
import { NavBarDocument } from ".slicemachine/prismicio";
import {
  constants,
  styles as moduleStyles,
  HyamPrismicDocumentNavBar_DrawerStyle,
} from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { useEventListener } from "hyam-core/utils/eventTarget";
import HamburgerClose from "hyam-core/svg/hamburger-close-24px.svg";
import { HyamPrismicLink, HyamPrismicLangSwitchRow } from "hyam-prismic/components";
import { lock, unlock } from "hyam-core/utils/bodyScrollLock";

export type HyamPrismicDocumentNavBar_DrawerProps = {
  document: NavBarDocument;
  styles?: Partial<HyamPrismicDocumentNavBar_DrawerStyle>;
  stylesReplace?: Partial<HyamPrismicDocumentNavBar_DrawerStyle>;
};

let config: Partial<HyamPrismicDocumentNavBar_DrawerProps> = {
  styles: moduleStyles,
};
const configure = (props: Partial<HyamPrismicDocumentNavBar_DrawerProps>) => {
  config = {
    ...props,
    styles: mergeStyles(
      moduleStyles,
      props?.styles,
      props?.stylesReplace,
      "HyamPrismicDocumentNavBar_Drawer",
    ),
  };
};

export const HyamPrismicDocumentNavBar_Drawer = ({
  document,
  styles: propsStyles = {},
  stylesReplace: propsStylesReplace = {},
}: HyamPrismicDocumentNavBar_DrawerProps) => {
  const styles = mergeStyles(
    config.styles as HyamPrismicDocumentNavBar_DrawerStyle,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicDocumentNavBar_Drawer",
  );
  const { data } = document;

  const [show, setShow] = useState(false);

  const setShowTrue = () => {
    setShow(true);
    lock("HyamPrismicDocumentNavBar_Drawer");
  };

  const setShowFalse = () => {
    setShow(false);
    unlock("HyamPrismicDocumentNavBar_Drawer");
  };

  useEventListener(
    {
      name: "show_nav_bar_drawer",
      cb: setShowTrue,
    },
    [setShow],
  );
  useEventListener(
    {
      name: "hide_nav_bar_drawer",
      cb: setShowFalse,
    },
    [setShow],
  );

  return (
    <motion.div
      className={styles.layout_container}
      initial={{ x: "-100vw" }}
      animate={{ x: show ? "0vw" : "-100vw" }}
      transition={{
        ease: "easeInOut",
        duration: 0.4,
      }}
    >
      <div className={styles.container}>
        <div className={styles.top_container}>
          <HyamPrismicLink href="/">
            <PrismicNextImage
              height={constants.logoHeight}
              className={styles.logo}
              field={data.logo}
            />
          </HyamPrismicLink>
          <HamburgerClose className={styles.close_icon} onClick={setShowFalse} />
        </div>

        <div className={styles.items_container}>
          <div className={styles.top_items_container}>
            {_.map(data.nav_links, ({ link, link_label }, i) => (
              <HyamPrismicLink className={styles.link} key={i} field={link}>
                {link_label}
              </HyamPrismicLink>
            ))}
          </div>
          <div className={styles.middle_items_container}>
            {_.map(data.buttons, ({ button_link, button_label }, i) => (
              <HyamPrismicLink className={styles.link} key={i} field={button_link}>
                {button_label}
              </HyamPrismicLink>
            ))}
          </div>
          <div className={styles.bottom_items_container}>
            <HyamPrismicLangSwitchRow />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

HyamPrismicDocumentNavBar_Drawer.configure = configure;
