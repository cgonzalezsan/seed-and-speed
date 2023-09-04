import { useContext, useEffect, useState, ComponentType } from "react";
import { motion } from "framer-motion";
import _ from "lodash";
import { NavBarDocument } from ".slicemachine/prismicio";
import {
  constants,
  styles as moduleStyles,
  animationProps as moduleAnimationProps,
  HyamPrismicDocumentNavBarStyle,
} from "./styles";
import { PrismicNextImage } from "@prismicio/next";
import HamburgerOpen from "hyam-core/svg/hamburger-open-24px.svg";
import {
  HyamPrismicLink,
  HyamPrismicButton,
  HyamPrismicDocumentNavBar_Drawer,
  HyamPrismicLangSwitchDropdown,
  HyamPrismicLangSwitchRow,
  HyamPrismicGlobalData,
} from "hyam-prismic/components";
import {
  useEventListener,
  dispatchEvent,
  EventOnScrollWindowDetail,
} from "hyam-core/utils/eventTarget";
import { useOnRouteChange } from "hyam-core/hooks/useOnRouteChange";
import { useRouter } from "next/router";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { classNamesWithMerge as cn } from "hyam-core/utils/tailwindMerge";

export type HyamPrismicDocumentNavBarProps = {
  document: NavBarDocument;
  styles?: Partial<HyamPrismicDocumentNavBarStyle>;
  stylesReplace?: Partial<HyamPrismicDocumentNavBarStyle>;
  langSwitchUi?: "dropdown" | "row";
  Hamburger?: ComponentType;
};

const useIntersect = () => {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const observer = new IntersectionObserver((entry) => {
      const newIsIntersecting = entry?.[0]?.isIntersecting;

      if (isIntersecting === newIsIntersecting) return;

      setIsIntersecting(newIsIntersecting);
    });

    const navBarTarget = document.querySelector(".navbar-target");
    if (!navBarTarget) return;

    observer.observe(navBarTarget);

    return () => observer.disconnect();
  }, [isIntersecting]);

  return isIntersecting;
};

const _HyamPrismicDocumentNavBar = (props: HyamPrismicDocumentNavBarProps) => {
  const { document, langSwitchUi = "dropdown", Hamburger = HamburgerOpen } = props;

  const isIntersecting = useIntersect();
  const [showBar, setShowBar] = useState(true);
  const { routeStatusAction } = useOnRouteChange();
  const { page } = useContext(HyamPrismicGlobalData);
  const { asPath } = useRouter();

  const isTeamOrPortfolioPage =
    asPath.match(/^\/team\//)?.length === 1 ||
    asPath.match(/^\/portfolio\//)?.length === 1;

  const isHomeOrPitchdeckPage = asPath === "/" || asPath.match(/pitchdeck/)?.length === 1;

  console.log("\n___ asPath               ", asPath);
  console.log("___ isTeamOrPortfolioPage", isTeamOrPortfolioPage);
  console.log("___ isHomeOrPitchdeckPage", isHomeOrPitchdeckPage);
  console.log("___ isIntersecting       ", isIntersecting);

  const styles = props.styles as HyamPrismicDocumentNavBarStyle;

  const nav_bar_color = page?.data?.nav_bar_color || "Default";
  const nav_bar_hide_buttons = page?.data?.nav_bar_hide_buttons || false;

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

  const animations = moduleAnimationProps[routeStatusAction];
  const [animationsContainer, setAnimationsContainer] = useState(animations.container);

  useEffect(() => {
    setAnimationsContainer({
      ...moduleAnimationProps.onScroll.container,
      animate: showBar ? "show" : "hidden",
    });
  }, [routeStatusAction, showBar]);

  const styles_container = cn(styles.container, {
    [styles.container_scroll_top]: isIntersecting,
    [styles.container_color_primary]: isHomeOrPitchdeckPage && isIntersecting,
  });

  if (!document?.data) return <div>HyamPrismicDocumentNavBar: Missing data</div>;
  const { data } = document;

  return (
    <>
      <motion.div className={styles_container} {...animationsContainer}>
        <div className={styles.logo_container}>
          <HyamPrismicLink href="/">
            <PrismicNextImage
              height={constants.logoHeight}
              className={styles.logo}
              field={data.logo}
            />
          </HyamPrismicLink>
          <Hamburger
            className={styles.hamburger_sm}
            onClick={() => dispatchEvent({ name: "show_nav_bar_drawer" })}
          />
        </div>
        <div className={styles.links_container}>
          {_.map(data.nav_links, ({ link_label, link }, i) => {
            const isActive =
              link?.link_type === "Any"
                ? false
                : asPath.indexOf((link as any)?.uid || "") > -1;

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
          {langSwitchUi === "dropdown" ? (
            <HyamPrismicLangSwitchDropdown />
          ) : (
            <HyamPrismicLangSwitchRow />
          )}
          {!nav_bar_hide_buttons &&
            _.map(data.buttons, ({ button_link, button_label, button_style }, i) => (
              <HyamPrismicButton
                key={i}
                field={button_link}
                variant={button_style}
                styles={{ container: styles.button }}
              >
                {button_label}
              </HyamPrismicButton>
            ))}
        </div>
        <Hamburger
          className={styles.hamburger_md}
          onClick={() => dispatchEvent({ name: "show_nav_bar_drawer" })}
        />
      </motion.div>
      <HyamPrismicDocumentNavBar_Drawer document={props.document} />
    </>
  );
};

export const HyamPrismicDocumentNavBar = withConfigure<
  HyamPrismicDocumentNavBarProps,
  HyamPrismicDocumentNavBarStyle
>({
  componentName: "HyamPrismicDocumentNavBar",
  Component: _HyamPrismicDocumentNavBar,
  moduleStyles,
});
