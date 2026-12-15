/** Public listing details from Google Maps (Ensō Cafe, Navsari). */
export const BUSINESS = {
  name: "Ensō Cafe",
  rating: 4.5,
  reviewCount: 115,
  priceRange: "₹200–1,000",
  priceRangeNote: "per person · reported by diners on Google",
  phone: "+919712035799",
  phoneDisplay: "097120 35799",
  instagram:
    "https://www.instagram.com/enso_nvs?igsh=azc3MzdscmQ3cDgz",
  address: {
    line1:
      "Shop no. 8, Trident Apartment, Vajpayee Udyan Rd, beside Parsi Garden",
    area: "Lunsikui, Navsari, Gujarat 396445",
    plusCode: "WWVR+88 Navsari, Gujarat",
  },
  coordinates: { lat: 20.943371, lng: 72.940864 },
  hours: {
    label: "Daily",
    open: "11:00 AM",
    close: "11:30 PM",
  },
  services: [
    "Dine-in",
    "Kerbside pickup",
    "No-contact delivery",
  ] as const,
  tags: ["LGBTQ+ friendly", "Women-owned"] as const,
  mapsEmbedQuery:
    "Shop+no.8+Trident+Apartment+Vajpayee+Udyan+Rd+beside+Parsi+Garden+Lunsikui+Navsari+Gujarat+396445",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=20.943371,72.940864",
  reviewSummary:
    "Guests love the delicious coffee, hummus & pita, and caramel tiramisu — plus a welcoming ambiance, fresh food, and friendly staff.",
} as const;