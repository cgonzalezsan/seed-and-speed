import _ from "lodash";
import { useState } from "react";
import {
  JobsOverviewSlice,
  JobPostDocument,
  JobsOverviewSliceDefaultItem,
} from ".slicemachine/prismicio";
import { styles as moduleStyles, HyamPrismicSliceJobsOverviewStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";
import {
  HyamPrismicJobCard,
  HyamPrismicHeadlines,
  HyamPrismicBadgeSelectRow,
} from "hyam-prismic/components";

type Defaults = {};
type ConfigureProps = {
  styles?: Partial<HyamPrismicSliceJobsOverviewStyles>;
  stylesReplace?: Partial<HyamPrismicSliceJobsOverviewStyles>;
  defaults?: Defaults;
};
const config = {
  styles: moduleStyles,
  defaults: {} as Defaults,
};
const configure = ({
  styles = {},
  stylesReplace = {},
  defaults = {},
}: ConfigureProps) => {
  config.styles = mergeStyles(
    moduleStyles,
    styles,
    stylesReplace,
    "HyamPrismicSliceJobsOverview",
  );
  config.defaults = { ...config.defaults, ...defaults };
};

export type HyamPrismicSliceJobsOverviewProps = {
  slice: JobsOverviewSlice;
  styles?: Partial<HyamPrismicSliceJobsOverviewStyles>;
  stylesReplace?: Partial<HyamPrismicSliceJobsOverviewStyles>;
};

const getAllDepartments = (items: JobsOverviewSliceDefaultItem[]) => {
  return _.uniq(
    _.map(items, (item) => (item as any)?.job_post?.data?.department?.data?.department),
  ) as string[];
};

const filterItems = (items: JobsOverviewSliceDefaultItem[], selected: string) => {
  // TODO get All from locale
  if (selected === "All") return items;

  const filtered = _.filter(items, (item) => {
    const department = (item as any)?.job_post?.data?.department?.data?.department;
    return department === selected;
  });

  return filtered;
};

export const HyamPrismicSliceJobsOverview = (
  props: HyamPrismicSliceJobsOverviewProps,
) => {
  const {
    styles: propsStyles = {},
    slice,
    stylesReplace: propsStylesReplace = {},
  } = props;
  const { primary, items } = slice;
  const styles = mergeStyles(
    config.styles,
    propsStyles,
    propsStylesReplace,
    "HyamPrismicSliceJobsOverview",
  );

  // TODO get All from locale
  //      use some id instead of label (All) here?
  const [itemsFiltered, setItemsFiltered] = useState(items);

  return (
    <div className={styles.container}>
      <div className={styles.primary_container}>
        <HyamPrismicHeadlines slice={slice} layout="Left" />
        <HyamPrismicBadgeSelectRow
          labels={getAllDepartments(items)}
          onClick={(selected) => setItemsFiltered(filterItems(items, selected))}
        />
      </div>
      <div className={styles.items_container}>
        {_.map(itemsFiltered, (item, i) => (
          <HyamPrismicJobCard
            layout="Rows"
            key={i}
            document={item.job_post as any as JobPostDocument}
            button={{
              label: primary.job_post_button_label,
              url: (item.job_post as any as JobPostDocument)?.url,
            }}
          />
        ))}
      </div>
    </div>
  );
};

HyamPrismicSliceJobsOverview.configure = configure;
