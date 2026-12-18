import { useQuery } from "@tanstack/react-query";
import { getTacheById } from "../services/GetTacheByIdService";
import { tasksKeys } from "../querys/keys"; 

export default function UseGetTacheById(id) {
  return useQuery({
    queryKey: tasksKeys.detail(id),
    queryFn: () => getTacheById(id),
    enabled: !!id,
  });
}