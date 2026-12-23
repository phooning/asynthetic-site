import type { ImageMetadata } from "astro";
import hero from "../assets/sigma/hero.jpg";

export interface Project {
  slug: string;
  path: string;
  name: string;
  tagline: string;
  headline: string;
  description: string;
  sourceUrl: string;
  media: {
    titlemark: string;
    hero: ImageMetadata;
    socialImage: string;
    demo: {
      url: string;
      poster: string;
      width: number;
      height: number;
      description: string;
    };
  };
}

export const projects = {
  visualManager: {
    slug: "visual-manager",
    path: "/products/visual-manager/",
    name: "Visual Manager",
    tagline: "Spatial media and filesystem infrastructure",
    headline: "A spatial workspace for files and media.",
    description:
      "Organize and inspect local media on a spatial canvas. Visual Manager combines a working Rust and Tauri desktop preview with an experimental native workspace for browsing local collections.",
    sourceUrl: "https://github.com/Asynthetic/visual-manager",
    media: {
      titlemark: "/assets/visual-manager/titlemark.svg",
      hero,
      // These existing public URLs still serve the original Tauri captures.
      socialImage: "/assets/sigma/sigma-og.jpg",
      demo: {
        url: "/assets/sigma/sigma-demo.mp4",
        poster: "/assets/sigma/sigma-demo-poster.jpg",
        width: 1280,
        height: 832,
        description:
          "A pan across video clips and images arranged on the Tauri desktop canvas.",
      },
    },
  },
} as const satisfies Record<string, Project>;
