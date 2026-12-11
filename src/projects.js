export const statement = `
artist statement artist statement artist statement artist statement artist statement 
`;

export const mediums = ["Design 1", "Design 2", "Design 3"];

export const projects = [
  {
    slug: "project-1",
    title: "The Period Piece — Issue 01",
    medium: "Design 1",
    featured: true,
    completed: "April 2025",
    tools:
      "Print Spreads, designed with Adobe InDesign, Illustrator, Photoshop. Hand-drawn assets designed in Procreate, Illustrator.",
    cover: "page-01.jpg",
    main: ["page-01.jpg", "page-02.jpg"],
    images: [
      { src: "page-01.jpg", caption: "Page 01" },
      { src: "page-02.jpg", caption: "Page 02" },
    ],
  },
  {
    slug: "project-7",
    title: "Project 7",
    medium: "Design 1",
    completed: "May 2025",
    tools: "Made with Figma, Adobe Photoshop.",
    description: "A short description of the project.",
    cover: "1.jpg",
    images: [
      { src: "1.jpg", caption: "Project 7, image 1" },
      { src: "2.jpg", caption: "Project 7, image 2" },
      { src: "3.jpg", caption: "Project 7, image 3" },
    ],
  },
  {
    slug: "project-10",
    title: "Project 10",
    medium: "Design 1",
    completed: "May 2025",
    tools: "Made with Figma, Adobe Photoshop.",
    description: "A short description of the project.",
    cover: "1.jpg",
    images: [
      { src: "1.jpg", caption: "Project 10, image 1" },
      { src: "2.jpg", caption: "Project 10, image 2" },
      { src: "3.jpg", caption: "Project 10, image 3" },
    ],
  },
  {
    slug: "project-2",
    title: "Project 2",
    medium: "Design 1",
    completed: "June 2025",
    tools: "Made with Screen printing, Acrylic.",
    description: "A short description of the project.",
    cover: "1.jpg",
    images: [
      { src: "1.jpg", caption: "Project 2, image 1" },
      { src: "2.jpg", caption: "Project 2, image 2" },
      {
        slides: [
          { src: "3.jpg", caption: "Project 2, spread 1" },
          { src: "4.jpg", caption: "Project 2, spread 2" },
        ],
      },
    ],
  },
  {
    slug: "project-3",
    title: "Project 3",
    medium: "Design 2",
    featured: true,
    completed: "August 2025",
    tools: "Made with Adobe InDesign, Letterpress.",
    description: "A short description of the project.",
    cover: "1.jpg",
    images: [
      { src: "1.jpg", caption: "Project 3, image 1" },
      {
        slides: [
          { src: "2.jpg", caption: "Project 3, spread 1" },
          { src: "4.jpg", caption: "Project 3, spread 2" },
        ],
      },
      { src: "3.jpg", caption: "Project 3, image 3" },
    ],
  },
  {
    slug: "project-4",
    title: "Project 4",
    medium: "Design 2",
    completed: "September 2025",
    tools: "Made with Procreate, Gouache.",
    description: "A short description of the project.",
    cover: "1.jpg",
    images: [
      { src: "1.jpg", caption: "Project 4, image 1" },
      { src: "2.jpg", caption: "Project 4, image 2" },
      { src: "3.jpg", caption: "Project 4, image 3" },
    ],
  },
  {
    slug: "project-8",
    title: "Project 8",
    medium: "Design 2",
    completed: "October 2025",
    tools: "Made with Blender, Adobe After Effects.",
    description: "A short description of the project.",
    cover: "1.jpg",
    images: [
      { src: "1.jpg", caption: "Project 8, image 1" },
      { src: "2.jpg", caption: "Project 8, image 2" },
      { src: "3.jpg", caption: "Project 8, image 3" },
    ],
  },
  {
    slug: "project-5",
    title: "Project 5",
    medium: "Design 3",
    featured: true,
    completed: "November 2025",
    tools: "Made with Adobe Illustrator, Vinyl.",
    description: "A short description of the project.",
    cover: "1.jpg",
    images: [
      { src: "1.jpg", caption: "Project 5, image 1" },
      { src: "2.jpg", caption: "Project 5, image 2" },
      { src: "3.jpg", caption: "Project 5, image 3" },
    ],
  },
  {
    slug: "project-9",
    title: "Project 9",
    medium: "Design 3",
    featured: true,
    completed: "December 2025",
    tools: "Made with Cardboard, Hot glue, Paint.",
    description: "A short description of the project.",
    cover: "1.jpg",
    images: [
      { src: "1.jpg", caption: "Project 9, image 1" },
      { src: "2.jpg", caption: "Project 9, image 2" },
      { src: "3.jpg", caption: "Project 9, image 3" },
    ],
  },
  {
    slug: "project-6",
    title: "Project 6",
    medium: "Design 3",
    completed: "January 2026",
    tools: "Made with Film photography, Darkroom.",
    description: "A short description of the project.",
    cover: "1.jpg",
    images: [
      { src: "1.jpg", caption: "Project 6, image 1" },
      { src: "2.jpg", caption: "Project 6, image 2" },
      { src: "3.jpg", caption: "Project 6, image 3" },
    ],
  },
];

export function imageUrl(project, file) {
  return `${import.meta.env.BASE_URL}projects/${project.slug}/${file}`;
}
