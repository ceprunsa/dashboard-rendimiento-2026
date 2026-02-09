"use client";

import { useLoaderData, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PorEscuelaRow } from "../lib/loaders";
import {
  getUniqueEscuelas,
  slugify,
  getCoursesForEscuela,
} from "../lib/aggregations";
import { SchoolCard } from "../components/SchoolCard";

export function EscuelasPage() {
  const { data } = useLoaderData() as {
    data: PorEscuelaRow[];
  };
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const escuelas = useMemo(() => {
    return getUniqueEscuelas(data);
  }, [data]);

  const filteredEscuelas = useMemo(() => {
    return escuelas.filter((escuela) =>
      escuela.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [escuelas, searchTerm]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Escuelas</h1>
        <p className="mt-2 text-secondary">
          Explora el desempeño académico por escuela y especialidad
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary" />
        <input
          type="text"
          placeholder="Buscar escuela..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-foreground placeholder-secondary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        />
      </div>

      {/* Schools Grid */}
      <div className="space-y-4">
        {filteredEscuelas.length > 0 ? (
          filteredEscuelas.map((escuela) => {
            const cursos = getCoursesForEscuela(data, escuela);
            return (
              <SchoolCard
                key={escuela}
                escuela={escuela}
                cursos={cursos}
                onViewDetail={() => {
                  navigate(`/escuelas/${slugify(escuela)}`);
                }}
              />
            );
          })
        ) : (
          <div className="rounded-lg bg-muted p-8 text-center border border-border">
            <p className="text-secondary">
              No se encontraron escuelas con ese término de búsqueda.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
