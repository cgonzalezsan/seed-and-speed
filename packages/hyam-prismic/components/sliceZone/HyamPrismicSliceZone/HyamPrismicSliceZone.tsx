import _ from "lodash";
import { SliceZone, SliceZoneLike } from "@prismicio/react";
import { components } from "root/slices";

export type SliceTypeKey = keyof typeof components;

export type SlicesStyles = Partial<Record<SliceTypeKey, Record<string, string>>>;

export type SlicesConfig = {
  styles: SlicesStyles;
};

type CustomizedComponents = Record<SliceTypeKey, any>;

/**
 * Solution for customizing slices. As of the writing of this, Prismic doesn't
 * support defining custom props for SliceZone slices.
 */
const getCustomizedComponents = (propsSlicesStyles: SlicesStyles) => {
  return _.mapValues(components, (Component, key: SliceTypeKey) => {
    if (!Component) return null;

    const customProps = {
      styles: propsSlicesStyles?.[key] || {},
    };

    return (props: any) => <Component {...props} {...customProps} />;
  }) as CustomizedComponents;
};

export type HyamPrismicSliceZoneProps = {
  slices: SliceZoneLike;
  slicesStyles?: SlicesStyles;
  slicesStylesReplace?: SlicesStyles;
};

export const HyamPrismicSliceZone = ({
  slices,
  slicesStyles: propsSlicesStyles = {},
}: HyamPrismicSliceZoneProps) => {
  const components = getCustomizedComponents(propsSlicesStyles);

  return <SliceZone slices={slices} components={components} />;
};
