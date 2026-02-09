import {
  loadEscuelaData,
  loadFacultadData,
  PorEscuelaRow,
  PorFacultadRow,
} from "./excel";

export async function loaderEscuelas() {
  try {
    const data = await loadEscuelaData();
    return { data };
  } catch (error) {
    console.error("Error loading escuelas data:", error);
    throw error;
  }
}

export async function loaderAreas() {
  try {
    const data = await loadEscuelaData();
    return { data };
  } catch (error) {
    console.error("Error loading areas data:", error);
    throw error;
  }
}

export async function loaderFacultades() {
  try {
    const data = await loadFacultadData();
    return { data };
  } catch (error) {
    console.error("Error loading facultades data:", error);
    throw error;
  }
}

export type { PorEscuelaRow, PorFacultadRow };
