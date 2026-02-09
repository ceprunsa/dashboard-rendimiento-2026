import { PorEscuelaRow, PorFacultadRow } from "./excel";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");
}

export function percentFormat(value: number): string {
  return `${(value * 100).toFixed(2)}%`;
}

export function groupByEscuela(
  rows: PorEscuelaRow[],
): Map<string, PorEscuelaRow[]> {
  const grouped = new Map<string, PorEscuelaRow[]>();

  rows.forEach((row) => {
    const key = row.Escuela;
    if (!grouped.has(key)) {
      grouped.set(key, []);
    }
    grouped.get(key)!.push(row);
  });

  return grouped;
}

export function getUniqueEscuelas(rows: PorEscuelaRow[]): string[] {
  const seen = new Set<string>();
  const escuelas: string[] = [];

  rows.forEach((row) => {
    if (!seen.has(row.Escuela)) {
      seen.add(row.Escuela);
      escuelas.push(row.Escuela);
    }
  });

  return escuelas.sort();
}

export function getCoursesForEscuela(
  rows: PorEscuelaRow[],
  escuela: string,
): PorEscuelaRow[] {
  return rows
    .filter((row) => row.Escuela === escuela)
    .sort((a, b) => b.Porcentaje_Incorrectas - a.Porcentaje_Incorrectas);
}

export function getTop3CoursesForEscuela(
  rows: PorEscuelaRow[],
  escuela: string,
): PorEscuelaRow[] {
  return getCoursesForEscuela(rows, escuela).slice(0, 3);
}

export function calculateAreaMetrics(
  rows: PorEscuelaRow[],
  area: string,
): {
  totalPreguntas: number;
  totalIncorrectas: number;
  porcentajeIncorrectas: number;
} {
  const areaRows = rows.filter((row) => row.Area === area);
  const totalPreguntas = areaRows.reduce(
    (sum, row) => sum + row.Total_Preguntas,
    0,
  );
  const totalIncorrectas = areaRows.reduce(
    (sum, row) => sum + row.Incorrectas,
    0,
  );
  const porcentajeIncorrectas =
    totalPreguntas > 0 ? totalIncorrectas / totalPreguntas : 0;

  return {
    totalPreguntas,
    totalIncorrectas,
    porcentajeIncorrectas,
  };
}

export function getUniqueFacultades(rows: PorFacultadRow[]): string[] {
  const seen = new Set<string>();
  const facultades: string[] = [];

  rows.forEach((row) => {
    if (!seen.has(row.Facultad)) {
      seen.add(row.Facultad);
      facultades.push(row.Facultad);
    }
  });

  return facultades.sort();
}
