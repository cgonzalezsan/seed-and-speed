import { motion } from "framer-motion";
import cn from "classnames";
import { useEffect, useState } from "react";
import _ from "lodash";
import { NavBarDocument } from ".slicemachine/prismicio";
import {
  constants,
  styles as moduleStyles,
  animationProps as moduleAnimationProps,
  HyamPrismicDocumentNavBarStyle,
} from "./styles";
import { mergeStyles } from "hyam-core/utils";
import { PrismicNextImage } from "@prismicio/next";
import HamburgerOpen from "hyam-core/svg/hamburger-open-24px.svg";
import {
  HyamPrismicLink,
  HyamPrismicButton,
  HyamPrismicDocumentNavBar_Drawer,
  HyamPrismicLangSwitchDropdown,
} from "hyam-prismic/components";
import {
  useEventListener,
  dispatchEvent,
  EventOnScrollWindowDetail,
} from "hyam-core/utils/eventTarget";
import { useOnRouteChange } from "hyam-core/hooks/useOnRouteChange";
import { useRouter } from "next/router";

export type HyamPrismicDocumentNavBarProps = {
  document: NavBarDocument;
  styles?: Partial<HyamPrismicDocumentNavBarStyle>;
  stylesReplace?: Partial<HyamPrismicDocumentNavBarStyle>;
};

let config: Partial<HyamPrismicDocumentNavBarProps> = {
  styles: moduleStyles,
};
const configure = (props: Partial<HyamPrismicDocumentNavBarProps>) => {
  config = {
    ...props,
    styles: mergeStyles(
      moduleStyles,
      props?.styles,
      props?.stylesReplace,
      "HyamPrismicDocumentNavBar",
    ),
  };
};

export const HyamPrismicDocumentNavBar = (props: HyamPrismicDocumentNavBarProps) => {
  const {
    document,
    styles: propsStyles = {},
    stylesReplace: propsStylesReplace = {},
  } = props;
  if (!document?.data) return <div>HyamPrismicDocumentNavBar: Missing data</div>;

  const styles = mergeStyles(
    config.styles as HyamPrismicDocumentNavBarStyle,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicDocumentNavBar",
  );
  const [showBar, setShowBar] = useState(true);
  const { routeStatusAction } = useOnRouteChange();
  const { data } = document;

  // show/hide bar
  useEventListener(
    {
      name: "on_scroll_window",
      cb: ({ detail }: { detail: EventOnScrollWindowDetail }) => {
        if (
          detail.scrollTop < constants.hideDesktopNavBarThreshold ||
          detail.direction === "up"
        ) {
          if (!showBar) {
            setShowBar(true);
            dispatchEvent({ name: "nav_bar_is_visible" });
          }
        } else {
          if (showBar) {
            setShowBar(false);
            dispatchEvent({ name: "nav_bar_is_hidden" });
          }
        }
      },
    },
    [showBar],
  );

  const { asPath } = useRouter();
  const animations = moduleAnimationProps[routeStatusAction];
  const [animationsContainer, setAnimationsContainer] = useState(animations.container);

  useEffect(() => {
    setAnimationsContainer({
      ...moduleAnimationProps.onScroll.container,
      animate: showBar ? "show" : "hidden",
    });
  }, [routeStatusAction, showBar]);

  return (
    <>
      <motion.div className={styles.container} {...animationsContainer}>
        <div className={styles.logo_container}>
          <HyamPrismicLink href="/">
            <PrismicNextImage
              height={constants.logoHeight}
              className={styles.logo}
              field={data.logo}
            />
          </HyamPrismicLink>
          <HamburgerOpen
            className={styles.hamburger_sm}
            onClick={() => dispatchEvent({ name: "show_nav_bar_drawer" })}
          />
        </div>
        <div className={styles.links_container}>
          {_.map(data.nav_links, ({ link_label, link }, i) => {
            const isActive = asPath.indexOf((link as any)?.uid || "") > -1;

            return (
              <HyamPrismicLink
                className={cn(styles.link, { [styles.link_active]: isActive })}
                key={i}
                field={link}
              >
                {link_label}
              </HyamPrismicLink>
            );
          })}
        </div>
        <div className={styles.buttons_container}>
          <HyamPrismicLangSwitchDropdown />
          {_.map(data.buttons, ({ button_link, button_label, button_style }, i) => (
            <HyamPrismicButton
              key={i}
              field={button_link}
              variant={button_style}
              variantTextShowArrow={false}
              styles={{ container: styles.button }}
            >
              {button_label}
            </HyamPrismicButton>
          ))}
          <HamburgerOpen
            className={styles.hamburger_md}
            onClick={() => dispatchEvent({ name: "show_nav_bar_drawer" })}
          />
        </div>
      </motion.div>
      <HyamPrismicDocumentNavBar_Drawer {...props} />
    </>
  );
};

// TODO refactor withConfigure
HyamPrismicDocumentNavBar.configure = configure;
