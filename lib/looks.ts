// Names, order and free/unlock status mirror `Look.swift` in the app. The images in
// public/looks are one CC0 photo (Sea Cliff Bridge, Unsplash via Wikimedia Commons) rendered
// through the app's own look code.
export type Look = { slug: string; name: string; free?: boolean };

export const LOOKS: Look[] = [
  { slug: "none", name: "None", free: true },
  { slug: "amberpunch", name: "Amberpunch" },
  { slug: "sunbleach", name: "Sunbleach" },
  { slug: "daylight", name: "Daylight", free: true },
  { slug: "sunwashed", name: "Sunwashed" },
  { slug: "punch", name: "Punch" },
  { slug: "sepia-sun", name: "Sepia Sun" },
  { slug: "ember", name: "Ember" },
  { slug: "silver", name: "Silver", free: true },
  { slug: "soft-mono", name: "Soft Mono" },
  { slug: "cinema-warm", name: "Cinema Warm" },
  { slug: "teal-orange", name: "Teal & Orange" },
  { slug: "portrait", name: "Portrait", free: true },
  { slug: "vivid-slide", name: "Vivid Slide" },
  { slug: "clean-slide", name: "Clean Slide" },
  { slug: "tungsten-night", name: "Tungsten Night" },
];
