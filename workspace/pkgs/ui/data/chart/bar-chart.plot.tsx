import { VisCrosshair } from "@unovis/solid/components/crosshair";
import { VisGroupedBar } from "@unovis/solid/components/grouped-bar";
import { VisTooltip } from "@unovis/solid/components/tooltip";
import { VisXYContainer } from "@unovis/solid/containers/xy-container";
import { ChartAxes } from "./chart.axes";
import { chartTooltip, chartX } from "./chart.helpers";
import type { BarChartProps } from "./chart.types";

export type BarChartPlotProps<Datum> = {
  chart: BarChartProps<Datum>;
  colors: string[];
  height: number;
};

export function BarChartPlot<Datum>(props: BarChartPlotProps<Datum>) {
  return (
    <VisXYContainer
      data={props.chart.data}
      height={props.height}
      duration={0}
      yDomainMinConstraint={[undefined, 0]}
      yDomainMaxConstraint={[0, undefined]}
    >
      <VisGroupedBar
        x={chartX}
        y={props.chart.series.map((item) => item.value)}
        color={props.colors}
        barPadding={0.12}
        groupPadding={0.3}
        roundedCorners={4}
        duration={0}
      />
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
