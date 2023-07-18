import { entries } from "lodash";
import cn from "classnames";
import { tailwindFullConfig } from "hyam-core/utils/getTailwindTheme";

/* REVIEW_MARCOS: Redifining the theme color here won't work if the theme actually changes in tailwind.config.js. Instead, import the values directly from the tailwind theme. I built an utility for this here: import { tailwindFullConfig } from "hyam-core/utils/getTailwindTheme"; */
const colors = {
  "hyam-black": "#111",
  "hyam-white": "#FFFFFF",
  "hyam-primary": {
    // 100: "#F2F3F2",
    // 200: "#F3F4F6",
    // 300: "#D5D8D5",
    // 400: "#A2A9A2",
    // 500: "#717A71",
    600: "#C6FE20",
    // 700: "#424842",
    // 800: "#2A2D2A",
    // 900: "#1B1D1B",
  },
  "hyam-gray": {
    100: "#F6F8FF",
    200: "rgba(232, 235, 244, 0.73)",
    300: "#E2E4EB",
    400: "#C7C8CF",
    500: "#AAABB0",
    600: "#79797D",
    700: "#48484A",
    800: "#414142",
    900: "#111827",
  },
  "hyam-beige": "#EFEFE9",
  "hyam-light-grey": "#A6A6A2",
  "hyam-grey": "#80807D",
  "hyam-alert-red": "#EF4444",
  "hyam-check-green": "#10B981",
};

const color = Object.entries(colors).map(([name, value]) => {
  if (typeof value != "object") {
    return (
      <>
        <div className="hyam-cols-4 col-span-3 mb-16 overflow-hidden rounded-3xl bg-hyam-white shadow-xl ">
          {/* REVIEW_MARCOS Tailwind doesn't support string concatenation for class names
              Look for "Don’t use props to build class names dynamically" in
              https://tailwindcss.com/docs/content-configuration#dynamic-class-names
          */}

          <div className={`h-32 bg-${name}`}></div>
          <div className="p-4">
            <h4 className="hyam-text-h5 col-span-full mb-2">{name}</h4>
            <p className="hyam-text-body">{value}</p>
          </div>
        </div>
      </>
    );
  }
});

const gradient = Object.entries(colors).map(([name, value]) => {
  if (typeof value == "object") {
    return (
      <>
        <h3 className="hyam-text-h3 col-span-full mb-4">{name}</h3>
        {Object.entries(value).map(([gradient, value]) => {
          return (
            <>
              <div className="hyam-cols-4 col-span-3 mb-16 overflow-hidden  rounded-3xl bg-hyam-white shadow-xl">
                <div className={`h-32 bg-${name}-${gradient}`}></div>
                <div className="p-4">
                  <h4 className="hyam-text-h5 col-span-full mb-2">
                    {name}-{gradient}
                  </h4>
                  <p className="hyam-text-body">{value}</p>
                </div>
              </div>
            </>
          );
        })}
      </>
    );
  }
});

