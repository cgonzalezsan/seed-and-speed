import { Html, Head, Main, NextScript } from "next/document";

/* USERCENTRICS
   Hyam url: https://admin.usercentrics.eu/#/v2/implementation/script-tag?settingsId=S0AozriP4GPS69

DRAFT
<script id="usercentrics-cmp" src="https://app.usercentrics.eu/browser-ui/latest/loader.js" data-version="preview" data-settings-id="S0AozriP4GPS69" async></script>

LIVE
<script id="usercentrics-cmp" src="https://app.usercentrics.eu/browser-ui/latest/loader.js" data-settings-id="S0AozriP4GPS69" async></script>

*/

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <script
          id="usercentrics-cmp"
          src="https://app.usercentrics.eu/browser-ui/latest/loader.js"
          data-version="preview"
          data-settings-id="S0AozriP4GPS69"
          async
        ></script>
        {/*
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-VT99HFFH65"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-VT99HFFH65');
        `,
          }}
        ></script>
        */}
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
