import marginauxImage from "../images/optimized/marginaux.webp";
import delightfulRestorationsImage from "../images/optimized/delightful-restorations.webp";

const recentProjectsData = [
  {
    id: 1,
    title: "Marginaux Cycling Club",
    image: marginauxImage,
    link: "https://marginaux.cc",
    details:
      "The website of a road cycling club in Lisbon, with upcoming rides, photo archive, partnerships and contributions. I built it as a fast static site with a content studio, so the founders can publish rides and albums without touching code. Finished rides move to the archive automatically.",
    technologies:
      "#Astro #TypeScript #Tailwind CSS #Sanity #Cloudflare Pages #GitHub Actions",
  },
  {
    id: 2,
    title: "Delightful Restorations",
    image: delightfulRestorationsImage,
    link: "https://www.delightfulrestorationsmn.com",
    repository: "https://github.com/vitordalbemcosta/delightful-restorations",
    details:
      "A website and CMS for a furniture restoration studio in Saint Paul, Minnesota. It brings the studio’s available pieces, portfolio and photo-based quote requests together, with an admin area where the owner manages content and enquiries.",
    technologies:
      "#Next.js #React.js #TypeScript #Payload CMS #PostgreSQL #Tailwind CSS #Vercel #Playwright",
  },
];

export default recentProjectsData;
