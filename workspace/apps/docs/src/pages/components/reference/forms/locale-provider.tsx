import { Text } from "@egcs/newui";
import { Button } from "@egcs/newui/actions";
import {
  DateInput,
  DatePicker,
  DateRangePicker,
  type DateSelection,
  Field,
  LocaleProvider,
  parseDate,
} from "@egcs/newui/forms";
import { createSignal, For } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  localeProviderCopy,
  localeProviderDynamicCode,
  localeProviderNestedCode,
} from "./locale-provider-copy";

export { localeProviderUsageCode } from "./locale-provider-copy";

const sampleLocales = ["pt-BR", "en-US", "de-DE", "ja-JP"] as const;

export function Example(props: { locale: Locales }) {
  const text = () => localeProviderCopy[props.locale];

  return (
    <LocaleProvider locale={props.locale === "pt-BR" ? "pt-BR" : "en-US"}>
      <div class="grid gap-4" style={{ width: "min(100%, 24rem)" }}>
        <Field.Root>
          <Field.Label>{text().eventDateLabel}</Field.Label>
          <DateInput.Root defaultValue={[parseDate("2028-02-29")]}>
            <DateInput.Control />
          </DateInput.Root>
        </Field.Root>
        <Field.Root>
          <Field.Label>{text().frenchDateLabel}</Field.Label>
          <DateInput.Root locale="fr-FR" defaultValue={[parseDate("2028-02-29")]}>
            <DateInput.Control />
          </DateInput.Root>
        </Field.Root>
      </div>
    </LocaleProvider>
  );
}

function LocaleProviderDynamicExample(props: { locale: Locales }) {
  const text = () => localeProviderCopy[props.locale];
  const [activeLocale, setActiveLocale] = createSignal<string>(
    props.locale === "pt-BR" ? "pt-BR" : "en-US",
  );
  const [singleDate, setSingleDate] = createSignal<DateSelection>([parseDate("2028-02-29")]);

  const isoText = () => singleDate()[0]?.toString() ?? "";

  return (
    <div class="grid gap-5" style={{ width: "min(100%, 34rem)" }}>
      <div class="flex flex-wrap items-center gap-2">
        <Text size="7" tone="muted" class="m-0 font-medium">
          {text().activeLocaleLabel}:
        </Text>
        <For each={sampleLocales}>
          {(code) => (
            <Button
              size="sm"
              variant={activeLocale() === code ? "solid" : "outline"}
              tone={activeLocale() === code ? "primary" : "neutral"}
              aria-pressed={activeLocale() === code}
              onClick={() => setActiveLocale(code)}
            >
              {code}
            </Button>
          )}
        </For>
      </div>
      <LocaleProvider locale={activeLocale()}>
        <div class="grid gap-4 sm:grid-cols-2">
          <Field.Root>
            <Field.Label>{text().dynamicDateInputLabel}</Field.Label>
            <DateInput.Root
              value={singleDate()}
              onValueChange={(details) => setSingleDate(details.value)}
            >
              <DateInput.Control />
            </DateInput.Root>
          </Field.Root>
          <Field.Root>
            <Field.Label>{text().dynamicDatePickerLabel}</Field.Label>
            <DatePicker.Root
              value={singleDate()}
              onValueChange={(details) => setSingleDate(details.value)}
            >
              <DatePicker.Control>
                <DatePicker.Input />
                <DatePicker.Trigger />
              </DatePicker.Control>
              <DatePicker.Content />
            </DatePicker.Root>
          </Field.Root>
          <Field.Root class="sm:col-span-2">
            <Field.Label>{text().dynamicDateRangeLabel}</Field.Label>
            <DateRangePicker.Root defaultValue={[parseDate("2028-02-24"), parseDate("2028-02-29")]}>
              <DateRangePicker.Control>
                <DateRangePicker.Input index={0} />
                <DateRangePicker.Input index={1} />
                <DateRangePicker.Trigger />
              </DateRangePicker.Control>
              <DateRangePicker.Content />
            </DateRangePicker.Root>
          </Field.Root>
        </div>
      </LocaleProvider>
      <Text role="status" size="7" tone="muted" class="m-0 font-mono">
        {text().isoValue(isoText())}
      </Text>
    </div>
  );
}

function LocaleProviderNestedExample(props: { locale: Locales }) {
  const text = () => localeProviderCopy[props.locale];

  return (
    <LocaleProvider locale="pt-BR">
      <div class="grid gap-4" style={{ width: "min(100%, 34rem)" }}>
        <div class="grid gap-3 rounded-lg border border-border p-4">
          <Text size="7" tone="muted" class="m-0 font-medium">
            {text().outerRegionTitle}
          </Text>
          <Field.Root>
            <Field.Label>{text().outerFieldLabel}</Field.Label>
            <DateInput.Root defaultValue={[parseDate("2028-02-29")]}>
              <DateInput.Control />
            </DateInput.Root>
          </Field.Root>
          <LocaleProvider locale="en-US">
            <div class="grid gap-3 rounded-md border border-border bg-surface p-4 sm:grid-cols-2">
              <Text size="7" tone="muted" class="m-0 font-medium sm:col-span-2">
                {text().nestedRegionTitle}
              </Text>
              <Field.Root>
                <Field.Label>{text().nestedFieldLabel}</Field.Label>
                <DateInput.Root defaultValue={[parseDate("2028-02-29")]}>
                  <DateInput.Control />
                </DateInput.Root>
              </Field.Root>
              <Field.Root>
                <Field.Label>{text().overrideFieldLabel}</Field.Label>
                <DateInput.Root locale="fr-FR" defaultValue={[parseDate("2028-02-29")]}>
                  <DateInput.Control />
                </DateInput.Root>
              </Field.Root>
            </div>
          </LocaleProvider>
        </div>
      </div>
    </LocaleProvider>
  );
}

export const localeProviderExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "dynamic-locale",
    title: { "pt-BR": "Troca dinâmica de locale", en: "Dynamic locale switching" },
    description: {
      "pt-BR":
        "`DateInput`, `DatePicker` e `DateRangePicker` reagem ao `locale` do provedor (ordem dos segmentos, nomes de meses e rótulos) preservando a mesma data ISO civil.",
      en: "`DateInput`, `DatePicker`, and `DateRangePicker` react to the provider's `locale` (segment order, month names, and labels) while preserving the same civil ISO date.",
    },
    code: localeProviderDynamicCode,
    preview: LocaleProviderDynamicExample,
  },
  {
    id: "nested-and-override",
    title: {
      "pt-BR": "Provedores aninhados e sobrescrita local",
      en: "Nested providers and local override",
    },
    description: {
      "pt-BR":
        "Um `LocaleProvider` interno sobrescreve o externo para toda a subárvore, e a prop `locale` no componente tem precedência sobre qualquer provedor.",
      en: "An inner `LocaleProvider` overrides the outer one for its subtree, and a component's own `locale` prop takes precedence over any provider.",
    },
    code: localeProviderNestedCode,
    preview: LocaleProviderNestedExample,
  },
];
