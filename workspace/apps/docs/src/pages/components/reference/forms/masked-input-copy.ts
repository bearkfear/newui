import type { Locales } from "../../../../i18n/i18n-types";

export const maskedInputCopy = {
  "pt-BR": {
    orderLabel: "Código do pedido",
    orderDesc: "Digite seis dígitos. O hífen é inserido automaticamente.",
    phoneLabel: "Telefone (fixo ou celular)",
    phoneDesc: "Alterna automaticamente entre 10 e 11 dígitos conforme o tamanho digitado.",
    fillLandline: "Fixo (10 dígitos)",
    fillMobile: "Celular (11 dígitos)",
    clear: "Limpar",
    detailsStatus: (raw: string, formatted: string, complete: boolean) =>
      `raw: "${raw}" · formatted: "${formatted}" · complete: ${complete ? "sim" : "não"}`,
    docLabel: "CPF ou CNPJ",
    docDesc: "Aceita 11 dígitos (CPF) ou 14 dígitos (CNPJ).",
    customTokenLabel: "Etiqueta de lote (# LL-DDDD)",
    customTokenDesc:
      "Desabilita # como token (null) para usá-lo literalmente e converte L para maiúsculas.",
    escapeLabel: "Código com escape (!A-###)",
    escapeDesc: "O prefixo ! escapa o token A, mantendo a letra fixa antes dos dígitos.",
    formFormattedLabel: 'CEP (submitValue="formatted")',
    formRawLabel: 'CEP (submitValue="raw")',
    submitButton: "Enviar formulário",
    resetButton: "Redefinir",
    formOutput: (formatted: string, raw: string) =>
      `FormData → cepFormatted="${formatted}" · cepRaw="${raw}"`,
    sizeSmLabel: "Pequeno (sm)",
    sizeLgRoundedLabel: "Grande (lg) e rounded",
    groupLabel: "Com InputGroup",
    validLabel: "Válido (valid)",
    validHint: "Código conferido.",
    invalidLabel: "Inválido (invalid)",
    invalidError: "Informe todos os dígitos do CEP.",
    disabledLabel: "Desabilitado (disabled)",
    readOnlyLabel: "Somente leitura (readOnly)",
  },
  en: {
    orderLabel: "Order code",
    orderDesc: "Enter six digits. The hyphen is inserted automatically.",
    phoneLabel: "Phone (10 or 11 digits)",
    phoneDesc: "Automatically switches between 10- and 11-digit masks based on accepted input.",
    fillLandline: "10-digit",
    fillMobile: "11-digit",
    clear: "Clear",
    detailsStatus: (raw: string, formatted: string, complete: boolean) =>
      `raw: "${raw}" · formatted: "${formatted}" · complete: ${complete ? "yes" : "no"}`,
    docLabel: "Tax ID (11 or 14 digits)",
    docDesc: "Switches between 11-digit and 14-digit patterns.",
    customTokenLabel: "Batch tag (# LL-DDDD)",
    customTokenDesc: "Disables # (null) so it stays literal and transforms L letters to uppercase.",
    escapeLabel: "Escaped literal (!A-###)",
    escapeDesc: "Prefixing with ! escapes token A, keeping it as a fixed literal.",
    formFormattedLabel: 'Postal code (submitValue="formatted")',
    formRawLabel: 'Postal code (submitValue="raw")',
    submitButton: "Submit form",
    resetButton: "Reset",
    formOutput: (formatted: string, raw: string) =>
      `FormData → cepFormatted="${formatted}" · cepRaw="${raw}"`,
    sizeSmLabel: "Small (sm)",
    sizeLgRoundedLabel: "Large (lg) and rounded",
    groupLabel: "With InputGroup",
    validLabel: "Valid (valid)",
    validHint: "Code verified.",
    invalidLabel: "Invalid (invalid)",
    invalidError: "Enter all postal code digits.",
    disabledLabel: "Disabled (disabled)",
    readOnlyLabel: "Read-only (readOnly)",
  },
} as const;

export function maskedInputUsageCode(locale: Locales) {
  const text = maskedInputCopy[locale];
  return `import { Field, MaskedInput } from "@egcs/newui/forms";

<Field.Root>
  <Field.Label>${text.orderLabel}</Field.Label>
  <MaskedInput
    name="orderCode"
    mask="###-###"
    inputmode="numeric"
    defaultValue="123456"
    submitValue="raw"
  />
  <Field.Description>${text.orderDesc}</Field.Description>
</Field.Root>`;
}

