import { Show, splitProps } from "solid-js";
import type { BarChartPlotProps } from "./bar-chart.plot";
import { useClientPlot } from "./chart.client";
import { ChartFrame } from "./chart.frame";
import { chartBaseKeys, chartColor, seriesLegend } from "./chart.helpers";
import type { BarChartProps } from "./chart.types";
import { ChartData } from "./chart-data";

/**
 * Compares numeric series as grouped bars in the input data order and includes a readable values table.
 * Provide a `label` accessor and one `series[].value` accessor per bar group; sort data in the
 * application when category order is meaningful.
 */
export function BarChart<Datum>(props: BarChartProps<Datum>) {
  const [local, rest] = splitProps(props, chartBaseKeys);
  const colors = () => local.series.map((item, index) => chartColor(item.tone, index));
  const plot = useClientPlot<BarChartPlotProps<Datum>>(() =>
    import("./bar-chart.plot").then((module) => module.BarChartPlot),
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
