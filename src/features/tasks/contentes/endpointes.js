
export const TASK_ENDPOINTS = {
  LISTE: "/taches",
  CREATE: "/taches",
  DETAIL: (id) => `/taches/${id}`,
  UPDATE: (id) => `/taches/${id}`,
  DELETE: (id) => `/taches/${id}`,
  UPDATE_STATUS: (id) => `/taches/${id}/status`,
  COMMENTAIRE: (id) => `/taches/${id}/commentaires`,
  SOUMISSION: (id) => `/taches/${id}/soumission`,
  VALIDATION: (id) => `/taches/${id}/validation`,
  REJET: (id) => `/taches/${id}/rejet`,
};
