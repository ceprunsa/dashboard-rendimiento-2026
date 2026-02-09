import { ChevronRight } from "lucide-react";
import { PorFacultadRow } from "../lib/loaders";
import { percentFormat } from "../lib/aggregations";

interface FacultadCardProps {
  facultad: string;
  cursos: PorFacultadRow[];
  onViewDetail: () => void;
}

export function FacultadCard({
  facultad,
  cursos,
  onViewDetail,
}: FacultadCardProps) {
  const promedio =
    cursos.reduce((sum, c) => sum + c.Porcentaje_Incorrectas, 0) /
    cursos.length;

  return (
    <div className="rounded-lg border border-border bg-white p-4 shadow-sm transition-all hover:shadow-md sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground">{facultad}</h3>
          <p className="mt-1 text-sm text-secondary">
            {cursos.length} curso{cursos.length !== 1 ? "s" : ""} • Promedio %
            Incorrectas:{" "}
            <span className="font-semibold text-error">
              {percentFormat(promedio)}
            </span>
          </p>
        </div>
        <button
          onClick={onViewDetail}
          className="rounded-lg border border-primary bg-white px-4 py-2 text-sm font-medium text-primary transition-all hover:bg-primary hover:text-white min-w-[120px]"
        >
          Ver Detalle
          <ChevronRight className="inline-block ml-1 h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
