export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  detail: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "jay",
    quote:
      "Amazing coffee and caramel tiramisu — peaceful vibe and friendly staff. One of the best cafe experiences in Navsari.",
    name: "Jay G.",
    detail: "Local Guide · Google Maps",
  },
  {
    id: "yuvraj",
    quote:
      "Affogato was perfect and the space feels so aesthetic. Ideal for slow evenings with friends.",
    name: "Yuvrajsinh",
    detail: "Local Guide · 5★ review",
  },
  {
    id: "cp",
    quote:
      "Ambience 10/10. Calm, beautiful, and great for working or unwinding with specialty coffee.",
    name: "CP",
    detail: "Local Guide · 5★ review",
  },
  {
    id: "maps-summary",
    quote:
      "Guests rave about delicious coffee, fresh bites, and a welcoming atmosphere — a true neighborhood favorite.",
    name: "Google review themes",
    detail: `${4.5}★ · 115+ reviews`,
  },
];