import type { Locales } from "../../../../i18n/i18n-types";

export const datePickerCopy = {
  "pt-BR": {
    intlLocale: "pt-BR",
    departureLabel: "Data de partida",
    departureDesc: "Digite nos segmentos ou abra o calendário para escolher o dia.",
    deliveryLabel: "Agendamento de entrega (dias úteis de jun/2026)",
    deliveryDesc: "Fins de semana bloqueados via isDateUnavailable e semana iniciando na segunda.",
    controlledLabel: "Data da reserva (2 meses · closeOnSelect={false})",
    controlledDesc: "O calendário permanece aberto ao selecionar para facilitar comparações.",
    presetStart: "01/06/2026",
    presetMid: "15/06/2026",
    presetClear: "Limpar",
    emptyValue: "nenhuma data",
    sizeSmLabel: "Pequeno (sm)",
    sizeLgLabel: "Grande (lg) e rounded",
    validLabel: "Data confirmada",
    validHint: "Horário disponível para o dia escolhido.",
    invalidLabel: "Data de retorno",
    invalidError: "Selecione uma data válida.",
    disabledLabel: "Desabilitado",
    readOnlyLabel: "Somente leitura",
  },
  en: {
    intlLocale: "en-US",
    departureLabel: "Departure date",
    departureDesc: "Type into the segments or open the calendar popup to pick a day.",
    deliveryLabel: "Delivery slot (June 2026 weekdays)",
    deliveryDesc: "Weekends are blocked via isDateUnavailable with Monday as the first weekday.",
    controlledLabel: "Booking date (2 months · closeOnSelect={false})",
    controlledDesc: "The popup stays open after selection so you can compare dates easily.",
    presetStart: "2026-06-01",
    presetMid: "2026-06-15",
    presetClear: "Clear",
    emptyValue: "no date",
    sizeSmLabel: "Small (sm)",
    sizeLgLabel: "Large (lg) and rounded",
    validLabel: "Confirmed date",
    validHint: "Slot available on the selected day.",
    invalidLabel: "Return date",
    invalidError: "Select a valid date.",
    disabledLabel: "Disabled",
    readOnlyLabel: "Read-only",
  },
} as const;

export function datePickerUsageCode(locale: Locales) {
  const text = datePickerCopy[locale];
  return `import { DatePicker, Field, parseDate } from "@egcs/newui/forms";

<Field.Root>
  <Field.Label>${text.departureLabel}</Field.Label>
  <DatePicker.Root
    name="departure"
    locale="${text.intlLocale}"
    defaultValue={[parseDate("2028-02-29")]}
  >
    <DatePicker.Control>
      <DatePicker.Input />
      <DatePicker.Trigger />
      <DatePicker.ClearTrigger />
    </DatePicker.Control>
    <DatePicker.Content />
  </DatePicker.Root>
  <Field.Description>${text.departureDesc}</Field.Description>
</Field.Root>`;
}

export function datePickerConstraintsCode(locale: Locales) {
  const text = datePickerCopy[locale];
  return `import { type CalendarDate, DatePicker, Field, parseDate } from "@egcs/newui/forms";

const isWeekend = (date: CalendarDate) => {
  const day = date.toDate("UTC").getUTCDay();
  return day === 0 || day === 6;
};

<Field.Root>
  <Field.Label>${text.deliveryLabel}</Field.Label>
  <DatePicker.Root
    locale="${text.intlLocale}"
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
  <Field.Description>${text.deliveryDesc}</Field.Description>
</Field.Root>`;
}

export function datePickerControlledCode(locale: Locales) {
  const text = datePickerCopy[locale];
  return `import { DatePicker, type DateSelection, Field, parseDate } from "@egcs/newui/forms";
import { createSignal } from "solid-js";

const [selection, setSelection] = createSignal<DateSelection>([parseDate("2026-06-15")]);
const [iso, setIso] = createSignal("2026-06-15");

<Field.Root>
  <Field.Label>${text.controlledLabel}</Field.Label>
  <DatePicker.Root
    locale="${text.intlLocale}"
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
  <Field.Description>${text.controlledDesc}</Field.Description>
</Field.Root>`;
}

export function datePickerStatesCode(locale: Locales) {
  const text = datePickerCopy[locale];
  return `<Field.Root>
  <Field.Label>${text.sizeSmLabel}</Field.Label>
  <DatePicker.Root size="sm" locale="${text.intlLocale}" defaultValue={[parseDate("2026-06-15")]}>
    <DatePicker.Control>
      <DatePicker.Input />
      <DatePicker.Trigger />
    </DatePicker.Control>
    <DatePicker.Content />
  </DatePicker.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.sizeLgLabel}</Field.Label>
  <DatePicker.Root size="lg" rounded locale="${text.intlLocale}" defaultValue={[parseDate("2026-06-15")]}>
    <DatePicker.Control>
      <DatePicker.Input />
      <DatePicker.Trigger />
    </DatePicker.Control>
    <DatePicker.Content />
  </DatePicker.Root>
</Field.Root>

<Field.Root valid>
  <Field.Label>${text.validLabel}</Field.Label>
  <DatePicker.Root locale="${text.intlLocale}" defaultValue={[parseDate("2026-06-15")]}>
    <DatePicker.Control>
      <DatePicker.Input />
      <DatePicker.Trigger />
    </DatePicker.Control>
    <DatePicker.Content />
  </DatePicker.Root>
  <Field.SuccessText>${text.validHint}</Field.SuccessText>
</Field.Root>

<Field.Root invalid>
  <Field.Label>${text.invalidLabel}</Field.Label>
  <DatePicker.Root locale="${text.intlLocale}" placeholderValue={parseDate("2026-06-15")}>
    <DatePicker.Control>
      <DatePicker.Input />
      <DatePicker.Trigger />
    </DatePicker.Control>
    <DatePicker.Content />
  </DatePicker.Root>
  <Field.ErrorText>${text.invalidError}</Field.ErrorText>
</Field.Root>

<Field.Root disabled>
  <Field.Label>${text.disabledLabel}</Field.Label>
  <DatePicker.Root locale="${text.intlLocale}" defaultValue={[parseDate("2026-06-15")]}>
    <DatePicker.Control>
      <DatePicker.Input />
      <DatePicker.Trigger />
    </DatePicker.Control>
    <DatePicker.Content />
  </DatePicker.Root>
</Field.Root>

<Field.Root readOnly>
  <Field.Label>${text.readOnlyLabel}</Field.Label>
  <DatePicker.Root locale="${text.intlLocale}" defaultValue={[parseDate("2026-06-15")]}>
    <DatePicker.Control>
      <DatePicker.Input />
      <DatePicker.Trigger />
    </DatePicker.Control>
    <DatePicker.Content />
  </DatePicker.Root>
</Field.Root>`;
}
