import { localImages, localVideos } from "./mediaData";

export interface ProjectSettings {
  shutter: string;
  aperture: string;
  iso: string;
}

export interface VideoItem {
  url: string;
  title: string;
  device: string;
  category: string;
  thumbnail: string;
  aspectRatio?: "landscape" | "portrait";
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  location: string;
  year: string;
  camera: string;
  lens: string;
  settings: ProjectSettings;
  coverImage: string;
  videoUrl?: string;
  images: string[];
  videos?: VideoItem[];
  featured: boolean;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  coverImage: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  features: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

export interface GearItem {
  name: string;
  spec: string;
  category: "Phone";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface AwardItem {
  year: string;
  title: string;
  category: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  creativePhilosophy: string;
  profileImage: string;
  brands: string[];
  socialLinks: {
    instagram: string;
    youtube: string;
    behance: string;
    whatsapp?: string;
    email?: string;
    location: string;
  };
  stats: {
    label: string;
    value: number;
    suffix: string;
  }[];
  gear: GearItem[];
  timeline: TimelineItem[];
  awards: AwardItem[];
}

export function shortDeviceName(device: string): string {
  return device.replace(/^Samsung Galaxy\s+/i, "").replace(/^Samsung\s+/i, "");
}

export function formatFrameNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}

const natureImages = localImages
  .filter((img) => img.category === "Nature")
  .map((img) => img.src);
const streetImages = localImages
  .filter((img) => img.category === "Cityscape")
  .map((img) => img.src);
const lifeImages = localImages
  .filter((img) => img.category === "Everyday Life")
  .map((img) => img.src);
const lowlightImages = localImages
  .filter((img) => img.category === "Low Light")
  .map((img) => img.src);

const natureVideos = localVideos.filter((v) => v.category === "Nature");
const streetVideos = localVideos.filter((v) => v.category === "Cityscape");
const lifeVideos = localVideos.filter((v) => v.category === "Everyday Life");
const lowlightVideos = localVideos.filter((v) => v.category === "Low Light");

export const categories: Category[] = [
  {
    slug: "nature",
    name: "Nature & Landscape",
    description:
      "Natural light, wide horizons, and outdoor frames across Gujarat.",
    coverImage:
      natureImages[0] ||
      "/photos/WhatsApp%20Image%202026-07-16%20at%205.59.35%20PM.jpeg",
  },
  {
    slug: "street",
    name: "Street & Cityscape",
    description:
      "Everyday urban geometry, roads, and candid street scenes.",
    coverImage:
      streetImages[0] ||
      "/photos/WhatsApp%20Image%202026-07-16%20at%205.59.42%20PM%20(2).jpeg",
  },
  {
    slug: "life",
    name: "Everyday Life",
    description:
      "Quiet details, shapes, and passing moments from daily routines.",
    coverImage:
      lifeImages[0] ||
      "/photos/WhatsApp%20Image%202026-07-16%20at%205.59.42%20PM%20(3).jpeg",
  },
  {
    slug: "lowlight",
    name: "Low Light & Shadow",
    description:
      "Night streets, reflections, and high-contrast frames after dusk.",
    coverImage:
      lowlightImages[0] ||
      "/photos/WhatsApp%20Image%202026-07-16%20at%205.59.41%20PM.jpeg",
  },
];

const videoPosters: Record<string, string> = {
  "WhatsApp Video 2026-07-16 at 5.59.35 PM.mp4": "/video-posters/poster-01.jpg",
  "WhatsApp Video 2026-07-16 at 5.59.40 PM.mp4": "/video-posters/poster-02.jpg",
  "WhatsApp Video 2026-07-16 at 5.59.56 PM.mp4": "/video-posters/poster-03.jpg",
  "WhatsApp Video 2026-07-16 at 6.00.05 PM.mp4": "/video-posters/poster-04.jpg",
  "WhatsApp Video 2026-07-16 at 6.00.08 PM.mp4": "/video-posters/poster-05.jpg",
  "WhatsApp Video 2026-07-16 at 6.00.29 PM.mp4": "/video-posters/poster-06.jpg",
  "WhatsApp Video 2026-07-16 at 6.19.00 PM (1).mp4": "/video-posters/poster-07.jpg",
  "WhatsApp Video 2026-07-16 at 6.19.00 PM.mp4": "/video-posters/poster-08.jpg",
  "WhatsApp Video 2026-07-16 at 6.19.12 PM (1).mp4": "/video-posters/poster-09.jpg",
  "WhatsApp Video 2026-07-16 at 6.19.12 PM.mp4": "/video-posters/poster-10.jpg",
  "WhatsApp Video 2026-07-16 at 6.19.13 PM.mp4": "/video-posters/poster-11.jpg",
  "WhatsApp Video 2026-07-16 at 6.19.14 PM.mp4": "/video-posters/poster-12.jpg",
  "WhatsApp Video 2026-07-16 at 6.19.15 PM.mp4": "/video-posters/poster-13.jpg",
  "WhatsApp Video 2026-07-16 at 6.19.17 PM.mp4": "/video-posters/poster-14.jpg",
};

function mapVideos(
  videos: typeof localVideos,
  categoryLabel: string
): VideoItem[] {
  return videos.map((v, idx) => ({
    url: v.src,
    title: `${categoryLabel} clip ${formatFrameNumber(idx)}`,
    device: v.device,
    category: categoryLabel,
    thumbnail: videoPosters[v.name] ?? "",
    aspectRatio: v.aspectRatio,
  }));
}

export const projects: Project[] = [
  {
    slug: "nature-landscapes",
    title: "Nature & Landscape",
    subtitle: "Scenic horizons and outdoor walks.",
    description:
      "Sunsets, open skies, trees, and shifting weather photographed on handheld phones while traveling across Gujarat.",
    category: "nature",
    location: "Gujarat, India",
    year: "2026",
    camera: "Samsung Galaxy S24 Ultra",
    lens: "24mm main wide",
    settings: {
      shutter: "1/500s",
      aperture: "f/1.7",
      iso: "50",
    },
    coverImage: natureImages[0] || "",
    videoUrl: natureVideos[0]?.src || "",
    images: natureImages,
    featured: true,
    videos: mapVideos(natureVideos, "Nature"),
  },
  {
    slug: "street-cityscapes",
    title: "Street & Cityscape",
    subtitle: "Urban geometry, paths, and local textures.",
    description:
      "Shooting with a phone lets you move lightly and frame streets, architecture, and passing light without attracting attention.",
    category: "street",
    location: "Ahmedabad, India",
    year: "2026",
    camera: "Samsung Galaxy S21 FE",
    lens: "26mm main wide",
    settings: {
      shutter: "1/250s",
      aperture: "f/1.8",
      iso: "100",
    },
    coverImage: streetImages[0] || "",
    videoUrl: streetVideos[0]?.src || "",
    images: streetImages,
    featured: true,
    videos: mapVideos(streetVideos, "Cityscape"),
  },
  {
    slug: "everyday-life",
    title: "Everyday Life",
    subtitle: "Candid frames and textures from daily routines.",
    description:
      "A visual notebook of ordinary objects, light across walls, and unplanned scenes caught whenever something stood still long enough.",
    category: "life",
    location: "Gujarat, India",
    year: "2025",
    camera: "Samsung Galaxy S21 FE",
    lens: "26mm main wide",
    settings: {
      shutter: "1/125s",
      aperture: "f/1.8",
      iso: "200",
    },
    coverImage: lifeImages[0] || "",
    videoUrl: lifeVideos[0]?.src || "",
    images: lifeImages,
    featured: true,
    videos: mapVideos(lifeVideos, "Everyday Life"),
  },
  {
    slug: "low-light-shadows",
    title: "Low Light & Shadow",
    subtitle: "Reflections, streetlamps, and frames after dark.",
    description:
      "Night scenes leaning on contrast, quiet shadows, and handheld night mode on the Galaxy S24 Ultra.",
    category: "lowlight",
    location: "Ahmedabad, India",
    year: "2026",
    camera: "Samsung Galaxy S24 Ultra",
    lens: "24mm main wide",
    settings: {
      shutter: "1/15s",
      aperture: "f/1.7",
      iso: "800",
    },
    coverImage: lowlightImages[0] || "",
    videoUrl: lowlightVideos[0]?.src || "",
    images: lowlightImages,
    featured: true,
    videos: mapVideos(lowlightVideos, "Low Light"),
  },
];

export const allVideos: VideoItem[] = projects
  .filter((p) => p.videos && p.videos.length > 0)
  .flatMap((p) => p.videos!);

export const testimonials: Testimonial[] = [];
export const services: Service[] = [];
export const processSteps: ProcessStep[] = [];

export const personalInfo: PersonalInfo = {
  name: "Jignesh Prajapati",
  title: "Mobile photographer",
  tagline: "Everyday frames captured on a phone.",
  bio: "Jignesh Prajapati is a hobbyist photographer based in Gujarat, India. He shoots street scenes, open landscapes, and night light using two phones — a Samsung Galaxy S21 FE and a Samsung Galaxy S24 Ultra.",
  creativePhilosophy:
    "Mobile photography is about staying observant and moving lightly. Without bulky gear, you can notice a shadow or a moment on the street and keep it before it disappears.",
  profileImage: "/me.jpg",
  brands: [],
  socialLinks: {
    instagram: "https://instagram.com/jignesh_5049",
    youtube: "https://youtube.com/@jignesh_5049",
    behance: "",
    location: "Gujarat, India",
  },
  stats: [
    { label: "Photos", value: localImages.length, suffix: "" },
    { label: "Videos", value: localVideos.length, suffix: "" },
    { label: "Phones", value: 2, suffix: "" },
    { label: "Years shooting", value: 3, suffix: "+" },
  ],
  gear: [
    {
      name: "Samsung Galaxy S24 Ultra",
      spec: "200 MP main sensor, 3x and 5x optical telephoto",
      category: "Phone",
    },
    {
      name: "Samsung Galaxy S21 FE",
      spec: "12 MP main camera with 3x optical telephoto, lightweight daily body",
      category: "Phone",
    },
  ],
  timeline: [],
  awards: [],
};
