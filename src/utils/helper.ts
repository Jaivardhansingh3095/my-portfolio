import type { Variants } from "motion";

export const menuLinks: { label: string; dest: string }[] = [
  {
    label: "work",
    dest: "/#work",
  },
  {
    label: "experience",
    dest: "/#experience",
  },
  {
    label: "skills",
    dest: "/#skills",
  },
  {
    label: "connect",
    dest: "/#connect",
  },
];

export const scrollVariants: Variants = {
  offscreen: {
    y: 40,
    opacity: 0,
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export const scrollVariants2: Variants = {
  offscreen: {
    y: 40,
    opacity: 0,
  },
  onscreen: {
    y: 0,
    opacity: 1,
  },
};

export const bkImages: { srcLow: string; srcHigh: string; alt: string }[] = [
  {
    srcLow: "/img/burgerkilla/bk_home_low.webp",
    srcHigh: "/img/burgerkilla/bk_home_high.webp",
    alt: "burger killa home page image",
  },
  {
    srcLow: "/img/burgerkilla/bk_about_low.webp",
    srcHigh: "/img/burgerkilla/bk_about_high.webp",
    alt: "burger killa about page image",
  },
  {
    srcLow: "/img/burgerkilla/bk_menu_low.webp",
    srcHigh: "/img/burgerkilla/bk_menu_high.webp",
    alt: "burger killa menu page image",
  },
  {
    srcLow: "/img/burgerkilla/bk_login_low.webp",
    srcHigh: "/img/burgerkilla/bk_login_high.webp",
    alt: "burger killa login page image",
  },
  {
    srcLow: "/img/burgerkilla/bk_address_low.webp",
    srcHigh: "/img/burgerkilla/bk_address_high.webp",
    alt: "burger killa address page image",
  },
  {
    srcLow: "/img/burgerkilla/bk_checkout_low.webp",
    srcHigh: "/img/burgerkilla/bk_checkout_high.webp",
    alt: "burger killa checkout page image",
  },
  {
    srcLow: "/img/burgerkilla/bk_payment_low.webp",
    srcHigh: "/img/burgerkilla/bk_payment_high.webp",
    alt: "burger killa payment page image",
  },
];

export const keytyppImages: { srcLow: string; srcHigh: string; alt: string }[] =
  [
    {
      srcLow: "/img/keytypp/keytypp_home_low.webp",
      srcHigh: "/img/keytypp/keytypp_home_high.webp",
      alt: "keytypp home page",
    },
    {
      srcLow: "/img/keytypp/keytypp_home_theme_low.webp",
      srcHigh: "/img/keytypp/keytypp_home_theme_high.webp",
      alt: "keytypp new theme home page",
    },
    {
      srcLow: "/img/keytypp/keytypp_setting_low.webp",
      srcHigh: "/img/keytypp/keytypp_setting_high.webp",
      alt: "keytypp setting page",
    },
    {
      srcLow: "/img/keytypp/keytypp_custom_text_low.webp",
      srcHigh: "/img/keytypp/keytypp_custom_text_high.webp",
      alt: "keytypp custom text modal",
    },
    {
      srcLow: "/img/keytypp/keytypp_test_duration_low.webp",
      srcHigh: "/img/keytypp/keytypp_test_duration_high.webp",
      alt: "keytypp test duration modal",
    },
  ];
