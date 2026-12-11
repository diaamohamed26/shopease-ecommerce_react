export interface NavigationItem {
  label: string;
  path: string;
}

export const navigation: NavigationItem[] = [
  {
    label: "New In",
    path: "/shop?sort=newest",
  },
  {
    label: "Women",
    path: "/shop?category=Women",
  },
  {
    label: "Men",
    path: "/shop?category=Men",
  },
  {
    label: "Home & Living",
    path: "/shop?category=Home%20%26%20Living",
  },
  {
    label: "Deals",
    path: "/shop?deals=true",
  },
];

export const footerNavigation = {
  quickLinks: [
    { label: "New In", path: "/shop" },
    { label: "Best Sellers", path: "/shop?sort=popular" },
    { label: "Deals", path: "/shop?deals=true" },
    { label: "Track Order", path: "/orders" },
    { label: "Contact Us", path: "/contact" },
  ],

  customerCare: [
    { label: "FAQs", path: "/faq" },
    { label: "Shipping Policy", path: "/shipping" },
    { label: "Returns & Refunds", path: "/returns" },
    { label: "Terms & Conditions", path: "/terms" },
    { label: "Privacy Policy", path: "/privacy" },
  ],
};
