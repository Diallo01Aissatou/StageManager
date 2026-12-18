
export const projetsKeys = {
  all: ["projets"],
  lists: () => [...projetsKeys.all],
  details: () => [...projetsKeys.all, "detail"],
  detail: (id) => [...projetsKeys.details(), id],
};
