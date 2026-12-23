import { Show, splitProps } from "solid-js";
import { useClientPlot } from "./chart.client";
import { ChartFrame } from "./chart.frame";
import { chartBaseKeys, chartColor, seriesLegend } from "./chart.helpers";
import type { LineChartProps } from "./chart.types";
import { ChartData } from "./chart-data";
import type { LineChartPlotProps } from "./line-chart.plot";

/**
 * Plots numeric series across the input data order and includes a readable values table.
 * Provide a `label` accessor and one `series[].value` accessor per line; sort data before rendering
 * when chronological order matters. Colors come from each series tone or the semantic palette.
 */
export function LineChart<Datum>(props: LineChartProps<Datum>) {
  const [local, rest] = splitProps(props, chartBaseKeys);
  const colors = () => local.series.map((item, index) => chartColor(item.tone, index));
  const plot = useClientPlot<LineChartPlotProps<Datum>>(() =>
    import("./line-chart.plot").then((module) => module.LineChartPlot),
  );
  return (
    <ChartFrame
      {...rest}
      title={local.title}
      labels={local.labels}
      description={local.description}
      height={local.height ?? 260}
      legend={seriesLegend(local.series)}
      empty={!local.data.length || !local.series.length}
      dataTable={<ChartData {...local} />}
    >
      <Show when={plot()} keyed>
        {(Plot) => <Plot chart={local} colors={colors()} height={local.height ?? 260} />}
      </Show>
    </ChartFrame>
  );
}
