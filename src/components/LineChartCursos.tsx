"use client";

import { useMemo } from "react";
import HighchartsReact from "highcharts-react-official";
import Highcharts from "highcharts";
interface CourseRow {
  Curso: string;
  Porcentaje_Incorrectas: number;
}

interface LineChartCursosProps {
  cursos: CourseRow[];
}

export function LineChartCursos({ cursos }: LineChartCursosProps) {
  const options = useMemo(() => {
    // Sort courses by name
    const sortedCursos = [...cursos].sort((a, b) =>
      a.Curso.localeCompare(b.Curso),
    );

    return {
      chart: {
        type: "spline",
        backgroundColor: "transparent",
      },
      title: {
        text: null,
      },
      xAxis: {
        categories: sortedCursos.map((c) => c.Curso),
        title: {
          text: "Curso",
          style: {
            color: "#1c213f",
          },
        },
        labels: {
          style: {
            color: "#1c213f",
          },
          rotation: -45,
        },
      },
      yAxis: {
        title: {
          text: "% Incorrectas",
          style: {
            color: "#1c213f",
          },
        },
        labels: {
          format: "{multiply value 100}%",
          style: {
            color: "#1c213f",
          },
        },
        gridLineColor: "#e5e5e5",
        min: 0,
        max: 1,
      },
      plotOptions: {
        series: {
          dataLabels: {
            enabled: false,
          },
          marker: {
            enabled: true,
            radius: 4,
          },
        },
      },
      series: [
        {
          name: "% Incorrectas",
          data: sortedCursos.map((c) => c.Porcentaje_Incorrectas),
          color: "#641023",
        },
      ],
      tooltip: {
        formatter: function (this: any) {
          return `<b>${this.category}</b><br>Incorrectas: ${(this.y * 100).toFixed(2)}%`;
        },
      },
      legend: {
        enabled: false,
      },
      credits: {
        enabled: false,
      },
      responsive: {
        rules: [
          {
            condition: {
              maxWidth: 500,
            },
            chartOptions: {
              xAxis: {
                labels: {
                  rotation: -90,
                  style: { fontSize: "10px" },
                },
              },
              yAxis: {
                labels: {
                  style: { fontSize: "10px" },
                },
              },
            },
          },
        ],
      },
    } as any;
  }, [cursos]);

  return <HighchartsReact highcharts={Highcharts} options={options} />;
}
