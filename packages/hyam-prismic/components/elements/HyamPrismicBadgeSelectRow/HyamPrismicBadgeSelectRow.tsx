import _ from "lodash";
import { useEffect, useState } from "react";
import { mergeStyles } from "hyam-core/utils";
import { styles as moduleStyles, HyamPrismicBadgeSelectRowStyles } from "./styles";
import { HyamPrismicBadge } from "hyam-prismic/components";

export type HyamPrismicBadgeSelectRowProps = {
  styles?: Partial<HyamPrismicBadgeSelectRowStyles>;
  labels: string[];
  onClick?: (selected: string) => void;
};

export const HyamPrismicBadgeSelectRow = (props: HyamPrismicBadgeSelectRowProps) => {
  const { styles: propsStyles = {}, labels: _labels, onClick = _.noop } = props;
  const styles = mergeStyles(moduleStyles, propsStyles);
  const [selected, setSelected] = useState(0);

  // TODO get localized "All" from locale
  const labels = ["All", ..._labels];

  return (
    <div className={styles.container}>
      {_.map(labels, (label, i) => {
        const isSelected = i === selected;

        return (
          <HyamPrismicBadge
            styles={{
              container_gray: styles.badge_container,
              container_primary: styles.badge_container,
            }}
            // NOTE_CHRIS sometimes merging styles (using styles prop) doens't
            // override certain styles. It's something related to Tailwind
            // and/or CSS override rules. In these cases, an option is to use
            // stylesReplace and completely replace the components styles.
            stylesReplace={{
              label_primary: styles.badge_label_primary,
              label_gray: styles.badge_label_gray,
            }}
            key={i}
            label={label}
            color={isSelected ? "Primary" : "Gray"}
            onClick={() => {
              setSelected(i);
              onClick(label);
            }}
          />
        );
      })}
    </div>
  );
};
