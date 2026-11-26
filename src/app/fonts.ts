import localFont from "next/font/local";

export const abrilFatface = localFont({
  src: "/fonts/AbrilFatface-Regular.ttf",
  display: "swap",
  variable: "--font-abril-fatface",
  style: "normal",
  weight: "400",
});

export const openSans = localFont({
  src: [
    {
      path: "/fonts/OpenSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "/fonts/OpenSans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "/fonts/OpenSans-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-open-sans",
  style: "normal",
  weight: "400 600",
});
