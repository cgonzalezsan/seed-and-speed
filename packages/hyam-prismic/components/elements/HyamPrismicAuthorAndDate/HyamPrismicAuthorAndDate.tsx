import dayjs from "dayjs";
import { PrismicNextImage } from "@prismicio/next";
import { AuthorDocument } from ".slicemachine/prismicio";
import { constants, styles as moduleStyles } from "./styles";
import { mergeStyles } from "hyam-core/utils";

export type HyamPrismicAuthorAndDateProps = {
  author: AuthorDocument;
  date: string | null;
  styles?: Record<string, string>;
};

export const HyamPrismicAuthorAndDate = ({
  author,
  date,
  styles: propsStyles = {},
}: HyamPrismicAuthorAndDateProps) => {
  const styles = mergeStyles(moduleStyles, propsStyles);

  if (!author?.data) return <div>HyamPrismicAuthorAndDate Incomplete data</div>;

  return (
    <div className={styles.container}>
      <PrismicNextImage
        width={constants.avatar_width}
        height={constants.avatar_width}
        className={styles.avatar}
        field={author.data?.avatar}
      />
      <div className={styles.data_container}>
        <div className={styles.name}>
          {author.data?.first_name} {author.data?.last_name}
        </div>
        <div className={styles.date}>{dayjs(date).format("MMM D, YYYY")}</div>
      </div>
    </div>
  );
};
