import { componentSummaries } from "../../../../i18n/component-summaries";
import type { ComponentDocumentation } from "../reference-types";
import {
  Example as CurrencyInputExample,
  currencyInputExamples,
  currencyInputUsageCode,
} from "./currency-input";
import { Example as DateInputExample, dateInputExamples, dateInputUsageCode } from "./date-input";
import {
  Example as DatePickerExample,
  datePickerExamples,
  datePickerUsageCode,
} from "./date-picker";
import {
  Example as DateRangePickerExample,
  dateRangePickerExamples,
  dateRangePickerUsageCode,
} from "./date-range-picker";
import {
  Example as LocaleProviderExample,
  localeProviderExamples,
  localeProviderUsageCode,
} from "./locale-provider";
import {
  Example as NumberInputExample,
  numberInputExamples,
  numberInputUsageCode,
} from "./number-input";

export const docs = {
  CurrencyInput: {
    summary: componentSummaries.CurrencyInput,
    usage: {
      "pt-BR":
        'Passe o valor inicial como texto decimal canônico, com ponto e sem separador de milhar. `submitValue="raw"` envia o valor em unidades principais para o formulário, sem símbolo monetário.',
      en: 'Pass the initial value as a canonical decimal string with a period and no grouping separator. `submitValue="raw"` submits the amount in major units without a currency symbol.',
    },
    rows: [
      ["currency", "ISO 4217 code", "required"],
      ["locale", "string", "en-US"],
      ["entryMode", "decimal | minor-unit", "decimal"],
      ["currencyDisplay", "symbol | narrowSymbol | code | none", "symbol"],
      ["value / defaultValue", "canonical decimal string", "—"],
      ["onValueChange", "(details: CurrencyValueDetails) => void", "—"],
      ["min / max", "canonical decimal string", "—"],
      ["allowNegative", "boolean", "true"],
      ["submitValue", "formatted | raw", "formatted"],
      ["size / tone / rounded", "text-control visual options", "md / neutral / false"],
      ["disabled / readOnly", "boolean", "false"],
    ],
    code: currencyInputUsageCode,
    preview: CurrencyInputExample,
    examples: currencyInputExamples,
  },
  NumberInput: {
    summary: componentSummaries.NumberInput,
    usage: {
      "pt-BR":
        "Passe valores canônicos como texto. Neste exemplo, `maximumFractionDigits={0}` aceita inteiros. Um número menor que `min` permanece editável e falha na validação.",
      en: "Pass canonical values as strings. Here, `maximumFractionDigits={0}` accepts integers. A number below `min` remains editable and fails validation.",
    },
    rows: [
      ["locale", "string", "en-US"],
      ["useGrouping", "boolean", "true"],
      ["minimumFractionDigits", "number", "0"],
      ["maximumFractionDigits", "number", "max(6, minimumFractionDigits)"],
      ["maximumIntegerDigits", "number", "30"],
      ["allowNegative", "boolean", "true"],
      ["min / max", "canonical decimal string", "—"],
      ["value / defaultValue", "canonical decimal string", "—"],
      ["onValueChange", "(details: NumberValueDetails) => void", "—"],
      ["textAlign", "left | center | right", "right"],
      ["submitValue", "formatted | raw", "formatted"],
      ["size / tone / rounded", "text-control visual options", "md / neutral / false"],
      ["disabled / readOnly", "boolean", "false"],
    ],
    code: numberInputUsageCode,
    preview: NumberInputExample,
    examples: numberInputExamples,
  },
  DateInput: {
    summary: componentSummaries.DateInput,
    usage: {
      "pt-BR":
        "Use `parseDate` para construir um valor de calendário a partir de uma data ISO. O nome do campo identifica a data serializada em ISO no formulário.",
      en: "Use `parseDate` to construct a calendar value from an ISO date. The field name identifies the ISO-serialized date in the form.",
    },
    rows: [
      ["locale", "string", "provider or en-US"],
      ["value / defaultValue", "DateSelection (CalendarDate[])", "—"],
      ["onValueChange", "(details: DateValueChangeDetails) => void", "—"],
      ["min / max", "CalendarDate", "—"],
      ["isDateUnavailable", "(date, locale) => boolean", "—"],
      ["placeholderValue", "CalendarDate", "—"],
      ["shouldForceLeadingZeros", "boolean", "false"],
      ["size / tone / rounded", "text-control visual options", "md / neutral / false"],
      ["valid / invalid / disabled / readOnly", "boolean", "false"],
      ["name", "string", "—"],
    ],
    code: dateInputUsageCode,
    preview: DateInputExample,
    examples: dateInputExamples,
  },
  DatePicker: {
    summary: componentSummaries.DatePicker,
    usage: {
      "pt-BR":
        "Componha `Input`, `Trigger` e `ClearTrigger` dentro de `Control`. `Content` fornece o calendário e o posicionamento do popover.",
      en: "Compose `Input`, `Trigger`, and `ClearTrigger` inside `Control`. `Content` supplies the calendar and popup positioning.",
    },
    rows: [
      ["value / defaultValue", "DateSelection (CalendarDate[])", "—"],
      ["onValueChange", "(details: DateValueChangeDetails) => void", "—"],
      ["locale", "string", "provider or en-US"],
      ["min / max", "CalendarDate", "—"],
      ["isDateUnavailable", "(date, locale) => boolean", "—"],
      ["numOfMonths", "1 | 2", "1"],
      ["startOfWeek", "0..6 (Sunday..Saturday)", "locale default"],
      ["closeOnSelect", "boolean", "true"],
      ["open / onOpenChange", "boolean / ({ open }) => void", "—"],
      ["size / tone / rounded", "text-control visual options", "md / neutral / false"],
      ["valid / invalid / disabled / readOnly", "boolean", "false"],
      ["name", "string", "—"],
    ],
    code: datePickerUsageCode,
    preview: DatePickerExample,
    examples: datePickerExamples,
  },
  DateRangePicker: {
    summary: componentSummaries.DateRangePicker,
    usage: {
      "pt-BR":
        "Identifique a entrada inicial com `index={0}` e a final com `index={1}`. O formulário recebe cada ponta separadamente, por exemplo `trip[start]` e `trip[end]`.",
      en: "Use `index={0}` for the start input and `index={1}` for the end input. The form receives each endpoint separately, for example as `trip[start]` and `trip[end]`.",
    },
    rows: [
      ["value / defaultValue", "DateSelection ((CalendarDate | null)[])", "—"],
      ["onValueChange", "(details: DateValueChangeDetails) => void", "—"],
      ["locale", "string", "provider or en-US"],
      ["name", "string", "—"],
      ["names", "{ start: string; end: string }", "derived from name"],
      ["min / max", "CalendarDate", "—"],
      ["isDateUnavailable", "(date, locale) => boolean", "—"],
      ["numOfMonths", "1 | 2", "1"],
      ["startOfWeek", "0..6 (Sunday..Saturday)", "locale default"],
      ["closeOnSelect", "boolean", "true"],
      ["index (Input)", "0 | 1", "0"],
      ["size / tone / rounded", "text-control visual options", "md / neutral / false"],
      ["valid / invalid / disabled / readOnly", "boolean", "false"],
    ],
    code: dateRangePickerUsageCode,
    preview: DateRangePickerExample,
    examples: dateRangePickerExamples,
  },
  LocaleProvider: {
    summary: componentSummaries.LocaleProvider,
    usage: {
      "pt-BR":
        "O primeiro DateInput herda o locale do provedor. O segundo mostra a mesma data em francês ao definir seu próprio `locale`. A data civil continua a mesma e a direção de texto (`dir`) é derivada automaticamente do locale.",
      en: "The first DateInput inherits the provider locale. The second displays the same date in French by setting its own `locale`. The underlying calendar date stays the same and text direction (`dir`) is derived automatically from the locale.",
    },
    rows: [
      ["locale", "BCP 47 locale tag", "required (en-US fallback without provider)"],
      ["children", "JSX.Element", "—"],
    ],
    code: localeProviderUsageCode,
    preview: LocaleProviderExample,
    examples: localeProviderExamples,
  },
} satisfies Record<string, ComponentDocumentation>;
