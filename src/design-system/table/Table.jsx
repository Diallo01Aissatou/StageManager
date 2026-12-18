
import { cn } from "../../lib/cn";
import Spinner from "../spinner/Spinner";
import EmptyState from "../emptyState/EmptyState";

export default function Table({
  headers = [],
  data = [],
  loading = false,
  emptyMessage = "Aucune donnée disponible",
  emptyDescription="Les éléments apparaîtrons ici lorsqu'il seront disponibles",
  className = "",
  ...props
}) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-ligne bg-panneau text-txt">
      <table
        {...props}
        className={cn(
          "w-full border-collapse text-left text-sm",
          className
        )}
      >
        {/* En-tête du tableau */}
        <thead className="bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-200">
          <tr>
            {headers.map((header) => (
              <th
                key={header.key}
                scope="col"
                className={cn(
                  "border-b border-gray-300 px-4 py-3 font-medium whitespace-nowrap text-inherit dark:border-gray-700",
                  header.className
                )}
              >
                {header.label}
              </th>
            ))}
          </tr>
        </thead>

        {/* Corps du tableau */}
        <tbody className="divide-y divide-ligne">
          {loading ? (
            <tr>
              <td
                colSpan={headers.length || 1}
                className="px-4 py-8 text-center"
              >
                <div className="flex justify-center">
                  <Spinner label="Chargement des données..." />
                </div>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td
                colSpan={headers.length || 1}
                className="px-4 py-8 text-center text-dim"
              >
               <EmptyState 
               title={emptyMessage}
               description={emptyDescription}
               />
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr
                key={item.id ?? index}
                className="transition-colors hover:bg-panneau2/60"
              >
                {headers.map((header) => (
                  <td
                    key={header.key}
                    className={cn(
                      "px-4 py-3 text-txt whitespace-nowrap",
                      header.cellClassName
                    )}
                  >
                    {header.render
                      ? header.render(item, index)
                      : item[header.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
