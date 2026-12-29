import { Button, Text } from "@egcs/newui";
import { DateInput, type DateSelection, Field, parseDate } from "@egcs/newui/forms";
import { createSignal } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  dateInputControlledCode,
  dateInputCopy,
  dateInputLocalesCode,
  dateInputStatesCode,
} from "./date-input-copy";

export { dateInputUsageCode } from "./date-input-copy";

export function Example(props: { locale: Locales }) {
  const text = () => dateInputCopy[props.locale];

  return (
    <Field.Root style={{ width: "min(100%, 22rem)" }}>
      <Field.Label>{text().dueLabel}</Field.Label>
      <DateInput.Root
        name="dueDate"
        locale={text().intlLocale}
        defaultValue={[parseDate("2028-02-29")]}
      >
        <DateInput.Control />
      </DateInput.Root>
      <Field.Description>{text().dueDesc}</Field.Description>
    </Field.Root>
  );
}

function DateInputLocalesExample(props: { locale: Locales }) {
  const text = () => dateInputCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 36rem)" }}>
      <Field.Root>
        <Field.Label>{text().ptBrLabel}</Field.Label>
        <DateInput.Root locale="pt-BR" defaultValue={[parseDate("2026-03-05")]}>
          <DateInput.Control />
        </DateInput.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().enUsLabel}</Field.Label>
        <DateInput.Root locale="en-US" defaultValue={[parseDate("2026-03-05")]}>
          <DateInput.Control />
        </DateInput.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().jaJpLabel}</Field.Label>
        <DateInput.Root locale="ja-JP" defaultValue={[parseDate("2026-03-05")]}>
          <DateInput.Control />
        </DateInput.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().leadingZerosLabel}</Field.Label>
        <DateInput.Root
          locale="en-US"
          shouldForceLeadingZeros
          defaultValue={[parseDate("2026-03-05")]}
        >
          <DateInput.Control />
        </DateInput.Root>
      </Field.Root>
    </div>
  );
}

function DateInputControlledExample(props: { locale: Locales }) {
  const text = () => dateInputCopy[props.locale];
  const minDate = parseDate("2026-01-01");
  const maxDate = parseDate("2026-12-31");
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
        <DateInput.Root
          locale={text().intlLocale}
          value={selection()}
          min={minDate}
          max={maxDate}
          placeholderValue={parseDate("2026-06-15")}
          onValueChange={(details) => {
            setSelection(details.value);
            setIso(details.valueAsString[0] ?? "");
          }}
        >
          <DateInput.Control />
        </DateInput.Root>
        <Field.Description>{text().controlledDesc}</Field.Description>
      </Field.Root>
      <div class="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => applyDate("2026-01-01")}>
          {text().presetStart}
        </Button>
        <Button size="sm" variant="outline" onClick={() => applyDate("2026-06-15")}>
          {text().presetMidYear}
        </Button>
        <Button size="sm" variant="outline" onClick={() => applyDate("2026-12-31")}>
          {text().presetEnd}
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

function DateInputStatesExample(props: { locale: Locales }) {
  const text = () => dateInputCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 36rem)" }}>
      <Field.Root>
        <Field.Label>{text().sizeSmLabel}</Field.Label>
        <DateInput.Root
          size="sm"
          locale={text().intlLocale}
          defaultValue={[parseDate("2026-06-15")]}
        >
          <DateInput.Control />
        </DateInput.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().sizeLgLabel}</Field.Label>
        <DateInput.Root
          size="lg"
          rounded
          locale={text().intlLocale}
          defaultValue={[parseDate("2026-06-15")]}
        >
          <DateInput.Control />
        </DateInput.Root>
      </Field.Root>
      <Field.Root valid>
        <Field.Label>{text().validLabel}</Field.Label>
        <DateInput.Root locale={text().intlLocale} defaultValue={[parseDate("2026-06-15")]}>
          <DateInput.Control />
        </DateInput.Root>
        <Field.SuccessText>{text().validHint}</Field.SuccessText>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>{text().invalidLabel}</Field.Label>
        <DateInput.Root locale={text().intlLocale} placeholderValue={parseDate("2026-06-15")}>
          <DateInput.Control />
        </DateInput.Root>
        <Field.ErrorText>{text().invalidError}</Field.ErrorText>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>{text().disabledLabel}</Field.Label>
        <DateInput.Root locale={text().intlLocale} defaultValue={[parseDate("2026-06-15")]}>
          <DateInput.Control />
        </DateInput.Root>
      </Field.Root>
      <Field.Root readOnly>
        <Field.Label>{text().readOnlyLabel}</Field.Label>
        <DateInput.Root locale={text().intlLocale} defaultValue={[parseDate("2026-06-15")]}>
          <DateInput.Control />
        </DateInput.Root>
      </Field.Root>
    </div>
  );
}

export const dateInputExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "locales",
    title: { "pt-BR": "Locales e zeros à esquerda", en: "Locales and leading zeros" },
    description: {
      "pt-BR":
        "O `locale` ajusta automaticamente a ordem e os separadores dos segmentos (dia, mês e ano). Ative `shouldForceLeadingZeros` para manter dois dígitos fixos em dia e mês.",
      en: "`locale` adjusts segment order and separators automatically. Set `shouldForceLeadingZeros` to always display two-digit day and month segments.",
    },
    code: dateInputLocalesCode,
    preview: DateInputLocalesExample,
  },
  {
    id: "controlled-and-bounds",
    title: { "pt-BR": "Estado controlado e limites", en: "Controlled state and bounds" },
    description: {
      "pt-BR":
        "Controle a seleção com `value` (`DateSelection`) e `onValueChange` (que devolve tanto `CalendarDate` quanto `valueAsString` em ISO). Combine com `min`, `max` e `placeholderValue` para validação e estado vazio previsível.",
      en: "Control selection with `value` (`DateSelection`) and `onValueChange` (returning both `CalendarDate` objects and ISO `valueAsString`). Pair with `min`, `max`, and `placeholderValue` for bounds and deterministic empty placeholders.",
    },
    code: dateInputControlledCode,
    preview: DateInputControlledExample,
  },
  {
    id: "sizes-and-states",
    title: { "pt-BR": "Tamanhos e estados", en: "Sizes and states" },
    description: {
      "pt-BR":
        "`DateInput.Root` aceita `size` (`sm`, `md`, `lg`), `tone` e `rounded`, além de herdar `valid`, `invalid`, `disabled`, `readOnly` e `required` de `Field.Root`.",
      en: "`DateInput.Root` supports `size` (`sm`, `md`, `lg`), `tone`, and `rounded`, and inherits `valid`, `invalid`, `disabled`, `readOnly`, and `required` from `Field.Root`.",
    },
    code: dateInputStatesCode,
    preview: DateInputStatesExample,
  },
];
