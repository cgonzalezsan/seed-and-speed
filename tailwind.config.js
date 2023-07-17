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
      display: ["FHOscar-SemiBold", "sans-serif"],
      sans: ["Rubik", "serif"],
    },
    fontSize: {
      // MARCOS_REVIEW: what does the array do here?
      xs: ["0.75rem", "1rem"],
      sm: ["0.875rem", "1.375rem"],
      base: ["1rem", "1.5rem"],
      xl: ["1.375rem", "1.875rem"],
      "2xl": ["2.75rem", "3.5rem"],
      "3xl": ["3.5rem", "4rem"],
      "4xl": ["5rem", "5rem"],
      "5xl": ["6rem", "6rem"],
      "6xl": ["13.75rem", "13.75rem"],
    },
    extend: {
      fontSize: {
        "m-xs": ["0.625rem", "0.875rem"],
        "m-sm": ["0.75rem", "1rem"],
        "m-base": ["0.875rem", "1.125rem"],
        "m-xl": ["1.25rem", "1.56rem"],
        "m-2xl": ["1.5rem", "1.875rem"],
        "m-3xl": ["1.75rem", "1.75rem"],
        "m-4xl": ["2.5rem", "2.5rem"],
        "m-5xl": ["3.5rem", "3.5rem"],
        "m-6xl": ["6.41rem", "6.41rem"],
      },
      colors: {
        "hyam-black": "#111",
        "hyam-white": colors.white,
        "hyam-primary": {
          100: "#F2F3F2",
          200: "#F3F4F6",
          300: "#D5D8D5",
          400: "#A2A9A2",
          500: "#717A71",
          600: "#C6FE20",
          700: "#424842",
          800: "#2A2D2A",
          900: "#1B1D1B",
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
        "hyam-43": "4 / 3",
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
