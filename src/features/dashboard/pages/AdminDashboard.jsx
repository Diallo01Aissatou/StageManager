import {Spinner} from "../../../design-system"
import useDashboard from "../hooks/useDashboard"
import StatistiquesCards from "../components/StatistiquesCards"
import RecentActivites from "../components/RecentActivites"


export default function AdminDashboard() {
  const {data, isLoading, isError, error}=useDashboard()
  if(isLoading){
    return <Spinner 
    label='Chargement du dashboard...'
    />
  }
  if(isError){
    return <p className="text-alerte">Erreur lors du chargement:  {error.message}</p>
  }
  console.log('stagiaire ' ,data);
  
  return (
    <div className="font-sans text-txt flex flex-col gap-5">
      <StatistiquesCards stats={data.stats}/>
      
       
        <RecentActivites activites={data.activites} className="mb-7"/>
      
    </div>
  )
}
