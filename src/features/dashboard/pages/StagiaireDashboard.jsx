import useDashboard from "../hooks/useDashboard"
import { Spinner } from "../../../design-system"
import StatistiquesStagiaireCard from "../../stagaires/components/StatistiquesStagiaireCard"
// import useAuthStore from "../../../core/stores/authStores"
import TachesRecent from "../../tasks/components/TachesRecent"
export default function StagiaireDashboard() {
     const {data, isLoading, isError, error}=useDashboard()
    //  const userId = useAuthStore((state) => state.user?._id)
      if(isLoading){
        return <Spinner 
        label='Chargement du dashboard...'
        />
      }
      if(isError){
        return <p className="text-alerte">Erreur lors du chargement:  {error.message}</p>
      }
    //   const {stats}=data
      const tachesRecentes = data.tachesRecentes ?? []
  return (
    <div className="space-y-6 font-sans text-txt">
        <StatistiquesStagiaireCard stats={data.stats}/>
        <div className="">

             <section className="space-y-4">
               
               <TachesRecent taches={tachesRecentes}/>
             </section>

        </div>
    </div>
  )
}
