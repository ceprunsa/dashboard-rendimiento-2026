import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { EscuelasPage } from "./pages/EscuelasPage";
import { EscuelaDetailPage } from "./pages/EscuelaDetailPage";
import { AreasPage } from "./pages/AreasPage";
import { FacultadesPage } from "./pages/FacultadesPage";
import { FacultadDetailPage } from "./pages/FacultadDetailPage";
import { loaderEscuelas, loaderAreas, loaderFacultades } from "./lib/loaders";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/escuelas" replace />,
  },
  {
    element: <AppLayout />,
    children: [
      {
        path: "/escuelas",
        element: <EscuelasPage />,
        loader: loaderEscuelas,
      },
      {
        path: "/escuelas/:escuelaSlug",
        element: <EscuelaDetailPage />,
        loader: loaderEscuelas,
      },
      {
        path: "/areas",
        element: <AreasPage />,
        loader: loaderAreas,
      },
      {
        path: "/facultades",
        element: <FacultadesPage />,
        loader: loaderFacultades,
      },
      {
        path: "/facultades/:facultadSlug",
        element: <FacultadDetailPage />,
        loader: loaderFacultades,
      },
    ],
  },
]);
