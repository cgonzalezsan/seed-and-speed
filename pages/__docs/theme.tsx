import { entries } from "lodash";
import cn from "classnames";
import { tailwindFullConfig } from "hyam-core/utils/getTailwindTheme";

const colors: { name: string; display: string; value: string }[] = [
  {
    name: "hyam-black",
    display: "bg-hyam-black",
    value: "#111",
  },
  {
    name: "hyam-white",
    display: "bg-hyam-white",
    value: "#FFFFFF",
  },

  {
    name: "hyam-beige",
    display: "bg-hyam-beige",
    value: "#EFEFE9",
  },
  {
    name: "hyam-light-grey",
    display: "bg-hyam-light-grey",
    value: "#A6A6A2",
  },
  {
    name: "hyam-grey",
    display: "bg-hyam-grey",
    value: "#80807D",
  },
  {
    name: "hyam-alert-red",
    display: "bg-hyam-alert-red",
    value: "#EF4444",
  },
  {
    name: "hyam-check-green",
    display: "bg-hyam-check-green",
    value: "#10B981",
  },
];

const gradients: [string, { name: string; display: string; value: string }[]][] = [
  [
    "hyam-primary",
    [
      {
        name: "hyam-primary-600",
        display: "bg-hyam-primary-600",
        value: "#C6FE20",
      },
    ],
  ],
  [
    "hyam-gray",
    [
      {
        name: "hyam-gray-100",
        display: "bg-hyam-gray-100",
        value: "#F3F4F6",
      },
      {
        name: "hyam-gray-200",
        display: "bg-hyam-gray-200",
        value: "#E5E7EB",
      },
      {
        name: "hyam-gray-300",
        display: "bg-hyam-gray-300",
        value: "#D1D5DB",
      },
      {
        name: "hyam-gray-400",
        display: "bg-hyam-gray-400",
        value: "#9CA3AF",
      },
      {
        name: "hyam-gray-500",
        display: "bg-hyam-gray-500",
        value: "#6B7280",
      },
      {
        name: "hyam-gray-600",
        display: "bg-hyam-gray-600",
        value: "#4B5563",
      },
      {
        name: "hyam-gray-700",
        display: "bg-hyam-gray-700",
        value: "#374151",
      },
      {
        name: "hyam-gray-800",
        display: "bg-hyam-gray-800",
        value: "#1F2937",
      },
      {
        name: "hyam-gray-900",
        display: "bg-hyam-gray-900",
        value: "#111827",
      },
    ],
  ],
];

const color = colors.map(({ name, display, value }) => {
  return (
    <>
      <div className="hyam-cols-4 col-span-3 mb-16 overflow-hidden rounded-3xl bg-hyam-white shadow-xl ">
        <div className={cn("h-32", display)}></div>
        <div className="p-4">
          <h4 className="hyam-text-h5 col-span-full mb-2">{name}</h4>
          <p className="hyam-text-body">{value}</p>
        </div>
      </div>
    </>
  );
});

const gradient = gradients.map(([name, colors]) => {
  return (
    <>
      <h3 className="hyam-text-h3 col-span-full mb-4">{name}</h3>
      {colors.map(({ name, display, value }) => {
        return (
          <>
            <div className="hyam-cols-4 col-span-3 mb-16 overflow-hidden rounded-3xl bg-hyam-white shadow-xl ">
              <div className={cn("h-32", display)}></div>
              <div className="p-4">
                <h4 className="hyam-text-h5 col-span-full mb-2">{name}</h4>
                <p className="hyam-text-body">{value}</p>
              </div>
            </div>
          </>
        );
      })}
    </>
  );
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
        <div className="col-span-full mb-32 font-normal md:col-start-2">
          <p className="hyam-text-h4 mb-12 font-normal">[h4] text-2xl</p>
          <p className="hyam-text-h5 mb-12 font-normal">[h5] text-xl</p>
          <p className="hyam-text-body mb-12 font-normal">[body] text-base</p>
          <p className="hyam-text-caption mb-12 font-normal">[caption] text-sm</p>
          <p className="hyam-text-disclaimer mb-12 font-normal">[disclaimer] text-xs</p>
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
    </>
  );
};

export default Theme;
