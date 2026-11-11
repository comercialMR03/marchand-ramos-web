export const ROUTES = {
  home: "/",
  contact: "/#contacto",
  projects: "/proyectos",
  project: (slug: string) => `/proyectos/${slug}`,
} as const;
