import { Link } from "react-router-dom";
import { BarChart3, Layers, TrendingDown } from "lucide-react";

export function HomePage() {
  return (
    <div className="min-h-screen bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-20 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Analytics Dashboard
          </h1>
          <p className="mt-4 text-lg sm:mt-6 sm:text-xl text-white/90">
            Visualiza y analiza el desempeño académico por escuelas y áreas
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 sm:gap-8 md:grid-cols-2">
          {/* Escuelas Card */}
          <Link
            to="/escuelas"
            className="group rounded-2xl bg-white p-6 shadow-lg transition-all hover:shadow-xl hover:scale-[1.02] sm:p-8"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-primary/10 p-3">
                <Layers className="h-7 w-7 text-primary sm:h-8 sm:w-8" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-primary sm:text-2xl">
                  Escuelas
                </h2>
                <p className="text-sm text-secondary sm:text-base">
                  Explora el desempeño por escuela y especialidad
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-secondary">
              Visualiza gráficos de desempeño y tablas detalladas por curso.
            </p>
          </Link>

          {/* Áreas Card */}
          <Link
            to="/areas"
            className="group rounded-2xl bg-white p-6 shadow-lg transition-all hover:shadow-xl hover:scale-[1.02] sm:p-8"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-accent/10 p-3">
                <BarChart3 className="h-7 w-7 text-accent sm:h-8 sm:w-8" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-primary sm:text-2xl">
                  Áreas
                </h2>
                <p className="text-sm text-secondary sm:text-base">
                  Análisis agregado por área académica
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-secondary">
              Compara el desempeño entre Biomédicas, Ingenierías y Sociales.
            </p>
          </Link>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:mt-20 sm:gap-8 md:grid-cols-3">
          <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm transition-all hover:bg-white/15">
            <div className="flex items-center gap-3 mb-3">
              <TrendingDown className="h-5 w-5 text-white" />
              <h3 className="font-semibold text-white">Datos en Tiempo Real</h3>
            </div>
            <p className="text-sm text-white/80">
              Lee automáticamente los datos del archivo Excel del proyecto
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm transition-all hover:bg-white/15">
            <div className="flex items-center gap-3 mb-3">
              <BarChart3 className="h-5 w-5 text-white" />
              <h3 className="font-semibold text-white">
                Visualizaciones Interactivas
              </h3>
            </div>
            <p className="text-sm text-white/80">
              Gráficos con Highcharts para análisis profundo
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm transition-all hover:bg-white/15">
            <div className="flex items-center gap-3 mb-3">
              <Layers className="h-5 w-5 text-white" />
              <h3 className="font-semibold text-white">
                Análisis por Especialidad
              </h3>
            </div>
            <p className="text-sm text-white/80">
              Visualiza el desempeño de cada especialidad independientemente
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