export function maskedInputAlternativesCode(locale: Locales) {
  const text = maskedInputCopy[locale];
  return `const [phone, setPhone] = createSignal("11987654321");

<Field.Root>
  <Field.Label>${text.phoneLabel}</Field.Label>
  <MaskedInput
    type="tel"
    inputmode="tel"
    mask={["(##) ####-####", "(##) #####-####"]}
    value={phone()}
    onValueChange={(details) => setPhone(details.rawValue)}
  />
  <Field.Description>${text.phoneDesc}</Field.Description>
</Field.Root>

<Field.Root>
  <Field.Label>${text.docLabel}</Field.Label>
  <MaskedInput
    inputmode="numeric"
    mask={["###.###.###-##", "##.###.###/####-##"]}
    defaultValue="12345678901"
  />
</Field.Root>`;
}

export function maskedInputTokensCode(locale: Locales) {
  const text = maskedInputCopy[locale];
  return `import type { InputMaskTokens } from "@egcs/newui/forms";

const batchTokens = {
  "#": null,
  D: { pattern: /[0-9]/ },
  L: { pattern: /[a-zA-Z]/, transform: (char) => char.toUpperCase() },
} satisfies InputMaskTokens;

<Field.Root>
  <Field.Label>${text.customTokenLabel}</Field.Label>
  <MaskedInput mask="# LL-DDDD" tokens={batchTokens} defaultValue="br2026" />
  <Field.Description>${text.customTokenDesc}</Field.Description>
</Field.Root>

<Field.Root>
  <Field.Label>${text.escapeLabel}</Field.Label>
  <MaskedInput mask="!A-###" inputmode="numeric" defaultValue="402" />
  <Field.Description>${text.escapeDesc}</Field.Description>
</Field.Root>`;
}

export function maskedInputFormCode(locale: Locales) {
  const text = maskedInputCopy[locale];
  return `<form
  onSubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    console.log(data.get("cepFormatted"), data.get("cepRaw"));
  }}
>
  <Field.Root>
    <Field.Label>${text.formFormattedLabel}</Field.Label>
    <MaskedInput
      name="cepFormatted"
      mask="#####-###"
      inputmode="numeric"
      defaultValue="01310100"
      submitValue="formatted"
    />
  </Field.Root>

  <Field.Root>
    <Field.Label>${text.formRawLabel}</Field.Label>
    <MaskedInput
      name="cepRaw"
      mask="#####-###"
      inputmode="numeric"
      defaultValue="01310100"
      submitValue="raw"
    />
  </Field.Root>

  <Button type="submit">${text.submitButton}</Button>
  <Button type="reset" variant="outline">${text.resetButton}</Button>
</form>`;
}

export function maskedInputStatesCode(locale: Locales) {
  const text = maskedInputCopy[locale];
  return `<MaskedInput size="sm" mask="###-###" defaultValue="102030" />
<MaskedInput size="lg" rounded mask="###-###" defaultValue="405060" />

<InputGroup.Root>
  <InputGroup.Icon><Phone size={16} /></InputGroup.Icon>
  <MaskedInput type="tel" mask="(##) #####-####" defaultValue="11999990000" />
</InputGroup.Root>

<Field.Root valid>
  <Field.Label>${text.validLabel}</Field.Label>
  <MaskedInput mask="#####-###" defaultValue="01310100" />
  <Field.SuccessText>${text.validHint}</Field.SuccessText>
</Field.Root>

<Field.Root invalid>
  <Field.Label>${text.invalidLabel}</Field.Label>
  <MaskedInput mask="#####-###" defaultValue="013" />
  <Field.ErrorText>${text.invalidError}</Field.ErrorText>
</Field.Root>

<Field.Root disabled>
  <Field.Label>${text.disabledLabel}</Field.Label>
  <MaskedInput mask="###.###.###-##" defaultValue="12345678901" />
</Field.Root>

<Field.Root readOnly>
  <Field.Label>${text.readOnlyLabel}</Field.Label>
  <MaskedInput mask="###.###.###-##" defaultValue="12345678901" />
</Field.Root>`;
}
