export type Category = "All" | "Web" | "iOS" | "Games";
export type Project = {
  title: string;
  kicker: string;
  category: Exclude<Category, "All">;
  description: string;
  stack: string[];
  href: string;
  live?: string;
  art: "board" | "book" | "field" | "films" | "card";
};

export const projects: Project[] = [
  {
    title: "OpenBoard",
    kicker: "A space to think out loud",
    category: "Web",
    description:
      "A flexible productivity canvas for bringing notes, tasks, timers, documents, and ideas into one place.",
    stack: ["Next.js", "React Flow", "Firebase"],
    href: "https://github.com/NikhilPrajith/OpenBoard",
    live: "https://vibeway.vercel.app",
    art: "board",
  },
  {
    title: "CollabBook",
    kicker: "Stories have a place here",
    category: "Web",
    description:
      "A writing and reading prototype with account flows, a rich text editor, and story pages.",
    stack: ["Next.js", "Editor.js", "Supabase"],
    href: "https://github.com/NikhilPrajith/CollabBook",
    live: "https://collab-book.vercel.app",
    art: "book",
  },
  {
    title: "fieldFrenzy",
    kicker: "A little friendly competition",
    category: "Games",
    description:
      "A multiplayer soccer game built around real time player movement, ball physics, and live scoring.",
    stack: ["Phaser", "Socket.IO", "JavaScript"],
    href: "https://github.com/NikhilPrajith/fieldFrenzy",
    art: "field",
  },
  {
    title: "Films",
    kicker: "Find something worth watching",
    category: "Web",
    description:
      "A film discovery experience for exploring trending movies and shows, searching titles and people, and browsing by genre.",
    stack: ["Next.js", "TMDB API", "Tailwind"],
    href: "https://github.com/NikhilPrajith/Films",
    art: "films",
  },
  {
    title: "CardShare",
    kicker: "A better first hello",
    category: "iOS",
    description:
      "An early iOS concept for creating a digital business card and sharing it through QR or NFC.",
    stack: ["Swift", "UIKit", "Concept"],
    href: "https://github.com/NikhilPrajith/CardShare",
    art: "card",
  },
];

export const categories: Category[] = ["All", "Web", "iOS", "Games"];
