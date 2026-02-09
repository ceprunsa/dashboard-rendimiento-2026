# Analytics Dashboard - React + Vite

Un dashboard profesional para visualizar y analizar datos académicos usando React, Vite, TailwindCSS, Highcharts y React Router.

## Características

✅ **Lectura de Excel** - Carga automática del archivo `data.xlsx` desde la carpeta pública  
✅ **Router Data** - Implementado con React Router v6.4+ data router  
✅ **Visualizaciones** - Gráficos interactivos con Highcharts  
✅ **Dark Mode** - Soporte completo para tema oscuro  
✅ **Responsive** - Diseño mobile-first con Tailwind CSS  
✅ **Estado Local** - Solo estado local por página, sin estado global

## Estructura del Proyecto

```
src/
├── main.tsx                    # Entry point
├── router.tsx                  # Configuración de rutas con data loaders
├── index.css                   # Estilos globales
├── pages/
│   ├── HomePage.tsx            # Landing page
│   ├── EscuelasPage.tsx        # Lista de escuelas
│   ├── EscuelaDetailPage.tsx   # Detalle de una escuela
│   └── AreasPage.tsx           # Análisis por áreas
├── layouts/
│   └── AppLayout.tsx           # Layout principal con navbar y sidebar
├── components/
│   ├── SchoolCardAccordion.tsx # Card desplegable de escuela
│   ├── LineChartCursos.tsx     # Gráfico de líneas
│   ├── ColumnChartAreas.tsx    # Gráfico de columnas
│   ├── CoursesTable.tsx        # Tabla de cursos con Top 3
│   ├── AreasTable.tsx          # Tabla de áreas
│   └── KpiCard.tsx             # Card de KPI
├── lib/
│   ├── excel.ts                # Lectura y parsing de Excel
│   ├── loaders.ts              # Data loaders para rutas
│   └── aggregations.ts         # Utilidades de agregación de datos
└── public/
    └── data.xlsx               # Archivo de datos (generado automáticamente)
```

## Instalación

### 1. Instalar dependencias

```bash
npm install
```

### 2. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## Rutas Disponibles

| Ruta                     | Descripción                                                       |
| ------------------------ | ----------------------------------------------------------------- |
| `/`                      | Landing page con enlaces a las vistas principales                 |
| `/escuelas`              | Lista de todas las escuelas con búsqueda y acordeones expandibles |
| `/escuelas/:escuelaSlug` | Detalle de una escuela con gráficos y tablas                      |
| `/areas`                 | Análisis agregado por área académica                              |

## Datos del Excel

El archivo `data.xlsx` debe contener dos hojas:

### Hoja: `Por_Facultad`

| Columna                | Tipo   | Descripción                       |
| ---------------------- | ------ | --------------------------------- |
| Area                   | string | Biomédicas, Ingenierías, Sociales |
| Facultad               | string | Nombre de la facultad             |
| Curso                  | string | Nombre del curso                  |
| Total_Preguntas        | number | Total de preguntas                |
| Correctas              | number | Preguntas correctas               |
| Incorrectas            | number | Preguntas incorrectas             |
| Porcentaje_Correctas   | number | Decimal 0-1                       |
| Porcentaje_Incorrectas | number | Decimal 0-1                       |

### Hoja: `Por_Escuela_Especialidad`

| Columna                | Tipo   | Descripción                         |
| ---------------------- | ------ | ----------------------------------- |
| Area                   | string | Biomédicas, Ingenierías, Sociales   |
| Facultad               | string | Nombre de la facultad               |
| Escuela                | string | Nombre de la escuela                |
| Especialidad           | string | Especialidad (o "SIN ESPECIALIDAD") |
| Curso                  | string | Nombre del curso                    |
| Total_Preguntas        | number | Total de preguntas                  |
| Correctas              | number | Preguntas correctas                 |
| Incorrectas            | number | Preguntas incorrectas               |
| Porcentaje_Correctas   | number | Decimal 0-1                         |
| Porcentaje_Incorrectas | number | Decimal 0-1                         |

## Características Principales

### 1. Vista de Escuelas (`/escuelas`)

- ✅ Lista de TODAS las escuelas únicas del archivo
- ✅ Búsqueda por texto en tiempo real
- ✅ Acordeones desplegables con:
  - Gráfico de líneas (Correctas vs Incorrectas por curso)
  - Tabla de cursos ordenada por % incorrectas
  - Top 3 cursos destacados en amarillo
- ✅ Botón "Ver Detalle" para ir a la vista detallada

### 2. Vista Detalle de Escuela (`/escuelas/:escuelaSlug`)

- ✅ KPIs: Total de cursos, Promedio % incorrectas, Curso con mayor % incorrectas
- ✅ Gráfico de líneas interactivo
- ✅ Tabla detallada con Top 3 destacados
- ✅ Navegación backwards compatible

### 3. Vista de Áreas (`/areas`)

- ✅ Solo 3 áreas: Biomédicas, Ingenierías, Sociales
- ✅ Cálculo: `porcentaje_incorrectas_area = SUMA(Incorrectas) / SUMA(Total_Preguntas)`
- ✅ Cards KPI por área
- ✅ Gráfico de columnas interactivo
- ✅ Tabla con fórmula visible

## Notas Técnicas

### Normalización de Datos

```typescript
// Los datos se normalizan al cargar:
- Números: Total_Preguntas, Correctas, Incorrectas convertidos a number
- Porcentajes: Validados rango 0..1
- Strings: Trimmed (espacios iniciales/finales removidos)
```

### Caching

Los datos se cachean en memoria durante la sesión para evitar leer el archivo Excel múltiples veces.

### Estilos

- Color primario: Azul (#0ea5e9)
- Color secundario: Gris claro
- Color de error: Rojo (#ef4444)
- Color de éxito: Verde (#10b981)
- Soporta dark mode automático

## Desarrollo

### Agregar nuevas rutas

1. Crear el componente en `src/pages/`
2. Agregar la ruta en `src/router.tsx`
3. Si necesita datos, crear un loader en `src/lib/loaders.ts`

### Agregar nuevos gráficos

Crear un componente que use `HighchartsReact`:

```typescript
import HighchartsReact from 'highcharts-react-official'
import Highcharts from 'highcharts'

export function MyChart() {
  const options = { /* ... */ }
  return <HighchartsReact highcharts={Highcharts} options={options} />
}
```

### Usar datos en componentes

```typescript
import { useLoaderData } from "react-router-dom";

export function MyPage() {
  const { data } = useLoaderData();
  // Usar data...
}
```

## Build para Producción

```bash
npm run build
```

Esto genera los archivos optimizados en `dist/`

## Licencia

MIT
