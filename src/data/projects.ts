import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "NailsStudio",
    title: "Nails Studio",
    description: "A Nails Technician website to show designs and services.",
    link: "https://gb-nails.vercel.app",
    techStack: ["Website", "React", "Vite"],
    colors: ["#8d1b34ff", "#130A0D", "#130A0D"],
  },
  {
    id: "TiRoadmap",
    title: "Ti Career Roadmap",
    description: "Everything you need to start a career in IT.",
    link: "https://ti-parallel-roadmap.vercel.app",
    techStack: ["App", "React", "Vite"],
    colors: ["#120C43", "#1A1A20", "#0B0B0D"],
  },
  /*{
    id: "LinkYourPet",
    title: "Link Your Pet",
    description: "A pet social media to find pet lovers in your area.",
    link: "https://dv-javi.github.io/link-your-pet/",
    techStack: ["Website", "React", "Vite"],
    colors: ["#B30E06", "#110607", "#110607"],
  },*/
];
