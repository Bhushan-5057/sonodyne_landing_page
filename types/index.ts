import type { IconType } from "react-icons";

export type Product = {
  title: string;
  category: string;
  image: string;
  accent: string;
};

export type Feature = {
  title: string;
  description: string;
  icon: IconType;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};
