import { Table } from "../../../design-system"
import  StagiairesTableauData  from "./DonneesTable"

export default function StagiairesTableaux({
    stagiaires=[],
    loading=false,
    emptyMessage,
    emptyDescription,
    onModifier,
    onVoirDetail

}) {
  return (
    <div>
        <Table
        headers={StagiairesTableauData(onModifier,onVoirDetail)}
        data={stagiaires}
        loading={loading}
        emptyMessage={emptyMessage}
        emptyDescription={emptyDescription}
        />
    </div>
  )
}
