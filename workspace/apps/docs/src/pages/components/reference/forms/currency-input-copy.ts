import type { Locales } from "../../../../i18n/i18n-types";

export const currencyInputCopy = {
  "pt-BR": {
    currency: "BRL",
    intlLocale: "pt-BR",
    budgetLabel: "Orçamento do projeto",
    budgetDesc: "Informe um valor maior ou igual a zero.",
    decimalLabel: "Entrada decimal (padrão)",
    decimalDesc: "Digite 1234 para obter 1.234,00.",
    minorUnitLabel: "Centavos automáticos (minor-unit)",
    minorUnitDesc: "Digite 1234 para obter 12,34 (estilo app bancário).",
    brlLabel: "Real (BRL · pt-BR · symbol)",
    eurLabel: "Euro (EUR · de-DE · sufixo)",
    usdCodeLabel: "Dólar (USD · en-US · code)",
    jpyLabel: "Iene (JPY · ja-JP · 0 casas)",
    controlledLabel: "Valor do pedido (10 a 5.000)",
    controlledError: "O valor deve ficar entre 10 e 5.000.",
    presetClear: "Limpar",
    presetValid: "Aplicar 250",
    presetOutOfRange: "Testar 6.000",
    monthlyLabel: "Assinatura mensal (em InputGroup)",
    monthlySuffix: "/mês",
    monthlyDesc: "Sem bordas duplicadas ao compor com InputGroup.",
    sizeSmLabel: "Pequeno (sm)",
    disabledLabel: "Desabilitado",
    readOnlyLabel: "Somente leitura",
  },
  en: {
    currency: "USD",
    intlLocale: "en-US",
    budgetLabel: "Project budget",
    budgetDesc: "Enter an amount greater than or equal to zero.",
    decimalLabel: "Decimal entry (default)",
    decimalDesc: "Type 1234 to enter 1,234.00.",
    minorUnitLabel: "Minor-unit entry (minor-unit)",
    minorUnitDesc: "Type 1234 to enter 12.34 (banking/POS style).",
    brlLabel: "Brazilian Real (BRL · pt-BR · symbol)",
    eurLabel: "Euro (EUR · de-DE · suffix)",
    usdCodeLabel: "US Dollar (USD · en-US · code)",
    jpyLabel: "Japanese Yen (JPY · ja-JP · 0 decimals)",
    controlledLabel: "Order amount (10 to 5,000)",
    controlledError: "Amount must be between 10 and 5,000.",
    presetClear: "Clear",
    presetValid: "Set 250",
    presetOutOfRange: "Try 6,000",
    monthlyLabel: "Monthly subscription (in InputGroup)",
    monthlySuffix: "/mo",
    monthlyDesc: "Joins the existing InputGroup without nested borders.",
    sizeSmLabel: "Small (sm)",
    disabledLabel: "Disabled",
    readOnlyLabel: "Read-only",
  },
} as const;

export function currencyInputUsageCode(locale: Locales) {
  const text = currencyInputCopy[locale];
  return `import { CurrencyInput, Field } from "@egcs/newui/forms";

<Field.Root>
  <Field.Label>${text.budgetLabel}</Field.Label>
  <CurrencyInput
    currency="${text.currency}"
    locale="${text.intlLocale}"
    defaultValue="1250.50"
    min="0"
    name="budget"
    submitValue="raw"
  />
  <Field.Description>${text.budgetDesc}</Field.Description>
</Field.Root>`;
}

export function currencyInputEntryModeCode(locale: Locales) {
  const text = currencyInputCopy[locale];
  return `<Field.Root>
  <Field.Label>${text.decimalLabel}</Field.Label>
  <CurrencyInput
    currency="${text.currency}"
    locale="${text.intlLocale}"
    entryMode="decimal"
    defaultValue="1234.00"
  />
  <Field.Description>${text.decimalDesc}</Field.Description>
</Field.Root>

<Field.Root>
  <Field.Label>${text.minorUnitLabel}</Field.Label>
  <CurrencyInput
    currency="${text.currency}"
    locale="${text.intlLocale}"
    entryMode="minor-unit"
    defaultValue="12.34"
  />
  <Field.Description>${text.minorUnitDesc}</Field.Description>
</Field.Root>`;
}

export function currencyInputLocalesCode(locale: Locales) {
  const text = currencyInputCopy[locale];
  return `<Field.Root>
  <Field.Label>${text.brlLabel}</Field.Label>
  <CurrencyInput currency="BRL" locale="pt-BR" defaultValue="1499.90" />
</Field.Root>

<Field.Root>
  <Field.Label>${text.eurLabel}</Field.Label>
  <CurrencyInput currency="EUR" locale="de-DE" defaultValue="1499.90" />
</Field.Root>

<Field.Root>
  <Field.Label>${text.usdCodeLabel}</Field.Label>
  <CurrencyInput
    currency="USD"
    locale="en-US"
    currencyDisplay="code"
    defaultValue="1499.90"
  />
</Field.Root>

<Field.Root>
  <Field.Label>${text.jpyLabel}</Field.Label>
  <CurrencyInput currency="JPY" locale="ja-JP" defaultValue="15000" />
</Field.Root>`;
}

export function currencyInputControlledCode(locale: Locales) {
  const text = currencyInputCopy[locale];
  return `import { Button, Text } from "@egcs/newui";
import { CurrencyInput, type CurrencyValueDetails, Field } from "@egcs/newui/forms";
import { createSignal } from "solid-js";

const [value, setValue] = createSignal("250.00");
const [details, setDetails] = createSignal<CurrencyValueDetails>({
  rawValue: "250.00",
  formattedValue: "",
  status: "valid",
});

<Field.Root invalid={details().status === "invalid"}>
  <Field.Label>${text.controlledLabel}</Field.Label>
  <CurrencyInput
    currency="${text.currency}"
    locale="${text.intlLocale}"
    value={value()}
    min="10"
    max="5000"
    allowNegative={false}
    onValueChange={(next) => {
      setDetails(next);
      setValue(next.rawValue);
    }}
  />
  <Field.ErrorText>${text.controlledError}</Field.ErrorText>
</Field.Root>`;
}

export function currencyInputCompositionCode(locale: Locales) {
  const text = currencyInputCopy[locale];
  return `import { CurrencyInput, Field, InputGroup } from "@egcs/newui/forms";

<Field.Root>
  <Field.Label>${text.monthlyLabel}</Field.Label>
  <InputGroup.Root>
    <CurrencyInput
      currency="${text.currency}"
      locale="${text.intlLocale}"
      defaultValue="79.90"
    />
    <InputGroup.Addon placement="end">${text.monthlySuffix}</InputGroup.Addon>
  </InputGroup.Root>
  <Field.Description>${text.monthlyDesc}</Field.Description>
</Field.Root>

<CurrencyInput currency="${text.currency}" locale="${text.intlLocale}" size="sm" defaultValue="49.90" />
<CurrencyInput currency="${text.currency}" locale="${text.intlLocale}" disabled defaultValue="120.00" />
<CurrencyInput currency="${text.currency}" locale="${text.intlLocale}" readOnly defaultValue="350.00" />`;
}
