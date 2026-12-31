import shopIcon from "@assets/icon_shop.png";
import shoppingIcon from "@assets/Icon-Shopping bag.png";
import saleIcon from "@assets/Icon-Sale.png";
import moneyBagIcon from "@assets/Icon-Moneybag.png";

import iconDelivery from "@assets/icon-delivery-w.png";
import iconSecure from "@assets/Icon-secure.png";
import iconCustomer from "@assets/Icon-Customer service.png";

export const aboutStats = [
  {
    id: 1,
    value: "10.5k",
    label: "Sellers active on our site",
    icon: shopIcon,
    featured: false,
  },
  {
    id: 2,
    value: "33k",
    label: "Monthly product sales",
    icon: saleIcon,
    featured: true,
  },
  {
    id: 3,
    value: "45k",
    label: "Customers active on our site",
    icon: shoppingIcon,
    featured: false,
  },
  {
    id: 4,
    value: "25k",
    label: "Annual gross sales on our site",
    icon: moneyBagIcon,
    featured: false,
  },
];

export const aboutServices = [
  {
    id: 1,
    title: "FREE AND FAST DELIVERY",
    description: "Free delivery for all orders over $140",
    icon: iconDelivery,
  },
  {
    id: 2,
    title: "24/7 CUSTOMER SERVICE",
    description: "Friendly 24/7 customer support",
    icon: iconCustomer,
  },
  {
    id: 3,
    title: "MONEY BACK GUARANTEE",
    description: "We return money within 30 days",
    icon: iconSecure,
  },
];
