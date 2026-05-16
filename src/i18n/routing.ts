import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ar", "fr"],
  defaultLocale: "ar",
  localePrefix: "as-needed",   // AR at /, FR at /fr/...
  localeDetection: false,       // Never redirect based on browser Accept-Language
  pathnames: {
    "/": "/",
    "/about": {
      ar: "/من-نحن",
      fr: "/a-propos",
    },
    "/services": {
      ar: "/الخدمات",
      fr: "/services",
    },
    "/contact": {
      ar: "/اتصل-بنا",
      fr: "/contact",
    },
  },
});

export type Pathname = keyof typeof routing.pathnames;
