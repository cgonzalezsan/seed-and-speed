import { entries } from "lodash";
import cn from "classnames";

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
        <div className="shadow-xl col-span-3 hyam-cols-4 bg-hyam-white rounded-3xl overflow-hidden mb-16">
          {/* REVIEW_MARCOS Tailwind doesn't support string concatenation for class names
              Look for "Don’t use props to build class names dynamically" in
              https://tailwindcss.com/docs/content-configuration#dynamic-class-names
          */}

          <div className={`h-32 bg-${name}`}></div>
          <div className="p-4">
            <h4 className="hyam-text-h5 col-span-full mb-2">{name}</h4>
            <p className="hyam-text-body-normal">{value}</p>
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
              <div className="shadow-xl col-span-3 hyam-cols-4 bg-hyam-white  rounded-3xl overflow-hidden mb-16">
                <div className={`h-32 bg-${name}-${gradient}`}></div>
                <div className="p-4">
                  <h4 className="hyam-text-h5 col-span-full mb-2">
                    {name}-{gradient}
                  </h4>
                  <p className="hyam-text-body-normal">{value}</p>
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
  return (
    <>
      <h1 className="hyam-text-h1 underline decoration-hyam-primary-600 mt-16 mb-40">
        Style Guide
      </h1>
      <div className="hyam-cols">
        <p className="font-display text-5xl  col-start-1 col-span-full mb-20">FH Oscar</p>
        <div className="md:col-start-2 col-span-full mb-32">
          <p className="hyam-text-h1 mb-12">[h1] text-5xl</p>
          <p className="hyam-text-h2 mb-12">[h2] text-4xl</p>
          <p className="hyam-text-h3 mb-12">[h3] text-3xl</p>
        </div>
        <p className="font-sans text-5xl col-start-1 col-span-full mb-20">Rubik</p>
        <div className="md:col-start-2 col-span-full mb-32">
          <p className="hyam-text-h4 mb-12">[h4] text-2xl</p>
          <p className="hyam-text-h5 mb-12">[h5] text-xl</p>
          {/* REVIEW_MARCOS Replace hyam-text-normal by hyam-text-body-normal */}
          <p className="hyam-text-normal mb-12">[body] text-base</p>
          <p className="hyam-text-caption mb-12">[caption] text-sm</p>
          <p className="hyam-text-xs mb-12">[disclaimer] text-xs</p>
        </div>
      </div>

      <h2 className="hyam-text-h2 mb-20">Colors</h2>
      <div className="hyam-cols gap-y-8 mb-40">
        {color}
        {gradient}
      </div>
      <h2 className="hyam-text-h2 mb-20">Asperct ratios</h2>
      <div className="hyam-cols gap-y-8 mb-40 items-end">
        <div className="aspect-hyam-169 col-span-3 max-w-sm bg-hyam-gray-200 border-2 border-hyam-gray-700  text-center flex justify-center items-center">
          <p className="hyam-text-h3">16:9</p>
        </div>
        <div className="aspect-hyam-34 col-span-3 max-w-sm bg-hyam-gray-200 border-2  border-hyam-gray-700 text-center flex justify-center items-center">
          <p className="hyam-text-h3">3:4</p>
        </div>
        <div className="aspect-hyam-43 col-span-3 max-w-sm bg-hyam-gray-200 border-2  border-hyam-gray-700 text-center flex justify-center items-center">
          <p className="hyam-text-h3">4:3</p>
        </div>
        <div className="aspect-hyam-11 col-span-3 max-w-sm bg-hyam-gray-200 border-2  border-hyam-gray-700 text-center flex justify-center items-center">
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
