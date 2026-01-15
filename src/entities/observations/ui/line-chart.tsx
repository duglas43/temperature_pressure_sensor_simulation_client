import { FC, useMemo } from "react";
import Plot from "react-plotly.js";
import type { Data, Layout } from "plotly.js";
import { ObservationsListDto } from "../../../shared/api/openapi-generated";

export interface LineChartProps {
  data?: ObservationsListDto;
  sensorParams: any;
  fieldType: "temperature" | "pressure";
  title: string;
  yAxisTitle: string;
}

export const LineChart: FC<LineChartProps> = ({
  data,
  sensorParams,
  fieldType,
  title,
  yAxisTitle,
}) => {
  const plotData = useMemo(() => {
    if (!data) return [];
    const slicedData = data.data.slice(-40);
    const times = slicedData.map((d) => d.time / 1000);
    let real: number[] = [];
    let measured: number[] = [];
    let error: number[] = [];
    if (fieldType === "temperature") {
      real = slicedData.map((d) => d.temperatureReal);
      measured = slicedData.map((d) => d.temperatureMeasured);
      error = measured.map(() => sensorParams?.accuracy ?? 0);
    } else {
      real = slicedData.map((d) => d.pressureReal);
      measured = slicedData.map((d) => d.pressureMeasured);
      error = measured.map((v) =>
        sensorParams?.accuracyPercent
          ? (v * sensorParams.accuracyPercent) / 100
          : 0
      );
    }
    return [
      {
        x: times,
        y: real,
        type: "scatter",
        mode: "lines",
        name: "Реальное значение",
        line: { color: "#1976d2" },
      },
      {
        x: times,
        y: measured,
        type: "scatter",
        mode: "lines",
        name: "Измеренное значение",
        line: { color: "#ff9800" },
      },
      {
        x: times.concat([...times].reverse()),
        y: measured
          .map((v, i) => v + error[i])
          .concat(measured.map((v, i) => v - error[i]).reverse()),
        fill: "toself",
        fillcolor: "rgba(255,152,0,0.15)",
        line: { color: "rgba(255,152,0,0)" },
        type: "scatter",
        mode: "none",
        name: "Погрешность",
        showlegend: true,
      },
    ];
  }, [data, sensorParams, fieldType]);

  const layout: Partial<Layout> = {
    title: { text: title },
    xaxis: { title: { text: "Время, с" } },
    yaxis: { title: { text: yAxisTitle } },
    legend: { orientation: "h" },
    margin: { t: 40, l: 50, r: 20, b: 40 },
    autosize: true,
  };

  return (
    <Plot
      data={plotData as Data[]}
      layout={layout}
      useResizeHandler
      style={{ width: "100%", height: "100%" }}
      config={{ displayModeBar: false }}
    />
  );
};
