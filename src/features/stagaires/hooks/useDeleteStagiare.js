import { useMutation, useQueryClient } from "@tanstack/react-query";
import DeleteStagiaire from "../services/DeleteStagiaireService";
import { toast } from "react-toastify";
import { stagiairesKeys } from "../queries/keys";


export default function useDeleteStagiaire() {
         const queryClient=useQueryClient()

         return useMutation({
            mutationFn:DeleteStagiaire,
            onSuccess:()=>{
                toast.success("Stagiaire supprimé avec succès")
                queryClient.invalidateQueries({
                    queryKey:stagiairesKeys.lists()
                })
            },
            onError:(error)=>{
                toast.error(
                    error.response?.data?.error?.message ||
                    "Echec de la suppression du stagiaire"
                )
            }
         })
  
}
