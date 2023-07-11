## Customize Styling

- Use Tailwind global CSS: `styles/global.css`
- Globally customize slices: `config/slices/`
- Customize slices for specific cases: `<HyamPrismicSliceZone/>` with `<HyamPrismicSliceZone slicesConfig={customSlicesConfig}/>`. Example:

  ```
  import styles from "./styles";

  ...

  <HyamPrismicSliceZone
    slices={page.data.slices}
    slicesConfig={{
      logo_slider: {
        styles: { container: styles.logoSliderContainer },
      },
    }}
  />
  ```
- Form more advanced customizations just create a new component and replace the slices config


## Styling Conventions

### Variants
For styling variations based on variants use a map mapping the Prismic variant name to the style name.
  ```
  const layout = primary.layout || "Left";

  const styles_content = {
    Right: styles.content_right,
    Left: styles.content_left,
    Center: styles.content_center,
  }[layout];

  <div className={styles_content}>

  ```

### Re-using common styles in styles.ts
  ```
  const logo_container = cn(
    "bg-hyam-gray-100",
    "cursor-pointer",
    "hover:bg-hyam-gray-200"
  );

  ...

  export const styles = {
    logo_container_full_grid: cn(
      logo_container,
      "md:col-span-2",
      "flex",
      "justify-center",
      "items-center",
      "aspect-hyam-169",
      "bg-hyam-gray-100"
    ),
    ...
  }
  ```


## Prismic + Next.js localization
- https://prismic.io/docs/define-paths-nextjs
- https://prismic.io/docs/multilingual-templating-nextjs
- https://nextjs.org/docs/advanced-features/i18n-routing


## Code Generator

### Create new slice:
`hygen prismic-slice new`
### Create new document:
`hygen prismic-document new`
### Create new element:
`hygen prismic-element new`


