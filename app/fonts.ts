import localFont from "next/font/local";

export const phantom = localFont({
  src: [
    {
      path: "../node_modules/@hackclub/css-base/dist/fonts/phantom-sans-100.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../node_modules/@hackclub/css-base/dist/fonts/phantom-sans-300.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../node_modules/@hackclub/css-base/dist/fonts/phantom-sans-350.woff2",
      weight: "350",
      style: "normal",
    },
    {
      path: "../node_modules/@hackclub/css-base/dist/fonts/phantom-sans-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../node_modules/@hackclub/css-base/dist/fonts/phantom-sans-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../node_modules/@hackclub/css-base/dist/fonts/phantom-sans-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../node_modules/@hackclub/css-base/dist/fonts/phantom-sans-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../node_modules/@hackclub/css-base/dist/fonts/phantom-sans-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-phantom-src",
  display: "swap",
  preload: false,
});

export const zarathustra = localFont({
  src: "../node_modules/@hackclub/css-base/dist/fonts/zarathustra-400.woff2",
  variable: "--font-zarathustra-src",
  display: "swap",
});
