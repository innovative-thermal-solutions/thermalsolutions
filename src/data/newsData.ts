export interface NewsPost {
  id: string;
  headline: string;
  date: string;
  location?: string;
  category: string;
  paragraphs: string[];
  tags: string[];
  videoUrl?: string;
  thumbnailUrl?: string;
  linkedinUrl: string;
}

export const LINKEDIN_COMPANY_URL = "https://www.linkedin.com/company/its-cooling/";

export const NEWS_POSTS: NewsPost[] = [
  {
    id: "electronica-2026-munich",
    headline: "A glimpse into our time in Germany!",
    date: "November 30, 2026",
    location: "Munich, Germany",
    category: "LinkedIn Update · electronica 2026",
    paragraphs: [
      "A glimpse into our time in Germany! 🇩🇪",
      "From the exhibition halls of electronica 2026 to the streets of Munich, here's a look at our team's experience both on and off the show floor.",
      "A memorable trip filled with valuable industry connections, new opportunities, and the chance to explore one of Germany's most beautiful cities.",
    ],
    tags: [
      "#ITSCooling",
      "#InnovativeThermalSolutions",
      "#electronica2026",
      "#Munich",
      "#Germany",
      "#TeamITS",
      "#ThermalManagement",
      "#ElectronicsCooling",
      "#PowerElectronics",
      "#HeatSinks",
      "#LiquidCooling",
      "#ColdPlates",
      "#AdvancedManufacturing",
    ],
    videoUrl: "/videos/news/electronica-2026-munich.mp4",
    thumbnailUrl: "/images/news/electronica-2026-thumb.jpg",
    linkedinUrl:
      "https://www.linkedin.com/posts/its-cooling_itscooling-innovativethermalsolutions-activity-7533187026968326144-e-1o",
  },
];
