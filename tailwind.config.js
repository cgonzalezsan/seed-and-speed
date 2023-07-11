const colors = require("tailwindcss/colors");
const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./packages/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./slices/**/*.{js,ts,jsx,tsx}",
    "./config/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    fontFamily: {
      sans: ["Graphik", "sans-serif"],
      serif: ["Merriweather", "serif"],
    },
    extend: {
      colors: {
        "hyam-black": colors.black,
        "hyam-white": colors.white,
        "hyam-primary": colors.blue,
        "hyam-secondary": colors.red,
        "hyam-gray": colors.gray,
        "hyam-alert-red": "#EF4444",
      },
      spacing: {
        19: "76px",
        86: "344px",
        "hyam-navbar-h-sm": "76px",
        "hyam-navbar-h-lg": "80px",
        "hyam-navbar-h-xl": "96px",
      },
      // target classes at one breakpoint only and ignore the rest
      // https://morrislaptop.medium.com/a-default-first-approach-with-tailwind-532a249a0b01
      screens: {
        "md-only": { min: defaultTheme.screens.md, max: defaultTheme.screens.lg },
        "md-less": { min: "0px", max: defaultTheme.screens.md },
      },
      aspectRatio: {
        "hyam-169": "16 / 9",
        "hyam-34": "3 / 4",
        "hyam-11": "1 / 1",
      },

      // TODO not working, maybe don't need it, can use css variables instead
      //      It will be nice to define the layout's padding-x and related values here.
      //      Right now they're defined as CSS variables in globals.css
      // spacing: {
      //   gap4: defaultTheme.spacing[4],
      // },
      // spacing: ({ theme }) => ({
      //   gap4: theme("spacing.4"),
      //   gap8: theme("spacing.4"),
      // }),
    },
    safelist: [
      // NOTE In case some classes are not being generated
      // https://tailwindcss.com/docs/content-configuration#safelisting-classes
      //
      // "bg-hyam-secondary-500",
      // "bg-hyam-primary-500",
      // {
      //   pattern: /.*hyam-.*/,
      // },
    ],
  },
  plugins: [
    require("tailwind-scrollbar-hide"),
    function ({ addVariant }) {
      addVariant("children", "& > *");
      addVariant("slider-thumb", ["&::-webkit-slider-thumb", "&::slider-thumb"]);
    },
  ],
};
