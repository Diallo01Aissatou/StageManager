export const stagiairesKeys = {
  all: ["stagiaires"],

  lists: () => [...stagiairesKeys.all],

  details: () => [...stagiairesKeys.all, "detail"],

  detail: (id) => [...stagiairesKeys.details(), id],
};