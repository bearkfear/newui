import { componentSummaries } from "../../../i18n/component-summaries";
import type { Locales } from "../../../i18n/i18n-types";
import { ChartPreview } from "./chart-preview";
import { labels, seriesData } from "./chart-preview-data";
import type { ComponentDocumentation } from "./reference-types";

function chartExample(chart: "BarChart" | "LineChart" | "DonutChart", locale: Locales) {
  const text = labels[locale];
  const title =
    chart === "BarChart" ? text.orders : chart === "LineChart" ? text.trend : text.channels;
  const values = chart === "LineChart" ? text.visits : text.values;
  const chartValues =
    chart === "DonutChart"
      ? "value={(row) => row.count}"
      : `series={[{ label: ${JSON.stringify(values)}, value: (row) => row.count }]}`;
  return `import { ${chart} } from "@egcs/newui/charts";

const data = ${JSON.stringify(seriesData(locale, chart), null, 2)};
const number = new Intl.NumberFormat("${locale}");

<${chart}
  title=${JSON.stringify(title)}
  data={data}
  label={(row) => row.name}
  ${chartValues}
  height={200}
  valueFormat={number.format}
/>`;
}

const xyRows = [
  ["data", "Datum[]", "—"],
  ["title / label", "string / (datum: Datum) => string", "—"],
  ["series", "{ label, value, tone? }[]", "—"],
  ["height", "number (px)", "260"],
  ["valueFormat / axisFormat", "(value: number) => string", "—"],
  ["labels", "ChartLabels", "—"],
] as const;

export const docs = {
  BarChart: {
    summary: componentSummaries.BarChart,
    usage: {
      "pt-BR":
        "Passe os registros na ordem desejada e defina um acessor numérico por série. Abra Ver dados para ler os valores exatos de cada categoria.",
      en: "Pass records in display order and give each series a numeric accessor. Open View data to read exact values by category.",
    },
    rows: xyRows,
    code: (locale) => chartExample("BarChart", locale),
    preview: (props) => <ChartPreview locale={props.locale} kind="BarChart" />,
  },
  DonutChart: {
    summary: componentSummaries.DonutChart,
    usage: {
      "pt-BR":
        "Use valores finitos e não negativos em `value`. A rosca mostra proporções, e a tabela detalha os valores sem depender das cores.",
      en: "Return finite nonnegative values from `value`. The donut shows proportions and the table exposes exact values without relying on color.",
    },
    rows: [
      ["data", "Datum[]", "—"],
      ["title / label", "string / (datum: Datum) => string", "—"],
      ["value", "(datum: Datum) => number", "—"],
      ["tone", "(datum: Datum) => ChartTone", "—"],
      ["height", "number (px)", "260"],
      ["valueLabel", "string", "—"],
    ],
    code: (locale) => chartExample("DonutChart", locale),
    preview: (props) => <ChartPreview locale={props.locale} kind="DonutChart" />,
  },
  LineChart: {
    summary: componentSummaries.LineChart,
    usage: {
      "pt-BR":
        "Ordene períodos ou etapas antes de passar `data`. Use `axisFormat` para abreviar o eixo e `valueFormat` para manter os números completos na tabela.",
      en: "Sort periods or stages before passing `data`. Use `axisFormat` for compact ticks and `valueFormat` for full values in the data table.",
    },
    rows: xyRows,
    code: (locale) => chartExample("LineChart", locale),
    preview: (props) => <ChartPreview locale={props.locale} kind="LineChart" />,
  },
} satisfies Record<string, ComponentDocumentation>;
