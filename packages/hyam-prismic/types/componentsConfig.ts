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
  HyamPrismicSliceHeroSimpleProps,
  HyamPrismicSliceRichTextProps,
  HyamPrismicSliceFaqsProps,
  HyamPrismicDocumentFooterProps,
  HyamPrismicSliceFooterLinkColumnProps,
  HyamPrismicBadgeProps,
  HyamPrismicSliceIFrameProps,
  HyamPrismicPortfolioCompanyTagsProps,
  HyamPrismicSliceFeaturesProps,
  HyamPrismicSliceHeroSplitProps,
  HyamPrismicSliceJobsOverviewProps,
  HyamPrismicSliceShowcaseProps,
  HyamPrismicSliceSuccessStoriesProps,
  HyamPrismicSlicePortfolioCompanyFeaturedProps,
} from "hyam-prismic/components";

import { HyamLayoutProps, HyamPage404Props } from "hyam-core/components";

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
  HyamPrismicSliceHeroSimple?: Partial<HyamPrismicSliceHeroSimpleProps>;
  HyamPrismicSliceRichText?: Partial<HyamPrismicSliceRichTextProps>;
  HyamPrismicSliceFaqs?: Partial<HyamPrismicSliceFaqsProps>;
  HyamPrismicDocumentFooter?: Partial<HyamPrismicDocumentFooterProps>;
  HyamPrismicSliceFooterLinkColumn?: Partial<HyamPrismicSliceFooterLinkColumnProps>;
  HyamPrismicSliceIFrame?: Partial<HyamPrismicSliceIFrameProps>;
  HyamPrismicPortfolioCompanyTags?: Partial<HyamPrismicPortfolioCompanyTagsProps>;
  HyamPrismicSliceFeatures?: Partial<HyamPrismicSliceFeaturesProps>;
  HyamPrismicSliceHeroSplit?: Partial<HyamPrismicSliceHeroSplitProps>;
  HyamPrismicSliceJobsOverview?: Partial<HyamPrismicSliceJobsOverviewProps>;
  HyamPrismicSliceShowcase?: Partial<HyamPrismicSliceShowcaseProps>;
  HyamPrismicSliceSuccessStories?: Partial<HyamPrismicSliceSuccessStoriesProps>;
  HyamPrismicSlicePortfolioCompanyFeatured?: Partial<HyamPrismicSlicePortfolioCompanyFeaturedProps>;
  // hyam-prismic/elements
  HyamPrismicButton?: Partial<HyamPrismicButtonProps>;
  HyamPrismicBadge?: Partial<HyamPrismicBadgeProps>;

  // hyam-core/components
  HyamLayout?: Partial<HyamLayoutProps>;
  HyamPage404?: Partial<HyamPage404Props>;
};
