"use client";

import { useMemo } from "react";
import HighchartsReact from "highcharts-react-official";
import Highcharts from "highcharts";

interface AreaMetric {
  area: string;
  totalPreguntas: number;
  totalIncorrectas: number;
  porcentajeIncorrectas: number;
}

interface ColumnChartAreasProps {
  metrics: AreaMetric[];
}

export function ColumnChartAreas({ metrics }: ColumnChartAreasProps) {
  const options = useMemo(() => {
    return {
      chart: {
        type: "column",
        backgroundColor: "transparent",
      },
      title: {
        text: null,
      },
      xAxis: {
        categories: metrics.map((m) => m.area),
        title: {
          text: "Área",
          style: {
            color: "#1c213f",
          },
        },
        labels: {
          style: {
            color: "#1c213f",
          },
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
          format: "{value:.0%}",
          style: {
            color: "#1c213f",
          },
        },
        gridLineColor: "#e5e5e5",
        min: 0,
        max: 1,
      },
      plotOptions: {
        column: {
          dataLabels: {
            enabled: true,
            format: "{y:.1%}",
            style: {
              color: "#1c213f",
              fontWeight: "bold",
            },
          },
        },
      },
      series: [
        {
          name: "% Incorrectas",
          data: metrics.map((m) => m.porcentajeIncorrectas),
          color: "#641023",
        },
      ],
      tooltip: {
        formatter: function (this: any) {
          return `<b>${this.x}</b><br/>% Incorrectas: ${(this.y * 100).toFixed(2)}%`;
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
              maxWidth: 640,
            },
            chartOptions: {
              chart: {
                type: "bar", // Vertical bars on mobile
              },
              xAxis: {
                labels: {
                  style: {
                    fontSize: "10px",
                  },
                },
              },
              yAxis: {
                labels: {
                  style: {
                    fontSize: "10px",
                  },
                },
              },
              plotOptions: {
                bar: {
                  dataLabels: {
                    enabled: true,
                    format: "{y:.1%}",
                    style: {
                      fontSize: "10px",
                    },
                  },
                },
              },
            },
          },
        ],
      },
    } as any;
  }, [metrics]);

  return (
    /* scroll horizontal para la mejora de resposividad en mobile */
    <div className="w-full">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
}
