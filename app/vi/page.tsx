import type { Metadata } from "next";
import Home from "../Home";
import { copy } from "../content";

export const metadata: Metadata = {
  title: copy.vi.pageTitle,
  description: copy.vi.pageDescription,
  alternates: {
    canonical: "https://visaucr.com/vi",
    languages: {
      en: "https://visaucr.com/",
      vi: "https://visaucr.com/vi",
    },
  },
};

export default function VietnameseHome() {
  return <Home initialLanguage="vi" />;
}
