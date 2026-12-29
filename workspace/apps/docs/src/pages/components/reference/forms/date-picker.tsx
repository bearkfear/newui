import { Button, Text } from "@egcs/newui";
import {
  type CalendarDate,
  DatePicker,
  type DateSelection,
  Field,
  parseDate,
} from "@egcs/newui/forms";
import { createSignal } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  datePickerConstraintsCode,
  datePickerControlledCode,
  datePickerCopy,
  datePickerStatesCode,
} from "./date-picker-copy";

export { datePickerUsageCode } from "./date-picker-copy";

const isWeekend = (date: CalendarDate) => {
  const day = date.toDate("UTC").getUTCDay();
  return day === 0 || day === 6;
};

export function Example(props: { locale: Locales }) {
  const text = () => datePickerCopy[props.locale];

  return (
    <Field.Root style={{ width: "min(100%, 22rem)" }}>
      <Field.Label>{text().departureLabel}</Field.Label>
      <DatePicker.Root
        name="departure"
        locale={text().intlLocale}
        defaultValue={[parseDate("2028-02-29")]}
      >
        <DatePicker.Control>
          <DatePicker.Input />
          <DatePicker.Trigger />
          <DatePicker.ClearTrigger />
        </DatePicker.Control>
        <DatePicker.Content />
      </DatePicker.Root>
      <Field.Description>{text().departureDesc}</Field.Description>
    </Field.Root>
  );
}

function DatePickerConstraintsExample(props: { locale: Locales }) {
  const text = () => datePickerCopy[props.locale];

  return (
    <Field.Root style={{ width: "min(100%, 24rem)" }}>
      <Field.Label>{text().deliveryLabel}</Field.Label>
      <DatePicker.Root
        locale={text().intlLocale}
        min={parseDate("2026-06-01")}
        max={parseDate("2026-06-30")}
        startOfWeek={1}
        isDateUnavailable={isWeekend}
        defaultValue={[parseDate("2026-06-10")]}
      >
        <DatePicker.Control>
          <DatePicker.Input />
          <DatePicker.Trigger />
          <DatePicker.ClearTrigger />
        </DatePicker.Control>
        <DatePicker.Content />
      </DatePicker.Root>
      <Field.Description>{text().deliveryDesc}</Field.Description>
    </Field.Root>
  );
}

function DatePickerControlledExample(props: { locale: Locales }) {
  const text = () => datePickerCopy[props.locale];
  const [selection, setSelection] = createSignal<DateSelection>([parseDate("2026-06-15")]);
  const [iso, setIso] = createSignal("2026-06-15");

  const applyDate = (nextIso: string) => {
    if (!nextIso) {
      setSelection([]);
      setIso("");
      return;
    }
    setSelection([parseDate(nextIso)]);
    setIso(nextIso);
  };

  return (
    <div class="grid gap-3" style={{ width: "min(100%, 26rem)" }}>
      <Field.Root>
        <Field.Label>{text().controlledLabel}</Field.Label>
        <DatePicker.Root
          locale={text().intlLocale}
          value={selection()}
          numOfMonths={2}
          closeOnSelect={false}
          onValueChange={(details) => {
            setSelection(details.value);
            setIso(details.valueAsString[0] ?? "");
          }}
        >
          <DatePicker.Control>
            <DatePicker.Input />
            <DatePicker.Trigger />
            <DatePicker.ClearTrigger />
          </DatePicker.Control>
          <DatePicker.Content />
        </DatePicker.Root>
        <Field.Description>{text().controlledDesc}</Field.Description>
      </Field.Root>
      <div class="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => applyDate("2026-06-01")}>
          {text().presetStart}
        </Button>
        <Button size="sm" variant="outline" onClick={() => applyDate("2026-06-15")}>
          {text().presetMid}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => applyDate("")}>
          {text().presetClear}
        </Button>
      </div>
      <Text role="status" size="7" tone="muted" class="m-0 font-mono">
        {`ISO: ${iso() || text().emptyValue}`}
      </Text>
    </div>
  );
}

