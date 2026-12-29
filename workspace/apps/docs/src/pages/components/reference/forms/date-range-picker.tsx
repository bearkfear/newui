import { Button, Text } from "@egcs/newui";
import {
  type CalendarDate,
  DateRangePicker,
  type DateSelection,
  Field,
  parseDate,
} from "@egcs/newui/forms";
import { createSignal } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  dateRangePickerConstraintsCode,
  dateRangePickerControlledCode,
  dateRangePickerCopy,
  dateRangePickerStatesCode,
} from "./date-range-picker-copy";

export { dateRangePickerUsageCode } from "./date-range-picker-copy";

const isWeekend = (date: CalendarDate) => {
  const day = date.toDate("UTC").getUTCDay();
  return day === 0 || day === 6;
};

export function Example(props: { locale: Locales }) {
  const text = () => dateRangePickerCopy[props.locale];

  return (
    <Field.Root style={{ width: "min(100%, 34rem)" }}>
      <Field.Label>{text().tripLabel}</Field.Label>
      <DateRangePicker.Root
        name="trip"
        locale={text().intlLocale}
        numOfMonths={2}
        defaultValue={[parseDate("2028-02-29"), parseDate("2028-03-05")]}
      >
        <DateRangePicker.Control>
          <DateRangePicker.Input index={0} />
          <DateRangePicker.Input index={1} />
          <DateRangePicker.Trigger />
          <DateRangePicker.ClearTrigger />
        </DateRangePicker.Control>
        <DateRangePicker.Content />
      </DateRangePicker.Root>
      <Field.Description>{text().tripDesc}</Field.Description>
    </Field.Root>
  );
}

function DateRangePickerControlledExample(props: { locale: Locales }) {
  const text = () => dateRangePickerCopy[props.locale];
  const [selection, setSelection] = createSignal<DateSelection>([
    parseDate("2026-06-01"),
    parseDate("2026-06-07"),
  ]);
  const [isoRange, setIsoRange] = createSignal<string[]>(["2026-06-01", "2026-06-07"]);

  const applyRange = (start?: string, end?: string) => {
    if (!start || !end) {
      setSelection([]);
      setIsoRange([]);
      return;
    }
    setSelection([parseDate(start), parseDate(end)]);
    setIsoRange([start, end]);
  };

  return (
    <div class="grid gap-3" style={{ width: "min(100%, 34rem)" }}>
      <Field.Root>
        <Field.Label>{text().controlledLabel}</Field.Label>
        <DateRangePicker.Root
          locale={text().intlLocale}
          names={{ start: "from", end: "to" }}
          numOfMonths={2}
          closeOnSelect={false}
          value={selection()}
          onValueChange={(details) => {
            setSelection(details.value);
            setIsoRange(details.valueAsString);
          }}
        >
          <DateRangePicker.Control>
            <DateRangePicker.Input index={0} />
            <DateRangePicker.Input index={1} />
            <DateRangePicker.Trigger />
            <DateRangePicker.ClearTrigger />
          </DateRangePicker.Control>
          <DateRangePicker.Content />
        </DateRangePicker.Root>
        <Field.Description>{text().controlledDesc}</Field.Description>
      </Field.Root>
      <div class="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => applyRange("2026-06-01", "2026-06-07")}>
          {text().presetWeek}
        </Button>
        <Button size="sm" variant="outline" onClick={() => applyRange("2026-06-15", "2026-06-30")}>
          {text().presetFortnight}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => applyRange()}>
          {text().presetClear}
        </Button>
      </div>
      <Text role="status" size="7" tone="muted" class="m-0 font-mono">
        {`${text().startPrefix}: ${isoRange()[0] || text().emptyValue} · ${text().endPrefix}: ${isoRange()[1] || text().emptyValue}`}
      </Text>
    </div>
  );
}

function DateRangePickerConstraintsExample(props: { locale: Locales }) {
  const text = () => dateRangePickerCopy[props.locale];

  return (
    <Field.Root style={{ width: "min(100%, 34rem)" }}>
      <Field.Label>{text().sprintLabel}</Field.Label>
      <DateRangePicker.Root
        locale={text().intlLocale}
        min={parseDate("2026-06-01")}
        max={parseDate("2026-06-30")}
        startOfWeek={1}
        isDateUnavailable={isWeekend}
        defaultValue={[parseDate("2026-06-08"), parseDate("2026-06-12")]}
      >
        <DateRangePicker.Control>
          <DateRangePicker.Input index={0} />
          <DateRangePicker.Input index={1} />
          <DateRangePicker.Trigger />
          <DateRangePicker.ClearTrigger />
        </DateRangePicker.Control>
        <DateRangePicker.Content />
      </DateRangePicker.Root>
      <Field.Description>{text().sprintDesc}</Field.Description>
    </Field.Root>
  );
}