const Theme = () => {
  console.log("__ Tailwind", tailwindFullConfig);
  return (
    <>
      <h1 className="hyam-text-h1 mt-48 mb-40 underline decoration-hyam-primary-600">
        Style Guide
      </h1>
      <div className="hyam-cols">
        <p className="col-span-full col-start-1  mb-20 font-display text-5xl">FH Oscar</p>
        <p className="col-span-full col-start-1 mb-20  font-display text-2xl text-purple-500">
          .font-semibold
        </p>
        <div className="col-span-full mb-32 md:col-start-2">
          <p className="hyam-text-h1 mb-12">[h1] text-5xl</p>
          <p className="hyam-text-h2 mb-12">[h2] text-4xl</p>
          <p className="hyam-text-h3 mb-12">[h3] text-3xl</p>
        </div>
        <p className="col-span-full col-start-1 mb-20 font-sans text-5xl">Rubik</p>
        <p className="col-span-full col-start-1 mb-20  font-display text-2xl text-purple-500">
          .font-regular
        </p>
        <div className="col-span-full mb-32 md:col-start-2">
          <p className="hyam-text-h4 mb-12">[h4] text-2xl</p>
          <p className="hyam-text-h5 mb-12">[h5] text-xl</p>
          <p className="hyam-text-body mb-12">[body] text-base</p>
          <p className="hyam-text-caption mb-12">[caption] text-sm</p>
          <p className="hyam-text-disclaimer mb-12">[disclaimer] text-xs</p>
        </div>

        <p className="col-span-full col-start-1 mb-20  font-display text-2xl text-purple-500">
          .font-light
        </p>
        <div className="col-span-full mb-32 md:col-start-2">
          <p className="hyam-text-h4 mb-12 font-light">[h4] text-2xl</p>
          <p className="hyam-text-h5 mb-12 font-light">[h5] text-xl</p>
          <p className="hyam-text-body mb-12 font-light">[body] text-base</p>
          <p className="hyam-text-caption mb-12 font-light">[caption] text-sm</p>
          <p className="hyam-text-disclaimer mb-12 font-light">[disclaimer] text-xs</p>
        </div>

        <p className="col-span-full col-start-1 mb-20  font-display text-2xl text-purple-500">
          .font-medium
        </p>
        <div className="col-span-full mb-32 md:col-start-2">
          <p className="hyam-text-h4 mb-12 font-medium">[h4] text-2xl</p>
          <p className="hyam-text-h5 mb-12 font-medium">[h5] text-xl</p>
          <p className="hyam-text-body mb-12 font-medium">[body] text-base</p>
          <p className="hyam-text-caption mb-12 font-medium">[caption] text-sm</p>
          <p className="hyam-text-disclaimer mb-12 font-medium">[disclaimer] text-xs</p>
        </div>
      </div>

      <h2 className="hyam-text-h2 mb-20">Colors</h2>
      <div className="hyam-cols mb-40 gap-y-8">
        {color}
        {gradient}
      </div>
      <h2 className="hyam-text-h2 mb-20">Asperct ratios</h2>
      <div className="hyam-cols mb-40 items-end gap-y-8">
        <div className="col-span-3 flex aspect-hyam-169 max-w-sm items-center justify-center  border-2 border-hyam-gray-700 bg-hyam-gray-200 text-center">
          <p className="hyam-text-h3">16:9</p>
        </div>
        <div className="col-span-3 flex aspect-hyam-34 max-w-sm items-center  justify-center border-2 border-hyam-gray-700 bg-hyam-gray-200 text-center">
          <p className="hyam-text-h3">3:4</p>
        </div>
        <div className="col-span-3 flex aspect-hyam-43 max-w-sm items-center  justify-center border-2 border-hyam-gray-700 bg-hyam-gray-200 text-center">
          <p className="hyam-text-h3">4:3</p>
        </div>
        <div className="col-span-3 flex aspect-hyam-11 max-w-sm items-center  justify-center border-2 border-hyam-gray-700 bg-hyam-gray-200 text-center">
          <p className="hyam-text-h3">1:1</p>
        </div>
      </div>

      {/* based on this tailwind config, generate all the colors, example: bg-hyam-gray-400  */}
      <p className="hidden">
        bg-hyam-black bg-hyam-white bg-hyam-primary-100 bg-hyam-primary-200
        bg-hyam-primary-300 bg-hyam-primary-400 bg-hyam-primary-500 bg-hyam-primary-600
        bg-hyam-primary-700 bg-hyam-primary-800 bg-hyam-primary-900 bg-hyam-gray-100
        bg-hyam-gray-200 bg-hyam-gray-300 bg-hyam-gray-400 bg-hyam-gray-500
        bg-hyam-gray-600 bg-hyam-gray-700 bg-hyam-gray-800 bg-hyam-gray-900 bg-hyam-beige
        bg-hyam-light-grey bg-hyam-grey bg-hyam-alert-red bg-hyam-check-green
      </p>
    </>
  );
};

export default Theme;
