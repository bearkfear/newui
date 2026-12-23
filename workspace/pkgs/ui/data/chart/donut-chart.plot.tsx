import { VisDonut } from "@unovis/solid/components/donut";
import { VisSingleContainer } from "@unovis/solid/containers/single-container";
import { chartColor, formatChartValue } from "./chart.helpers";
import type { DonutChartProps } from "./chart.types";

export type DonutChartPlotProps<Datum> = {
  chart: DonutChartProps<Datum>;
  slices: Datum[];
  total: number;
  height: number;
};

export function DonutChartPlot<Datum>(props: DonutChartPlotProps<Datum>) {
  return (
    <VisSingleContainer height={props.height} duration={0}>
      <VisDonut
        data={props.slices}
        value={props.chart.value}
        color={(datum, index) => chartColor(props.chart.tone?.(datum), index)}
        arcWidth={32}
        cornerRadius={3}
        padAngle={0.025}
        duration={0}
        centralLabel={(props.chart.valueFormat ?? formatChartValue)(props.total)}
        centralSubLabel={props.chart.valueLabel ?? "Total"}
      />
    </VisSingleContainer>
  );
}
