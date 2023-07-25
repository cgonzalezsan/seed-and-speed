import {
  HyamPrismicSliceTestimonialsProps,
  HyamPrismicSliceHeroBackgroundMediaProps,
  HyamPrismicSliceLogoSliderProps,
  HyamPrismicButtonProps,
  HyamPrismicDocumentNavBarProps,
  HyamPrismicDocumentNavBar_DrawerProps,
  HyamPrismicLangSwitchRowProps,
  HyamPrismicHeadlinesProps,
  HyamPrismicSliceSocialProofProps,
  HyamPrismicSliceContentProps,
  HyamPrismicSliceHorizontalDividerProps,
  HyamPrismicSliceCallToActionProps,
} from "hyam-prismic/components";

import { HyamLayoutProps } from "hyam-core/components";

export type ComponentsConfig = {
  // hyam-prismic/components
  HyamPrismicSliceTestimonials?: Partial<HyamPrismicSliceTestimonialsProps>;
  HyamPrismicSliceHeroBackgroundMedia?: Partial<HyamPrismicSliceHeroBackgroundMediaProps>;
  HyamPrismicSliceLogoSlider?: Partial<HyamPrismicSliceLogoSliderProps>;
  HyamPrismicDocumentNavBar?: Partial<HyamPrismicDocumentNavBarProps>;
  HyamPrismicDocumentNavBar_Drawer?: Partial<HyamPrismicDocumentNavBar_DrawerProps>;
  HyamPrismicLangSwitchRow?: Partial<HyamPrismicLangSwitchRowProps>;
  HyamPrismicHeadlines?: Partial<HyamPrismicHeadlinesProps>;
  HyamPrismicSliceSocialProof?: Partial<HyamPrismicSliceSocialProofProps>;
  HyamPrismicSliceContent?: Partial<HyamPrismicSliceContentProps>;
  HyamPrismicSliceHorizontalDivider?: Partial<HyamPrismicSliceHorizontalDividerProps>;
  HyamPrismicSliceCallToAction?: Partial<HyamPrismicSliceCallToActionProps>;

  // hyam-prismic/elements
  HyamPrismicButton?: Partial<HyamPrismicButtonProps>;

  // hyam-core/components
  HyamLayout?: Partial<HyamLayoutProps>;
};
