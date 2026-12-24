import type { Locales } from "../../../../i18n/i18n-types";

export const dateRangePickerCopy = {
  "pt-BR": {
    intlLocale: "pt-BR",
    tripLabel: "Período da viagem",
    tripDesc: "Digite o início e o fim nos segmentos ou selecione o intervalo no calendário.",
    controlledLabel: "Período do relatório (2 meses · closeOnSelect={false})",
    controlledDesc:
      'Usa names={{ start: "from", end: "to" }} e mantém o calendário aberto ao selecionar.',
    presetWeek: "01/06 a 07/06/2026",
    presetFortnight: "15/06 a 30/06/2026",
    presetClear: "Limpar",
    startPrefix: "Início",
    endPrefix: "Fim",
    emptyValue: "—",
    sprintLabel: "Janela de atendimento (dias úteis de jun/2026)",
    sprintDesc: "Fins de semana bloqueados via isDateUnavailable e semana iniciando na segunda.",
    sizeSmLabel: "Pequeno (sm)",
    sizeLgLabel: "Grande (lg) e rounded",
    validLabel: "Período confirmado",
    validHint: "Reserva disponível para todas as diárias.",
    invalidLabel: "Período do contrato",
    invalidError: "Informe as datas de início e fim válidas.",
    disabledLabel: "Desabilitado",
    readOnlyLabel: "Somente leitura",
  },
  en: {
    intlLocale: "en-US",
    tripLabel: "Travel period",
    tripDesc: "Type start and end dates into the segments or pick a range from the calendar.",
    controlledLabel: "Report window (2 months · closeOnSelect={false})",
    controlledDesc:
      'Uses names={{ start: "from", end: "to" }} and keeps the popup open on selection.',
    presetWeek: "Jun 1–7, 2026",
    presetFortnight: "Jun 15–30, 2026",
    presetClear: "Clear",
    startPrefix: "Start",
    endPrefix: "End",
    emptyValue: "—",
    sprintLabel: "Service window (June 2026 weekdays)",
    sprintDesc: "Weekends are blocked via isDateUnavailable with Monday as the first weekday.",
    sizeSmLabel: "Small (sm)",
    sizeLgLabel: "Large (lg) and rounded",
    validLabel: "Confirmed period",
    validHint: "Booking available for all selected nights.",
    invalidLabel: "Contract period",
    invalidError: "Enter valid start and end dates.",
    disabledLabel: "Disabled",
    readOnlyLabel: "Read-only",
  },
} as const;

export function dateRangePickerUsageCode(locale: Locales) {
  const text = dateRangePickerCopy[locale];
  return `import { DateRangePicker, Field, parseDate } from "@egcs/newui/forms";

<Field.Root>
  <Field.Label>${text.tripLabel}</Field.Label>
  <DateRangePicker.Root
    name="trip"
    locale="${text.intlLocale}"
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
  <Field.Description>${text.tripDesc}</Field.Description>
</Field.Root>`;
}

export function dateRangePickerControlledCode(locale: Locales) {
  const text = dateRangePickerCopy[locale];
  return `import { DateRangePicker, type DateSelection, Field, parseDate } from "@egcs/newui/forms";
import { createSignal } from "solid-js";

const [selection, setSelection] = createSignal<DateSelection>([
  parseDate("2026-06-01"),
  parseDate("2026-06-07"),
]);
const [isoRange, setIsoRange] = createSignal<string[]>(["2026-06-01", "2026-06-07"]);

<Field.Root>
  <Field.Label>${text.controlledLabel}</Field.Label>
  <DateRangePicker.Root
    locale="${text.intlLocale}"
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
  <Field.Description>${text.controlledDesc}</Field.Description>
</Field.Root>`;
}

export function dateRangePickerConstraintsCode(locale: Locales) {
  const text = dateRangePickerCopy[locale];
  return `import { type CalendarDate, DateRangePicker, Field, parseDate } from "@egcs/newui/forms";

const isWeekend = (date: CalendarDate) => {
  const day = date.toDate("UTC").getUTCDay();
  return day === 0 || day === 6;
};

<Field.Root>
  <Field.Label>${text.sprintLabel}</Field.Label>
  <DateRangePicker.Root
    locale="${text.intlLocale}"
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
  <Field.Description>${text.sprintDesc}</Field.Description>
</Field.Root>`;
}

export function dateRangePickerStatesCode(locale: Locales) {
  const text = dateRangePickerCopy[locale];
  return `<Field.Root>
  <Field.Label>${text.sizeSmLabel}</Field.Label>
  <DateRangePicker.Root
    size="sm"
    locale="${text.intlLocale}"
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
  <Field.Label>${text.sizeLgLabel}</Field.Label>
  <DateRangePicker.Root
    size="lg"
    rounded
    locale="${text.intlLocale}"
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
  <Field.Label>${text.validLabel}</Field.Label>
  <DateRangePicker.Root
    locale="${text.intlLocale}"
    defaultValue={[parseDate("2026-06-08"), parseDate("2026-06-12")]}
  >
    <DateRangePicker.Control>
      <DateRangePicker.Input index={0} />
      <DateRangePicker.Input index={1} />
      <DateRangePicker.Trigger />
    </DateRangePicker.Control>
    <DateRangePicker.Content />
  </DateRangePicker.Root>
  <Field.SuccessText>${text.validHint}</Field.SuccessText>
</Field.Root>

<Field.Root invalid>
  <Field.Label>${text.invalidLabel}</Field.Label>
  <DateRangePicker.Root locale="${text.intlLocale}" placeholderValue={parseDate("2026-06-15")}>
    <DateRangePicker.Control>
      <DateRangePicker.Input index={0} />
      <DateRangePicker.Input index={1} />
      <DateRangePicker.Trigger />
    </DateRangePicker.Control>
    <DateRangePicker.Content />
  </DateRangePicker.Root>
  <Field.ErrorText>${text.invalidError}</Field.ErrorText>
</Field.Root>

<Field.Root disabled>
  <Field.Label>${text.disabledLabel}</Field.Label>
  <DateRangePicker.Root
    locale="${text.intlLocale}"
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
  <Field.Label>${text.readOnlyLabel}</Field.Label>
  <DateRangePicker.Root
    locale="${text.intlLocale}"
    defaultValue={[parseDate("2026-06-08"), parseDate("2026-06-12")]}
  >
    <DateRangePicker.Control>
      <DateRangePicker.Input index={0} />
      <DateRangePicker.Input index={1} />
      <DateRangePicker.Trigger />
    </DateRangePicker.Control>
    <DateRangePicker.Content />
  </DateRangePicker.Root>
</Field.Root>`;
}
