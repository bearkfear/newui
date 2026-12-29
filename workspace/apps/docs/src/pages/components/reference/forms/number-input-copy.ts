import type { Locales } from "../../../../i18n/i18n-types";

export const numberInputCopy = {
  "pt-BR": {
    stockLabel: "Quantidade em estoque",
    stockDesc: "Informe um número inteiro maior ou igual a zero.",
    ptDecimalLabel: "Duas casas decimais (pt-BR)",
    enDecimalLabel: "Mesmo valor em en-US",
    noGroupingLabel: "Sem agrupamento (useGrouping={false})",
    highPrecisionLabel: "Alta precisão (até 6 casas)",
    controlledLabel: "Temperatura alvo (-50 a 100)",
    controlledDesc:
      "Valores fora do intervalo continuam editáveis e reportam status invalid com reason range.",
    presetNegative: "-12.50",
    presetValid: "42.75",
    presetOutOfRange: "150.00 (fora do limite)",
    clear: "Limpar",
    detailsStatus: (raw: string, formatted: string, status: string, reason?: string) =>
      `raw: "${raw}" · formatted: "${formatted}" · status: ${status}${reason ? ` (${reason})` : ""}`,
    nonNegativeLabel: "Somente positivos (allowNegative={false})",
    composedLabel: "Variação com botão ± e unidade",
    toggleSignAria: "Alternar sinal",
    alignLeftLabel: 'textAlign="left"',
    alignCenterLabel: 'textAlign="center"',
    alignRightLabel: 'textAlign="right" (padrão)',
    formFormattedLabel: 'Valor (submitValue="formatted")',
    formRawLabel: 'Valor (submitValue="raw")',
    submitButton: "Enviar formulário",
    resetButton: "Redefinir",
    formOutput: (formatted: string, raw: string) =>
      `FormData → amountFormatted="${formatted}" · amountRaw="${raw}"`,
    sizeSmLabel: "Pequeno (sm)",
    sizeLgRoundedLabel: "Grande (lg) e rounded",
    validLabel: "Válido (valid)",
    validHint: "Valor dentro da meta.",
    invalidLabel: "Inválido (invalid)",
    invalidError: "Informe um valor dentro da faixa permitida.",
    disabledLabel: "Desabilitado (disabled)",
    readOnlyLabel: "Somente leitura (readOnly)",
  },
  en: {
    stockLabel: "Stock quantity",
    stockDesc: "Enter a whole number greater than or equal to zero.",
    ptDecimalLabel: "Two fraction digits (pt-BR)",
    enDecimalLabel: "Same value in en-US",
    noGroupingLabel: "Without grouping (useGrouping={false})",
    highPrecisionLabel: "High precision (up to 6 digits)",
    controlledLabel: "Target temperature (-50 to 100)",
    controlledDesc:
      "Out-of-range values remain editable and report invalid status with reason range.",
    presetNegative: "-12.50",
    presetValid: "42.75",
    presetOutOfRange: "150.00 (out of range)",
    clear: "Clear",
    detailsStatus: (raw: string, formatted: string, status: string, reason?: string) =>
      `raw: "${raw}" · formatted: "${formatted}" · status: ${status}${reason ? ` (${reason})` : ""}`,
    nonNegativeLabel: "Non-negative only (allowNegative={false})",
    composedLabel: "Delta with ± action and unit",
    toggleSignAria: "Toggle sign",
    alignLeftLabel: 'textAlign="left"',
    alignCenterLabel: 'textAlign="center"',
    alignRightLabel: 'textAlign="right" (default)',
    formFormattedLabel: 'Amount (submitValue="formatted")',
    formRawLabel: 'Amount (submitValue="raw")',
    submitButton: "Submit form",
    resetButton: "Reset",
    formOutput: (formatted: string, raw: string) =>
      `FormData → amountFormatted="${formatted}" · amountRaw="${raw}"`,
    sizeSmLabel: "Small (sm)",
    sizeLgRoundedLabel: "Large (lg) and rounded",
    validLabel: "Valid (valid)",
    validHint: "Value within target.",
    invalidLabel: "Invalid (invalid)",
    invalidError: "Enter a value within the allowed range.",
    disabledLabel: "Disabled (disabled)",
    readOnlyLabel: "Read-only (readOnly)",
  },
} as const;

export function numberInputUsageCode(locale: Locales) {
  const text = numberInputCopy[locale];
  const loc = locale === "pt-BR" ? "pt-BR" : "en-US";
  return `import { Field, NumberInput } from "@egcs/newui/forms";

<Field.Root>
  <Field.Label>${text.stockLabel}</Field.Label>
  <NumberInput
    defaultValue="1250"
    locale="${loc}"
    name="quantity"
    min="0"
    maximumFractionDigits={0}
    submitValue="raw"
  />
  <Field.Description>${text.stockDesc}</Field.Description>
</Field.Root>`;
}

