import { useQuery } from "@tanstack/react-query";
import { getTaches } from "../services/GetTachesService";
import {tasksKeys } from "../querys/keys";

export default function UseGetTaches(filtres = {}) {
  return useQuery({
    queryKey: [...tasksKeys.lists(), { ...filtres }],
    queryFn: () => getTaches(filtres),
  });
}