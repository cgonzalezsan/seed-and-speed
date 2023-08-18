import { NewsOverviewSlice, NewsOverviewSliceDefaultItem } from ".slicemachine/prismicio";
import { withConfigure } from "hyam-core/utils/withConfigure";
import {
  styles as moduleStyles,
  // animationProps as moduleAnimationProps,
  ClientPrismicSliceNewsOverviewStyles,
} from "./styles";
import { HyamPrismicImage, HyamPrismicRichText } from "hyam-prismic/components";
import { HyamGridZigZag } from "hyam-core/components";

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
      <div className="hidden sm:block">
        <HyamGridZigZag
          items={slice.items.map((news, index) => {
            return <NewsCard news={news} key={index} />;
          })}
        />
      </div>
      <div className="block sm:hidden">
        {slice.items.map((news, index) => {
          return <NewsCard news={news} key={index} />;
        })}
      </div>
    </div>
  );
};
//Todo remove any
const NewsCard = ({ news }: any) => {
  let date = new Date(news.date as string);
  let formatDate = date.toLocaleDateString("en", options as optionsType);
  return (
    <div className="mb-10 sm:mb-0 sm:px-2">
      <div className="mb-4 aspect-hyam-169 overflow-hidden">
        <HyamPrismicImage
          field={news.image}
          styles={{ image: "object-cover" }}
        ></HyamPrismicImage>
      </div>
      <p className="hyam-text-caption mb-1 text-hyam-gray-400">{formatDate}</p>
      <HyamPrismicRichText animation={false} field={news.headline}></HyamPrismicRichText>
    </div>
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
