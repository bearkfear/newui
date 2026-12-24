import type { Locales } from "../../../../i18n/i18n-types";

export const localeProviderCopy = {
  "pt-BR": {
    eventDateLabel: "Data do evento (herda do provedor)",
    frenchDateLabel: "Mesma data com sobrescrita local (fr-FR)",
    activeLocaleLabel: "Locale ativo",
    dynamicDateInputLabel: "DateInput",
    dynamicDatePickerLabel: "DatePicker",
    dynamicDateRangeLabel: "DateRangePicker",
    isoValue: (iso: string) => `Valor ISO preservado: ${iso || "—"}`,
    outerRegionTitle: "Provedor externo (pt-BR)",
    outerFieldLabel: "Data de referência (herda pt-BR)",
    nestedRegionTitle: "Provedor aninhado (en-US)",
    nestedFieldLabel: "Prazo regional (herda en-US)",
    overrideFieldLabel: 'Sobrescrita local (locale="fr-FR")',
  },
  en: {
    eventDateLabel: "Event date (inherits provider)",
    frenchDateLabel: "Same date with local override (fr-FR)",
    activeLocaleLabel: "Active locale",
    dynamicDateInputLabel: "DateInput",
    dynamicDatePickerLabel: "DatePicker",
    dynamicDateRangeLabel: "DateRangePicker",
    isoValue: (iso: string) => `Preserved ISO value: ${iso || "—"}`,
    outerRegionTitle: "Outer provider (pt-BR)",
    outerFieldLabel: "Reference date (inherits pt-BR)",
    nestedRegionTitle: "Nested provider (en-US)",
    nestedFieldLabel: "Regional deadline (inherits en-US)",
    overrideFieldLabel: 'Local override (locale="fr-FR")',
  },
} as const;

export function localeProviderUsageCode(locale: Locales) {
  const text = localeProviderCopy[locale];
  const providerLocale = locale === "pt-BR" ? "pt-BR" : "en-US";
  return `import { DateInput, Field, LocaleProvider, parseDate } from "@egcs/newui/forms";

<LocaleProvider locale="${providerLocale}">
  <Field.Root>
    <Field.Label>${text.eventDateLabel}</Field.Label>
    <DateInput.Root defaultValue={[parseDate("2028-02-29")]}>
      <DateInput.Control />
    </DateInput.Root>
  </Field.Root>

  <Field.Root>
    <Field.Label>${text.frenchDateLabel}</Field.Label>
    <DateInput.Root locale="fr-FR" defaultValue={[parseDate("2028-02-29")]}>
      <DateInput.Control />
    </DateInput.Root>
  </Field.Root>
</LocaleProvider>`;
}

export function localeProviderDynamicCode(locale: Locales) {
  const text = localeProviderCopy[locale];
  const initialLocale = locale === "pt-BR" ? "pt-BR" : "en-US";
  return `import { Button } from "@egcs/newui/actions";
import { DateInput, DatePicker, Field, LocaleProvider, parseDate } from "@egcs/newui/forms";
import { createSignal } from "solid-js";

const [activeLocale, setActiveLocale] = createSignal("${initialLocale}");
const [value, setValue] = createSignal([parseDate("2028-02-29")]);

<div class="flex flex-wrap gap-2">
  <Button size="sm" variant="outline" onClick={() => setActiveLocale("pt-BR")}>pt-BR</Button>
  <Button size="sm" variant="outline" onClick={() => setActiveLocale("en-US")}>en-US</Button>
  <Button size="sm" variant="outline" onClick={() => setActiveLocale("de-DE")}>de-DE</Button>
  <Button size="sm" variant="outline" onClick={() => setActiveLocale("ja-JP")}>ja-JP</Button>
</div>

<LocaleProvider locale={activeLocale()}>
  <Field.Root>
    <Field.Label>${text.dynamicDateInputLabel}</Field.Label>
    <DateInput.Root value={value()} onValueChange={(details) => setValue(details.value)}>
      <DateInput.Control />
    </DateInput.Root>
  </Field.Root>

  <Field.Root>
    <Field.Label>${text.dynamicDatePickerLabel}</Field.Label>
    <DatePicker.Root value={value()} onValueChange={(details) => setValue(details.value)}>
      <DatePicker.Control>
        <DatePicker.Input />
        <DatePicker.Trigger />
      </DatePicker.Control>
      <DatePicker.Content />
    </DatePicker.Root>
  </Field.Root>
</LocaleProvider>`;
}

export function localeProviderNestedCode(locale: Locales) {
  const text = localeProviderCopy[locale];
  return `<LocaleProvider locale="pt-BR">
  <Field.Root>
    <Field.Label>${text.outerFieldLabel}</Field.Label>
    <DateInput.Root defaultValue={[parseDate("2028-02-29")]}>
      <DateInput.Control />
    </DateInput.Root>
  </Field.Root>

  <LocaleProvider locale="en-US">
    <Field.Root>
      <Field.Label>${text.nestedFieldLabel}</Field.Label>
      <DateInput.Root defaultValue={[parseDate("2028-02-29")]}>
        <DateInput.Control />
      </DateInput.Root>
    </Field.Root>

    <Field.Root>
      <Field.Label>${text.overrideFieldLabel}</Field.Label>
      <DateInput.Root locale="fr-FR" defaultValue={[parseDate("2028-02-29")]}>
        <DateInput.Control />
      </DateInput.Root>
    </Field.Root>
  </LocaleProvider>
</LocaleProvider>`;
}