function DateRangePickerStatesExample(props: { locale: Locales }) {
  const text = () => dateRangePickerCopy[props.locale];

  return (
    <div class="grid gap-4" style={{ width: "min(100%, 34rem)" }}>
      <Field.Root>
        <Field.Label>{text().sizeSmLabel}</Field.Label>
        <DateRangePicker.Root
          size="sm"
          locale={text().intlLocale}
          defaultValue={[parseDate("2026-06-08"), parseDate("2026-06-12")]}
        >
          <DateRangePicker.Control>
            <DateRangePicker.Input index={0} />
            <DateRangePicker.Input index={1} />
            <DateRangePicker.Trigger />
          </DateRangePicker.Control>
          <DateRangePicker.Content />
        </DateRangePicker.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().sizeLgLabel}</Field.Label>
        <DateRangePicker.Root
          size="lg"
          rounded
          locale={text().intlLocale}
          defaultValue={[parseDate("2026-06-08"), parseDate("2026-06-12")]}
        >
          <DateRangePicker.Control>
            <DateRangePicker.Input index={0} />
            <DateRangePicker.Input index={1} />
            <DateRangePicker.Trigger />
          </DateRangePicker.Control>
          <DateRangePicker.Content />
        </DateRangePicker.Root>
      </Field.Root>
      <Field.Root valid>
        <Field.Label>{text().validLabel}</Field.Label>
        <DateRangePicker.Root
          locale={text().intlLocale}
          defaultValue={[parseDate("2026-06-08"), parseDate("2026-06-12")]}
        >
          <DateRangePicker.Control>
            <DateRangePicker.Input index={0} />
            <DateRangePicker.Input index={1} />
            <DateRangePicker.Trigger />
          </DateRangePicker.Control>
          <DateRangePicker.Content />
        </DateRangePicker.Root>
        <Field.SuccessText>{text().validHint}</Field.SuccessText>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>{text().invalidLabel}</Field.Label>
        <DateRangePicker.Root locale={text().intlLocale} placeholderValue={parseDate("2026-06-15")}>
          <DateRangePicker.Control>
            <DateRangePicker.Input index={0} />
            <DateRangePicker.Input index={1} />
            <DateRangePicker.Trigger />
          </DateRangePicker.Control>
          <DateRangePicker.Content />
        </DateRangePicker.Root>
        <Field.ErrorText>{text().invalidError}</Field.ErrorText>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>{text().disabledLabel}</Field.Label>
        <DateRangePicker.Root
          locale={text().intlLocale}
          defaultValue={[parseDate("2026-06-08"), parseDate("2026-06-12")]}
        >
          <DateRangePicker.Control>
            <DateRangePicker.Input index={0} />
            <DateRangePicker.Input index={1} />
            <DateRangePicker.Trigger />
          </DateRangePicker.Control>
          <DateRangePicker.Content />
        </DateRangePicker.Root>
      </Field.Root>
      <Field.Root readOnly>
        <Field.Label>{text().readOnlyLabel}</Field.Label>
        <DateRangePicker.Root
          locale={text().intlLocale}
          defaultValue={[parseDate("2026-06-08"), parseDate("2026-06-12")]}
        >
          <DateRangePicker.Control>
            <DateRangePicker.Input index={0} />
            <DateRangePicker.Input index={1} />
            <DateRangePicker.Trigger />
          </DateRangePicker.Control>
          <DateRangePicker.Content />
        </DateRangePicker.Root>
      </Field.Root>
    </div>
  );
}

export const dateRangePickerExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "controlled-and-presets",
    title: {
      "pt-BR": "Estado controlado, atalhos e nomes de formulário",
      en: "Controlled state, presets, and form names",
    },
    description: {
      "pt-BR":
        "Controle o intervalo com `value` e `onValueChange` (recebendo objetos `CalendarDate` e strings ISO), personalize os nomes enviados ao formulário via `names={{ start, end }}` e use `closeOnSelect={false}` para manter o calendário aberto durante ajustes.",
      en: "Control the range with `value` and `onValueChange` (receiving `CalendarDate` values and ISO strings), customize submitted field names with `names={{ start, end }}`, and set `closeOnSelect={false}` to keep the calendar open while adjusting.",
    },
    code: dateRangePickerControlledCode,
    preview: DateRangePickerControlledExample,
  },
  {
    id: "constraints",
    title: {
      "pt-BR": "Limites e dias indisponíveis",
      en: "Bounds and unavailable dates",
    },
    description: {
      "pt-BR":
        "Combine `min`, `max`, `startOfWeek` e `isDateUnavailable` para restringir o período aceito e bloquear fins de semana ou feriados no calendário.",
      en: "Combine `min`, `max`, `startOfWeek`, and `isDateUnavailable` to restrict the accepted window and block weekends or holidays in the calendar.",
    },
    code: dateRangePickerConstraintsCode,
    preview: DateRangePickerConstraintsExample,
  },
  {
    id: "sizes-and-states",
    title: { "pt-BR": "Tamanhos e estados", en: "Sizes and states" },
    description: {
      "pt-BR":
        "`DateRangePicker.Root` compartilha `size` (`sm`, `md`, `lg`), `tone` e `rounded`, além de herdar `valid`, `invalid`, `disabled`, `readOnly` e `required` de `Field.Root`.",
      en: "`DateRangePicker.Root` shares `size` (`sm`, `md`, `lg`), `tone`, and `rounded`, and inherits `valid`, `invalid`, `disabled`, `readOnly`, and `required` from `Field.Root`.",
    },
    code: dateRangePickerStatesCode,
    preview: DateRangePickerStatesExample,
  },
];
