import cn from "classnames";
import { useContext } from "react";
import _ from "lodash";
import { useRouter } from "next/router";
import { withConfigure } from "hyam-core/utils/withConfigure";
import { styles as moduleStyles, HyamPrismicLangSwitchRowStyles } from "./styles";
import { HyamPrismicGlobalData } from "hyam-prismic/components";
import Globe from "hyam-core/svg/globe-24px.svg";
import { all_languages } from "data/globalData.json";
import { linkResolverAltLang } from "hyam-prismic/utils/linkResolver";
import Cookie from "js-cookie";

export type HyamPrismicLangSwitchRowProps = {
  styles?: Partial<HyamPrismicLangSwitchRowStyles>;
  stylesReplace?: Partial<HyamPrismicLangSwitchRowStyles>;
  variation?: "light" | "dark";
};

const _HyamPrismicLangSwitchRow = (props: HyamPrismicLangSwitchRowProps) => {
  const _styles = props.styles as HyamPrismicLangSwitchRowStyles;
  const { variation = "light" } = props;

  const router = useRouter();
  const { page } = useContext(HyamPrismicGlobalData);

  const locale = router.locale || "en";
  const currentLang = locale.split("-")[0];

  const styles = _.mapValues(_styles, (style, styleKey) => {
    // default variation
    if (variation === "light") return style;

    const style_dark = (_styles as any)?.[styleKey + "_dark"];

    // apply variations conditionally
    return cn(style, {
      [style_dark]: variation === "dark",
    });
  });

  return (
    <div className={styles.container}>
      <Globe className={styles.globe_icon} />
      {_.map(all_languages, (lang) => {
        const langOpt = lang.split("-")[0];
        const langOptLabel = langOpt.toUpperCase();
        const isCurrentLang = langOpt === currentLang;

        return (
          <div
            className={cn(styles.button_label, {
              [styles.button_label_selected]: isCurrentLang,
            })}
            onClick={() => {
              if (isCurrentLang || !page) return;
              const url = linkResolverAltLang(page, langOpt as string);

              Cookie.set("NEXT_LOCALE", langOpt || "");
              router.push(url, url, { locale: langOpt });
            }}
          >
            {langOptLabel}
          </div>
        );
      })}
    </div>
  );
};

export const HyamPrismicLangSwitchRow = withConfigure<
  HyamPrismicLangSwitchRowProps,
  HyamPrismicLangSwitchRowStyles
>({
  componentName: "HyamPrismicLangSwitchRow",
  Component: _HyamPrismicLangSwitchRow,
  moduleStyles,
});
