import { VisCrosshair } from "@unovis/solid/components/crosshair";
import { VisLine } from "@unovis/solid/components/line";
import { VisScatter } from "@unovis/solid/components/scatter";
import { VisTooltip } from "@unovis/solid/components/tooltip";
import { VisXYContainer } from "@unovis/solid/containers/xy-container";
import { Show } from "solid-js";
import { ChartAxes } from "./chart.axes";
import { chartTooltip, chartX } from "./chart.helpers";
import type { LineChartProps } from "./chart.types";

export type LineChartPlotProps<Datum> = {
  chart: LineChartProps<Datum>;
  colors: string[];
  height: number;
};

export function LineChartPlot<Datum>(props: LineChartPlotProps<Datum>) {
  return (
    <VisXYContainer
      data={props.chart.data}
      height={props.height}
      duration={0}
      yDomainMinConstraint={[undefined, 0]}
      yDomainMaxConstraint={[0, undefined]}
    >
      <VisLine
        x={chartX}
        y={props.chart.series.map((item) => item.value)}
        color={props.colors}
        lineWidth={2.5}
        duration={0}
      />
      <Show when={props.chart.data.length === 1}>
        <VisScatter
          x={chartX}
          y={props.chart.series.map((item) => item.value)}
          color={props.colors}
          size={8}
          duration={0}
        />
      </Show>
      <ChartAxes {...props.chart} />
      <VisCrosshair<Datum>
        color={props.colors}
        template={(datum) => chartTooltip(props.chart, datum)}
        duration={0}
      />
      <VisTooltip />
    </VisXYContainer>
  );
}
