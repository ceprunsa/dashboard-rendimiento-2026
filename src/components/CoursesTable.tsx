"use client";

import { useMemo } from "react";
import { percentFormat } from "../lib/aggregations";

interface CourseRow {
  Curso: string;
  Porcentaje_Incorrectas: number;
  Porcentaje_Correctas: number;
  Total_Preguntas: number;
  Incorrectas: number;
  Correctas: number;
}

interface CoursesTableProps {
  cursos: CourseRow[];
}

export function CoursesTable({ cursos }: CoursesTableProps) {
  const top3Slugs = useMemo(() => {
    if (cursos.length === 0) return new Set<string>();
    const top3 = [...cursos]
      .sort((a, b) => b.Porcentaje_Incorrectas - a.Porcentaje_Incorrectas)
      .slice(0, 3);
    return new Set(top3.map((c) => c.Curso));
  }, [cursos]);

  const sortedCursos = useMemo(() => {
    return [...cursos].sort(
      (a, b) => b.Porcentaje_Incorrectas - a.Porcentaje_Incorrectas,
    );
  }, [cursos]);

  if (cursos.length === 0) {
    return (
      <div className="rounded-lg bg-muted p-8 text-center">
        <p className="text-secondary">No hay datos disponibles</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto pb-4">
      <table className="w-full min-w-[800px] text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="px-4 py-3 text-left font-semibold text-foreground">
              Curso
            </th>
            <th className="px-4 py-3 text-right font-semibold text-foreground">
              % Incorrectas
            </th>
            <th className="px-4 py-3 text-right font-semibold text-foreground">
              % Correctas
            </th>
            <th className="px-4 py-3 text-right font-semibold text-foreground">
              Total Preguntas
            </th>
            <th className="px-4 py-3 text-right font-semibold text-foreground">
              Incorrectas
            </th>
            <th className="px-4 py-3 text-right font-semibold text-foreground">
              Correctas
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedCursos.map((curso, idx) => {
            const isTop3 = top3Slugs.has(curso.Curso);
            return (
              <tr
                key={`${curso.Curso}-${idx}`}
                className={`border-b border-border transition-colors ${
                  isTop3 ? "bg-yellow-50" : "hover:bg-muted"
                }`}
              >
                <td className="px-4 py-3 text-foreground">{curso.Curso}</td>
                <td className="px-4 py-3 text-right">
                  <span
                    className={`font-semibold ${
                      curso.Porcentaje_Incorrectas > 0.5
                        ? "text-error"
                        : "text-foreground"
                    }`}
                  >
                    {percentFormat(curso.Porcentaje_Incorrectas)}
                  </span>
                </td>
                <td className="px-4 py-3 text-right text-secondary">
                  {percentFormat(curso.Porcentaje_Correctas)}
                </td>
                <td className="px-4 py-3 text-right text-secondary">
                  {curso.Total_Preguntas}
                </td>
                <td className="px-4 py-3 text-right text-error">
                  {curso.Incorrectas}
                </td>
                <td className="px-4 py-3 text-right text-secondary">
                  {curso.Correctas}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
