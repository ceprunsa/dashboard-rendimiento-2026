import { useLoaderData } from "react-router-dom";
import { useMemo } from "react";
import { PorEscuelaRow } from "../lib/loaders";
import { percentFormat, calculateAreaMetrics } from "../lib/aggregations";

import { ColumnChartAreas } from "../components/ColumnChartAreas";
import { AreasTable } from "../components/AreasTable";

export function AreasPage() {
  const { data } = useLoaderData() as { data: PorEscuelaRow[] };

  // Get unique areas
  const areas = useMemo(() => {
    const seen = new Set<string>();
    const result: string[] = [];
    data.forEach((row) => {
      if (!seen.has(row.Area)) {
        seen.add(row.Area);
        result.push(row.Area);
      }
    });
    return result.sort();
  }, [data]);

  // Calculate metrics for each area
  const areaMetrics = useMemo(
    () =>
      areas.map((area) => ({
        area,
        ...calculateAreaMetrics(data, area),
      })),
    [areas, data],
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Áreas Académicas</h1>
        <p className="mt-2 text-secondary">
          Análisis agregado del desempeño por área
        </p>
      </div>

      {/* Area Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {areaMetrics.map((metric) => (
          <div
            key={metric.area}
            className="rounded-lg border border-border bg-white p-4 shadow-sm transition-all hover:shadow-md sm:p-6"
          >
            <p className="text-sm font-medium text-secondary">{metric.area}</p>
            <div className="mt-4 space-y-3">
              <div>
                <p className="text-xs text-secondary">Total de Preguntas</p>
                <p className="text-2xl font-bold text-primary">
                  {metric.totalPreguntas.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-secondary">Incorrectas</p>
                <p className="text-2xl font-bold text-error">
                  {metric.totalIncorrectas.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-secondary">% Incorrectas</p>
                <p className="text-2xl font-bold text-error">
                  {percentFormat(metric.porcentajeIncorrectas)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="rounded-lg border border-border bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          % Incorrectas por Área
        </h2>
        <ColumnChartAreas metrics={areaMetrics} />
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Resumen de Áreas
        </h2>
        <AreasTable metrics={areaMetrics} />
      </div>
    </div>
  );
}
