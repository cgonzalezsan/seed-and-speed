import {
  NewsOverviewSlice,
  NewsTagDocument,
  NewsTagDocumentData,
} from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSliceNewsOverviewStyles,
} from "./styles";
import {
  HyamPrismicButton,
  HyamPrismicImage,
  HyamPrismicLink,
  HyamPrismicRichText,
} from "hyam-prismic/components";

export type ClientPrismicSliceNewsOverviewProps = {
  slice: NewsOverviewSlice;
  styles?: Partial<ClientPrismicSliceNewsOverviewStyles>;
  stylesReplace?: Partial<ClientPrismicSliceNewsOverviewStyles>;
};

type optionsType = {
  month: "short" | "long";
  day: "numeric";
  year: "numeric";
};

const options = {
  month: "short",
  day: "numeric",
  year: "numeric",
};

const _ClientPrismicSliceNewsOverview = (props: ClientPrismicSliceNewsOverviewProps) => {
  const { slice } = props;
  const styles = props.styles as ClientPrismicSliceNewsOverviewStyles;

  //console.log("___ ClientPrismicSliceNewsOverview", slice);

  return (
    <div className={styles.container}>
      <div className={styles.content_container}>
        {slice.items.map((news, index) => {
          return <NewsCard news={news} styles={styles} key={index} />;
        })}
      </div>
    </div>
  );
};

const NewsCard = ({
  news,
  styles,
}: {
  news: ClientPrismicSliceNewsOverviewProps["slice"]["items"][number];
  styles: Partial<ClientPrismicSliceNewsOverviewStyles>;
}) => {
  let date = new Date(news.date as string);
  let formatDate = date.toLocaleDateString("en", options as optionsType);
  const newsTag = (news?.news_tag as any)?.data?.tag_label;

  return (
    <HyamPrismicLink field={news.link} className={styles.card_container}>
      <div className={styles.image_container}>
        <HyamPrismicImage
          field={news.image}
          styles={{ image: "object-cover" }}
          sizesByBreakpoint={{
            sm: 0.5,
            lg: 0.5,
            xl: 0.33,
          }}
        ></HyamPrismicImage>
        {newsTag && (
          <HyamPrismicButton
            styles={{
              container_contained: "absolute bottom-0 m-1 whitespace-nowrap",
              right_icon_container: "hidden",
            }}
          >
            {newsTag}
          </HyamPrismicButton>
        )}
      </div>
      <p className={styles.date}>{formatDate}</p>
      <HyamPrismicRichText motionDisabled field={news.headline}></HyamPrismicRichText>
    </HyamPrismicLink>
  );
};
export const ClientPrismicSliceNewsOverview = withConfigure<
  ClientPrismicSliceNewsOverviewProps,
  ClientPrismicSliceNewsOverviewStyles
>({
  componentName: "ClientPrismicSliceNewsOverview",
  Component: _ClientPrismicSliceNewsOverview,
  moduleStyles,
  // moduleAnimationProps,
});