export function numberInputPrecisionCode(locale: Locales) {
  const text = numberInputCopy[locale];
  return `<Field.Root>
  <Field.Label>${text.ptDecimalLabel}</Field.Label>
  <NumberInput
    locale="pt-BR"
    defaultValue="1234.5"
    minimumFractionDigits={2}
    maximumFractionDigits={2}
  />
</Field.Root>

<Field.Root>
  <Field.Label>${text.enDecimalLabel}</Field.Label>
  <NumberInput
    locale="en-US"
    defaultValue="1234.5"
    minimumFractionDigits={2}
    maximumFractionDigits={2}
  />
</Field.Root>

<Field.Root>
  <Field.Label>${text.noGroupingLabel}</Field.Label>
  <NumberInput defaultValue="2026" useGrouping={false} maximumFractionDigits={0} />
</Field.Root>

<Field.Root>
  <Field.Label>${text.highPrecisionLabel}</Field.Label>
  <NumberInput defaultValue="0.000125" maximumFractionDigits={6} />
</Field.Root>`;
}

export function numberInputBoundsCode(locale: Locales) {
  const text = numberInputCopy[locale];
  const loc = locale === "pt-BR" ? "pt-BR" : "en-US";
  return `const [temp, setTemp] = createSignal("22.50");

<Field.Root>
  <Field.Label>${text.controlledLabel}</Field.Label>
  <NumberInput
    locale="${loc}"
    min="-50"
    max="100"
    minimumFractionDigits={2}
    maximumFractionDigits={2}
    value={temp()}
    onValueChange={(details) => setTemp(details.rawValue)}
  />
  <Field.Description>${text.controlledDesc}</Field.Description>
</Field.Root>

<Field.Root>
  <Field.Label>${text.nonNegativeLabel}</Field.Label>
  <NumberInput locale="${loc}" allowNegative={false} min="0" defaultValue="15" />
</Field.Root>`;
}

export function numberInputCompositionCode(locale: Locales) {
  const text = numberInputCopy[locale];
  const loc = locale === "pt-BR" ? "pt-BR" : "en-US";
  return `<Field.Root>
  <Field.Label>${text.composedLabel}</Field.Label>
  <InputGroup.Root>
    <InputGroup.Action placement="start">
      <Button
        variant="ghost"
        tone="neutral"
        aria-label="${text.toggleSignAria}"
        onClick={() => setDelta((prev) => (prev.startsWith("-") ? prev.slice(1) : \`-\${prev}\`))}
      >
        ±
      </Button>
    </InputGroup.Action>
    <NumberInput
      locale="${loc}"
      value={delta()}
      onValueChange={(details) => setDelta(details.rawValue)}
      minimumFractionDigits={1}
      maximumFractionDigits={2}
    />
    <InputGroup.Addon placement="end">%</InputGroup.Addon>
  </InputGroup.Root>
</Field.Root>

<NumberInput locale="${loc}" textAlign="left" defaultValue="42" />
<NumberInput locale="${loc}" textAlign="center" defaultValue="42" />
<NumberInput locale="${loc}" textAlign="right" defaultValue="42" />`;
}

export function numberInputStatesCode(locale: Locales) {
  const text = numberInputCopy[locale];
  const loc = locale === "pt-BR" ? "pt-BR" : "en-US";
  return `<NumberInput size="sm" locale="${loc}" defaultValue="10.5" />
<NumberInput size="lg" rounded locale="${loc}" defaultValue="2500" />

<Field.Root valid>
  <Field.Label>${text.validLabel}</Field.Label>
  <NumberInput locale="${loc}" defaultValue="98.5" minimumFractionDigits={1} />
  <Field.SuccessText>${text.validHint}</Field.SuccessText>
</Field.Root>

<Field.Root invalid>
  <Field.Label>${text.invalidLabel}</Field.Label>
  <NumberInput locale="${loc}" defaultValue="150" max="100" />
  <Field.ErrorText>${text.invalidError}</Field.ErrorText>
</Field.Root>

<Field.Root disabled>
  <Field.Label>${text.disabledLabel}</Field.Label>
  <NumberInput locale="${loc}" defaultValue="500" />
</Field.Root>

<Field.Root readOnly>
  <Field.Label>${text.readOnlyLabel}</Field.Label>
  <NumberInput locale="${loc}" defaultValue="1200.50" minimumFractionDigits={2} />
</Field.Root>`;
}
