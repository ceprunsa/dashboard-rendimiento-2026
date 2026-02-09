import { useLoaderData, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PorFacultadRow } from "../lib/loaders";
import { percentFormat } from "../lib/aggregations";
import { KpiCard } from "../components/KpiCard";
import { LineChartCursos } from "../components/LineChartCursos";
import { CoursesTable } from "../components/CoursesTable";

export function FacultadDetailPage() {
  const { facultadSlug } = useParams<{ facultadSlug: string }>();
  const navigate = useNavigate();

  const { data } = useLoaderData() as { data: PorFacultadRow[] };

  // Find facultad by slug
  const facultad = data.find((row) => {
    const slug = row.Facultad.toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");
    return slug === facultadSlug;
  })?.Facultad;

  const cursos = facultad
    ? data.filter((row) => row.Facultad === facultad)
    : [];

  // Calculate metrics
  const totalPreguntas = cursos.reduce((sum, c) => sum + c.Total_Preguntas, 0);
  const totalIncorrectas = cursos.reduce((sum, c) => sum + c.Incorrectas, 0);
  const totalCorrectas = cursos.reduce((sum, c) => sum + c.Correctas, 0);
  const porcentajeIncorrectas =
    totalPreguntas > 0 ? totalIncorrectas / totalPreguntas : 0;
  const porcentajeCorrectas =
    totalPreguntas > 0 ? totalCorrectas / totalPreguntas : 0;

  if (!facultad) {
    return (
      <div className="rounded-lg bg-secondary p-8 text-center">
        <p className="text-secondary">Facultad no encontrada</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <button
          onClick={() => navigate("/facultades")}
          className="mb-4 flex items-center gap-2 text-sm text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a Facultades
        </button>
        <h1 className="text-3xl font-bold text-foreground">{facultad}</h1>
        <p className="mt-2 text-secondary">
          Análisis detallado de desempeño académico
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <KpiCard
          label="Total de Preguntas"
          value={totalPreguntas.toLocaleString()}
        />
        <KpiCard
          label="Total Incorrectas"
          value={totalIncorrectas.toLocaleString()}
          isError={true}
        />
        <KpiCard
          label="Total Correctas"
          value={totalCorrectas.toLocaleString()}
        />
        <KpiCard
          label="% Incorrectas"
          value={percentFormat(porcentajeIncorrectas)}
          isError={true}
        />
        <KpiCard
          label="% Correctas"
          value={percentFormat(porcentajeCorrectas)}
        />
        <KpiCard label="Cursos" value={cursos.length.toString()} />
      </div>

      {/* Chart */}
      <div className="rounded-lg border border-border bg-white p-4 shadow-sm sm:p-6 w-full">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          % Incorrectas por Curso
        </h2>
        <div className="overflow-x-auto pb-4">
          <div className="min-w-[600px]">
            <LineChartCursos cursos={cursos} />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Detalles de Cursos
        </h2>
        <CoursesTable cursos={cursos} />
      </div>
    </div>
  );
}
