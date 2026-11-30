export interface FswWeldingVideo {
  id: string;
  tag: string;
  title: string;
  description: string;
  src: string;
  poster?: string;
}

/**
 * Add new Friction Stir Welding videos here.
 * Place the .mp4 file inside `public/videos/` (or `public/assets/`) and add an entry below.
 */
export const FSW_WELDING_VIDEOS: FswWeldingVideo[] = [
  {
    id: "fsw-process-cell",
    tag: "01 // FSW CELL",
    title: "In-House Friction Stir Welding Cell",
    description:
      "Continuous rotating FSW tool generating frictional heat and plastic deformation to produce void-free solid-state seams.",
    src: "/assets/fsw-demonstration.mp4",
    poster: "/assets/fsw-demonstration-poster.webp",
  },
  {
    id: "fsw-seam-cycle",
    tag: "02 // PRODUCTION RUN",
    title: "Solid-State Cold Plate Seam Welding",
    description:
      "Automated CNC toolpath sealing internal liquid cooling channels in aluminum cold plates without filler metals.",
    src: "/videos/fsw-loop-25-36.mp4",
    poster: "/assets/fsw-demonstration-poster.webp",
  },
];
