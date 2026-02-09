"use client";

import { useLoaderData, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PorFacultadRow } from "../lib/loaders";
import { getUniqueFacultades, slugify } from "../lib/aggregations";
import { FacultadCard } from "../components/FacultadCard";

export function FacultadesPage() {
  const { data } = useLoaderData() as { data: PorFacultadRow[] };
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const facultades = useMemo(() => {
    return getUniqueFacultades(data);
  }, [data]);

  const filteredFacultades = useMemo(() => {
    return facultades.filter((facultad) =>
      facultad.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [facultades, searchTerm]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Facultades</h1>
        <p className="mt-2 text-secondary">
          Explora el desempeño académico por facultad
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary" />
        <input
          type="text"
          placeholder="Buscar facultad..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-foreground placeholder-secondary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        />
      </div>

      {/* Facultades Grid */}
      <div className="space-y-4">
        {filteredFacultades.length > 0 ? (
          filteredFacultades.map((facultad) => {
            const cursos = data.filter((row) => row.Facultad === facultad);
            return (
              <FacultadCard
                key={facultad}
                facultad={facultad}
                cursos={cursos}
                onViewDetail={() => {
                  navigate(`/facultades/${slugify(facultad)}`);
                }}
              />
            );
          })
        ) : (
          <div className="rounded-lg bg-muted p-8 text-center border border-border">
            <p className="text-secondary">
              No se encontraron facultades con ese término de búsqueda.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
