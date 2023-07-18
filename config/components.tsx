import cn from "classnames";
import { ComponentsConfig } from "hyam-prismic/types/componentsConfig";

export const componentsConfig: ComponentsConfig =
  {
    HyamPrismicSliceTestimonials: {},

    HyamPrismicSliceHeroBackgroundMedia: {
      styles: {
        image: "object-contain",
        container_fullscreen: "bg-hyam-black",
      },
      imageProps: { fill: false },
    },

    HyamPrismicDocumentNavBar: {
      stylesReplace: {
        container: cn(
          "w-full",
          "px-6",
          "fixed top-0 z-20",
          "flex",
          "items-center",
          "justify-between",
          "items-end",
          "bg-hyam-primary-600",
          "drop-shadow-md",
        ),
      },
      styles: {
        link: "text-hyam-black uppercase font-normal",
        buttons_container: "grow-0",
        logo: "w-[151px]",
      },
      langSwitchUi: "row",
    },

    HyamPrismicLangSwitchRow: {
      styles: {
        button_label: cn(
          "hyam-text-body-normal text-hyam-black",
          "text-center leading-[28px]",
        ),
        button_label_selected: cn(
          "no-underline",
          "rounded-full",
          "border border-hyam-black",
          "h-[30px] w-[30px]",
        ),
      },
      stylesReplace: {
        globe_icon: "hidden",
      },
    },

    HyamPrismicSliceLogoSlider: {
      styles: {
        logo_link_sliding: "bg-transparent",
      },
      logoSeparator: (
        <div className="bg-hyam-primary-600">
          X
        </div>
      ),
    },
  };
