export const siteConfig = {
  name: "Akip Tsaqif",
  role: "Full-stack developer",
  description:
    "Akip Tsaqif is a full-stack developer in Jakarta who works with Next.js, React, Go, and .NET.",
  email: "akiptsaqif@gmail.com",
  location: "Based in Indonesia · Available worldwide",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/AkipTsaqif" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sri-ahmad-tsaqif" },
  ],
} as const;

export const navigation = [
  { label: "Home", href: "/", dictionaryKey: "home" },
  { label: "Projects", href: "/projects", dictionaryKey: "projects" },
  { label: "About", href: "/about", dictionaryKey: "about" },
  { label: "Journal", href: "/blog", dictionaryKey: "journal" },
  { label: "Lab", href: "/lab", dictionaryKey: "lab" },
  { label: "Contact", href: "/contact", dictionaryKey: "contact" },
] as const;
