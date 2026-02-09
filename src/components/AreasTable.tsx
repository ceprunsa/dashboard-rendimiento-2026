import { percentFormat } from "../lib/aggregations";

interface AreaMetric {
  area: string;
  totalPreguntas: number;
  totalIncorrectas: number;
  porcentajeIncorrectas: number;
}

interface AreasTableProps {
  metrics: AreaMetric[];
}

export function AreasTable({ metrics }: AreasTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="px-4 py-3 text-left font-semibold text-foreground">
              Área
            </th>
            <th className="px-4 py-3 text-right font-semibold text-foreground">
              Total Preguntas
            </th>
            <th className="px-4 py-3 text-right font-semibold text-foreground">
              Total Incorrectas
            </th>
            <th className="px-4 py-3 text-right font-semibold text-foreground">
              % Incorrectas
            </th>
            <th className="px-4 py-3 text-left font-semibold text-foreground">
              Fórmula
            </th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((metric) => (
            <tr
              key={metric.area}
              className="border-b border-border hover:bg-muted transition-colors"
            >
              <td className="px-4 py-3 font-semibold text-foreground">
                {metric.area}
              </td>
              <td className="px-4 py-3 text-right text-secondary">
                {metric.totalPreguntas.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-right text-error font-semibold">
                {metric.totalIncorrectas.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-right text-error font-bold">
                {percentFormat(metric.porcentajeIncorrectas)}
              </td>
              <td className="px-4 py-3 text-xs text-secondary">
                {metric.totalIncorrectas} / {metric.totalPreguntas}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
