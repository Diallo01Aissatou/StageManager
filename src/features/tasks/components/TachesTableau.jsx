
import { Table } from "../../../design-system";
import DonneesTable from "./DonneesTable";

export default function TachesTableau({
  taches = [],
  loading = false,
  emptyMessage,
  emptyDescription,
  onModifier,
  onSupprimer,
  onVoir
}) {
  return (
    <div>
      <Table
        headers={DonneesTable(onModifier, onSupprimer,onVoir)}
        data={taches}
        loading={loading}
        emptyMessage={emptyMessage}
        emptyDescription={emptyDescription}
      />
    </div>
  );
}
