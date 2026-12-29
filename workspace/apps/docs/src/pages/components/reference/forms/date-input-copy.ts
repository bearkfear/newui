import type { Locales } from "../../../../i18n/i18n-types";

export const dateInputCopy = {
  "pt-BR": {
    intlLocale: "pt-BR",
    dueLabel: "Data de vencimento",
    dueDesc: "Use as setas ou digite os números para navegar entre dia, mês e ano.",
    ptBrLabel: "Português (pt-BR · DD/MM/AAAA)",
    enUsLabel: "Inglês (en-US · MM/DD/YYYY)",
    jaJpLabel: "Japonês (ja-JP · AAAA/MM/DD)",
    leadingZerosLabel: "en-US com zeros à esquerda (shouldForceLeadingZeros)",
    controlledLabel: "Data do evento (ano de 2026)",
    controlledDesc: "Restrito a 2026 via min e max (01/01/2026 a 31/12/2026).",
    presetStart: "01/01/2026",
    presetMidYear: "15/06/2026",
    presetEnd: "31/12/2026",
    presetClear: "Limpar",
    emptyValue: "vazio",
    sizeSmLabel: "Pequeno (sm)",
    sizeLgLabel: "Grande (lg) e rounded",
    validLabel: "Data confirmada",
    validHint: "Prazo dentro da janela de entrega.",
    invalidLabel: "Data de início",
    invalidError: "Informe uma data válida.",
    disabledLabel: "Desabilitado",
    readOnlyLabel: "Somente leitura",
  },
  en: {
    intlLocale: "en-US",
    dueLabel: "Due date",
    dueDesc: "Use arrow keys or type digits to move across day, month, and year segments.",
    ptBrLabel: "Portuguese (pt-BR · DD/MM/YYYY)",
    enUsLabel: "English (en-US · MM/DD/YYYY)",
    jaJpLabel: "Japanese (ja-JP · YYYY/MM/DD)",
    leadingZerosLabel: "en-US with leading zeros (shouldForceLeadingZeros)",
    controlledLabel: "Event date (year 2026)",
    controlledDesc: "Bounded to 2026 via min and max (01/01/2026 to 12/31/2026).",
    presetStart: "2026-01-01",
    presetMidYear: "2026-06-15",
    presetEnd: "2026-12-31",
    presetClear: "Clear",
    emptyValue: "empty",
    sizeSmLabel: "Small (sm)",
    sizeLgLabel: "Large (lg) and rounded",
    validLabel: "Confirmed date",
    validHint: "Deadline is within the delivery window.",
    invalidLabel: "Start date",
    invalidError: "Enter a valid date.",
    disabledLabel: "Disabled",
    readOnlyLabel: "Read-only",
  },
} as const;

export function dateInputUsageCode(locale: Locales) {
  const text = dateInputCopy[locale];
  return `import { DateInput, Field, parseDate } from "@egcs/newui/forms";

<Field.Root>
  <Field.Label>${text.dueLabel}</Field.Label>
  <DateInput.Root
    name="dueDate"
    locale="${text.intlLocale}"
    defaultValue={[parseDate("2028-02-29")]}
  >
    <DateInput.Control />
  </DateInput.Root>
  <Field.Description>${text.dueDesc}</Field.Description>
</Field.Root>`;
}

export function dateInputLocalesCode(locale: Locales) {
  const text = dateInputCopy[locale];
  return `<Field.Root>
  <Field.Label>${text.ptBrLabel}</Field.Label>
  <DateInput.Root locale="pt-BR" defaultValue={[parseDate("2026-03-05")]}>
    <DateInput.Control />
  </DateInput.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.enUsLabel}</Field.Label>
  <DateInput.Root locale="en-US" defaultValue={[parseDate("2026-03-05")]}>
    <DateInput.Control />
  </DateInput.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.jaJpLabel}</Field.Label>
  <DateInput.Root locale="ja-JP" defaultValue={[parseDate("2026-03-05")]}>
    <DateInput.Control />
  </DateInput.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.leadingZerosLabel}</Field.Label>
  <DateInput.Root
    locale="en-US"
    shouldForceLeadingZeros
    defaultValue={[parseDate("2026-03-05")]}
  >
    <DateInput.Control />
  </DateInput.Root>
</Field.Root>`;
}

export function dateInputControlledCode(locale: Locales) {
  const text = dateInputCopy[locale];
  return `import { DateInput, type DateSelection, Field, parseDate } from "@egcs/newui/forms";
import { createSignal } from "solid-js";

const minDate = parseDate("2026-01-01");
const maxDate = parseDate("2026-12-31");
const [selection, setSelection] = createSignal<DateSelection>([parseDate("2026-06-15")]);
const [iso, setIso] = createSignal("2026-06-15");

<Field.Root>
  <Field.Label>${text.controlledLabel}</Field.Label>
  <DateInput.Root
    locale="${text.intlLocale}"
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
  <Field.Description>${text.controlledDesc}</Field.Description>
</Field.Root>`;
}

export function dateInputStatesCode(locale: Locales) {
  const text = dateInputCopy[locale];
  return `<Field.Root>
  <Field.Label>${text.sizeSmLabel}</Field.Label>
  <DateInput.Root size="sm" locale="${text.intlLocale}" defaultValue={[parseDate("2026-06-15")]}>
    <DateInput.Control />
  </DateInput.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.sizeLgLabel}</Field.Label>
  <DateInput.Root size="lg" rounded locale="${text.intlLocale}" defaultValue={[parseDate("2026-06-15")]}>
    <DateInput.Control />
  </DateInput.Root>
</Field.Root>

<Field.Root valid>
  <Field.Label>${text.validLabel}</Field.Label>
  <DateInput.Root locale="${text.intlLocale}" defaultValue={[parseDate("2026-06-15")]}>
    <DateInput.Control />
  </DateInput.Root>
  <Field.SuccessText>${text.validHint}</Field.SuccessText>
</Field.Root>

<Field.Root invalid>
  <Field.Label>${text.invalidLabel}</Field.Label>
  <DateInput.Root locale="${text.intlLocale}" placeholderValue={parseDate("2026-06-15")}>
    <DateInput.Control />
  </DateInput.Root>
  <Field.ErrorText>${text.invalidError}</Field.ErrorText>
</Field.Root>

<Field.Root disabled>
  <Field.Label>${text.disabledLabel}</Field.Label>
  <DateInput.Root locale="${text.intlLocale}" defaultValue={[parseDate("2026-06-15")]}>
    <DateInput.Control />
  </DateInput.Root>
</Field.Root>

<Field.Root readOnly>
  <Field.Label>${text.readOnlyLabel}</Field.Label>
  <DateInput.Root locale="${text.intlLocale}" defaultValue={[parseDate("2026-06-15")]}>
    <DateInput.Control />
  </DateInput.Root>
</Field.Root>`;
}
