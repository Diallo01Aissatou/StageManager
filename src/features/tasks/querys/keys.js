export const tasksKeys = {
  all: ["taches"],

  lists: () => [...tasksKeys.all],

  details: () => [...tasksKeys.all, "detail"],

  detail: (id) => [...tasksKeys.details(), id],
};