function DatePickerStatesExample(props: { locale: Locales }) {
  const text = () => datePickerCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 36rem)" }}>
      <Field.Root>
        <Field.Label>{text().sizeSmLabel}</Field.Label>
        <DatePicker.Root
          size="sm"
          locale={text().intlLocale}
          defaultValue={[parseDate("2026-06-15")]}
        >
          <DatePicker.Control>
            <DatePicker.Input />
            <DatePicker.Trigger />
          </DatePicker.Control>
          <DatePicker.Content />
        </DatePicker.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().sizeLgLabel}</Field.Label>
        <DatePicker.Root
          size="lg"
          rounded
          locale={text().intlLocale}
          defaultValue={[parseDate("2026-06-15")]}
        >
          <DatePicker.Control>
            <DatePicker.Input />
            <DatePicker.Trigger />
          </DatePicker.Control>
          <DatePicker.Content />
        </DatePicker.Root>
      </Field.Root>
      <Field.Root valid>
        <Field.Label>{text().validLabel}</Field.Label>
        <DatePicker.Root locale={text().intlLocale} defaultValue={[parseDate("2026-06-15")]}>
          <DatePicker.Control>
            <DatePicker.Input />
            <DatePicker.Trigger />
          </DatePicker.Control>
          <DatePicker.Content />
        </DatePicker.Root>
        <Field.SuccessText>{text().validHint}</Field.SuccessText>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>{text().invalidLabel}</Field.Label>
        <DatePicker.Root locale={text().intlLocale} placeholderValue={parseDate("2026-06-15")}>
          <DatePicker.Control>
            <DatePicker.Input />
            <DatePicker.Trigger />
          </DatePicker.Control>
          <DatePicker.Content />
        </DatePicker.Root>
        <Field.ErrorText>{text().invalidError}</Field.ErrorText>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>{text().disabledLabel}</Field.Label>
        <DatePicker.Root locale={text().intlLocale} defaultValue={[parseDate("2026-06-15")]}>
          <DatePicker.Control>
            <DatePicker.Input />
            <DatePicker.Trigger />
          </DatePicker.Control>
          <DatePicker.Content />
        </DatePicker.Root>
      </Field.Root>
      <Field.Root readOnly>
        <Field.Label>{text().readOnlyLabel}</Field.Label>
        <DatePicker.Root locale={text().intlLocale} defaultValue={[parseDate("2026-06-15")]}>
          <DatePicker.Control>
            <DatePicker.Input />
            <DatePicker.Trigger />
          </DatePicker.Control>
          <DatePicker.Content />
        </DatePicker.Root>
      </Field.Root>
    </div>
  );
}

export const datePickerExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "constraints",
    title: {
      "pt-BR": "Limites e dias indisponíveis",
      en: "Bounds and unavailable dates",
    },
    description: {
      "pt-BR":
        "Combine `min`, `max`, `isDateUnavailable` e `startOfWeek` para restringir o intervalo selecionável e desabilitar datas específicas (como fins de semana) no calendário.",
      en: "Combine `min`, `max`, `isDateUnavailable`, and `startOfWeek` to restrict the selectable range and disable specific days (such as weekends) in the calendar.",
    },
    code: datePickerConstraintsCode,
    preview: DatePickerConstraintsExample,
  },
  {
    id: "two-months-controlled",
    title: {
      "pt-BR": "Dois meses e estado controlado",
      en: "Two months and controlled state",
    },
    description: {
      "pt-BR":
        "`numOfMonths={2}` exibe dois meses lado a lado em telas largas (e recolhe para um mês abaixo de `42rem`). Com `closeOnSelect={false}`, o popover permanece aberto enquanto `value` e `onValueChange` atualizam a seleção.",
      en: "`numOfMonths={2}` displays two adjacent months on wide screens (collapsing to one below `42rem`). With `closeOnSelect={false}`, the popover stays open while `value` and `onValueChange` update the selection.",
    },
    code: datePickerControlledCode,
    preview: DatePickerControlledExample,
  },
  {
    id: "sizes-and-states",
    title: { "pt-BR": "Tamanhos e estados", en: "Sizes and states" },
    description: {
      "pt-BR":
        "`DatePicker.Root` compartilha `size` (`sm`, `md`, `lg`), `tone` e `rounded`, além de herdar `valid`, `invalid`, `disabled`, `readOnly` e `required` de `Field.Root`.",
      en: "`DatePicker.Root` shares `size` (`sm`, `md`, `lg`), `tone`, and `rounded`, and inherits `valid`, `invalid`, `disabled`, `readOnly`, and `required` from `Field.Root`.",
    },
    code: datePickerStatesCode,
    preview: DatePickerStatesExample,
  },
];
