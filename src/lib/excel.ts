import * as XLSX from "xlsx";

export interface PorFacultadRow {
  Area: string;
  Facultad: string;
  Curso: string;
  Total_Preguntas: number;
  Correctas: number;
  Incorrectas: number;
  Porcentaje_Correctas: number;
  Porcentaje_Incorrectas: number;
}

export interface PorEscuelaRow {
  Area: string;
  Facultad: string;
  Escuela: string;
  Curso: string;
  Total_Preguntas: number;
  Correctas: number;
  Incorrectas: number;
  Porcentaje_Correctas: number;
  Porcentaje_Incorrectas: number;
}

let cachedData: {
  escuela?: PorEscuelaRow[];
  facultad?: PorFacultadRow[];
} = {};

async function readExcelFile() {
  try {
    const response = await fetch("/data.xlsx");
    const arrayBuffer = await response.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: "array" });

    return workbook;
  } catch (error) {
    console.error("Error reading Excel file:", error);
    throw error;
  }
}

function normalizeRow(row: any): any {
  const normalized: any = {};

  for (const [key, value] of Object.entries(row)) {
    const trimmedKey = (key as string).trim();

    if (
      [
        "Total_Preguntas",
        "Correctas",
        "Incorrectas",
        "Porcentaje_Correctas",
        "Porcentaje_Incorrectas",
      ].includes(trimmedKey)
    ) {
      normalized[trimmedKey] = Number(value);
    } else if (typeof value === "string") {
      normalized[trimmedKey] = value.trim();
    } else {
      normalized[trimmedKey] = value;
    }
  }

  return normalized;
}

export async function loadEscuelaData(): Promise<PorEscuelaRow[]> {
  if (cachedData.escuela) {
    return cachedData.escuela;
  }

  const workbook = await readExcelFile();
  const sheet = workbook.Sheets["Por_Escuela_Especialidad"];

  if (!sheet) {
    throw new Error('Sheet "Por_Escuela_Especialidad" not found');
  }

  const rows: any[] = XLSX.utils.sheet_to_json(sheet, {
    defval: "",
    blankrows: false,
  });

  const normalized = rows.map(normalizeRow);

  cachedData.escuela = normalized;

  return normalized;
}

export async function loadFacultadData(): Promise<PorFacultadRow[]> {
  if (cachedData.facultad) {
    return cachedData.facultad;
  }

  const workbook = await readExcelFile();
  const sheet = workbook.Sheets["Por_Facultad"];

  if (!sheet) {
    throw new Error('Sheet "Por_Facultad" not found');
  }

  const rows: any[] = XLSX.utils.sheet_to_json(sheet, {
    defval: "",
    blankrows: false,
  });

  const normalized = rows.map(normalizeRow);

  cachedData.facultad = normalized;

  return normalized;
}
