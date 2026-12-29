import type { Locales } from "../../../../i18n/i18n-types";

export const fieldCopy = {
  "pt-BR": {
    emailLabel: "E-mail da conta",
    emailDesc: "Usado nas notificações da conta.",
    emailError: "Inclua o domínio completo, como example.com.",
    emailSuccess: "E-mail válido e pronto para salvar.",
    displayNameLabel: "Nome de exibição",
    displayNamePlaceholder: "Ana Souza",
    displayNameDesc: "Aparece nos comentários e no histórico de auditoria.",
    bioLabel: "Biografia",
    optionalTag: " (opcional)",
    bioPlaceholder: "Conte brevemente sobre sua área de atuação...",
    bioDesc: "Abaixo de 640px o rótulo volta automaticamente para cima do campo.",
    sizeSmLabel: "Pequeno (sm)",
    sizeSmValue: "PRD-2026-041",
    sizeLgLabel: "Grande (lg) e rounded",
    sizeLgValue: "api.newui.dev",
    toneInfoLabel: 'Tom informativo (tone="info")',
    toneInfoValue: "ambiente-homologacao",
    toneInfoDesc: "O tom altera apenas a aparência; não indica erro ou sucesso.",
    loadingLabel: "Verificando disponibilidade (loading)",
    loadingValue: "ana.souza",
    loadingDesc: "Mantém a edição ativa com aria-busy e exibe InputGroup.Loading.",
    validLabel: "Subdomínio confirmado",
    validValue: "equipe-norte",
    validHint: "Endereço disponível para ativação.",
    invalidLabel: "Código do projeto",
    invalidValue: "ab",
    invalidError: "Informe ao menos 4 caracteres.",
    disabledLabel: "Desabilitado",
    disabledValue: "org_01J9X8K2",
    disabledDesc: "Campos desabilitados não são enviados no formulário.",
    readOnlyLabel: "Somente leitura",
    readOnlyValue: "https://newui.egcs.dev",
    readOnlyDesc: "Permite copiar o valor sem permitir edição.",
  },
  en: {
    emailLabel: "Account email",
    emailDesc: "Used for account notifications.",
    emailError: "Include the full domain, such as example.com.",
    emailSuccess: "Valid email address, ready to save.",
    displayNameLabel: "Display name",
    displayNamePlaceholder: "Ana Souza",
    displayNameDesc: "Shown in comments and audit history.",
    bioLabel: "Bio",
    optionalTag: " (optional)",
    bioPlaceholder: "Briefly describe your role...",
    bioDesc: "Below 640px the label automatically stacks above the control.",
    sizeSmLabel: "Small (sm)",
    sizeSmValue: "PRD-2026-041",
    sizeLgLabel: "Large (lg) and rounded",
    sizeLgValue: "api.newui.dev",
    toneInfoLabel: 'Informational tone (tone="info")',
    toneInfoValue: "staging-env",
    toneInfoDesc: "Tone changes appearance only; it does not imply validation.",
    loadingLabel: "Checking availability (loading)",
    loadingValue: "ana.souza",
    loadingDesc: "Keeps editing enabled with aria-busy and shows InputGroup.Loading.",
    validLabel: "Confirmed subdomain",
    validValue: "north-team",
    validHint: "Subdomain is available for activation.",
    invalidLabel: "Project code",
    invalidValue: "ab",
    invalidError: "Enter at least 4 characters.",
    disabledLabel: "Disabled",
    disabledValue: "org_01J9X8K2",
    disabledDesc: "Disabled controls are omitted on form submission.",
    readOnlyLabel: "Read-only",
    readOnlyValue: "https://newui.egcs.dev",
    readOnlyDesc: "Allows selecting and copying without editing.",
  },
} as const;

export function fieldUsageCode(locale: Locales) {
  const text = fieldCopy[locale];
  return `import { Field, Input } from "@egcs/newui/forms";
import { createSignal } from "solid-js";

const [email, setEmail] = createSignal("ana@example");
const isValidEmail = () => /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email());
const invalid = () => email().length > 0 && !isValidEmail();
const valid = () => email().length > 0 && isValidEmail();

<Field.Root id="account-email" invalid={invalid()} valid={valid()} required>
  <Field.Label>
    ${text.emailLabel} <Field.RequiredIndicator />
  </Field.Label>
  <Input
    autocomplete="email"
    defaultValue="ana@example"
    name="email"
    type="email"
    onInput={(event) => setEmail(event.currentTarget.value)}
  />
  <Field.Description>${text.emailDesc}</Field.Description>
  <Field.ErrorText>${text.emailError}</Field.ErrorText>
  <Field.SuccessText>${text.emailSuccess}</Field.SuccessText>
</Field.Root>`;
}

export function fieldHorizontalCode(locale: Locales) {
  const text = fieldCopy[locale];
  return `import { Field, Input, Textarea } from "@egcs/newui/forms";

<Field.Root orientation="horizontal" required>
  <Field.Label>
    ${text.displayNameLabel} <Field.RequiredIndicator />
  </Field.Label>
  <Field.Content>
    <Input name="displayName" placeholder="${text.displayNamePlaceholder}" />
    <Field.Description>${text.displayNameDesc}</Field.Description>
  </Field.Content>
</Field.Root>

<Field.Root orientation="horizontal">
  <Field.Label>
    ${text.bioLabel}
    <Field.RequiredIndicator fallback={<span class="text-muted-foreground">${text.optionalTag}</span>} />
  </Field.Label>
  <Field.Content>
    <Textarea name="bio" rows={3} placeholder="${text.bioPlaceholder}" />
    <Field.Description>${text.bioDesc}</Field.Description>
  </Field.Content>
</Field.Root>`;
}

export function fieldAppearanceCode(locale: Locales) {
  const text = fieldCopy[locale];
  return `import { Field, Input, InputGroup } from "@egcs/newui/forms";

<Field.Root size="sm">
  <Field.Label>${text.sizeSmLabel}</Field.Label>
  <Input defaultValue="${text.sizeSmValue}" />
</Field.Root>

<Field.Root size="lg" rounded>
  <Field.Label>${text.sizeLgLabel}</Field.Label>
  <Input defaultValue="${text.sizeLgValue}" />
</Field.Root>

<Field.Root tone="info">
  <Field.Label>${text.toneInfoLabel}</Field.Label>
  <Input defaultValue="${text.toneInfoValue}" />
  <Field.Description>${text.toneInfoDesc}</Field.Description>
</Field.Root>

<Field.Root loading>
  <Field.Label>${text.loadingLabel}</Field.Label>
  <InputGroup.Root>
    <Input defaultValue="${text.loadingValue}" />
    <InputGroup.Loading />
  </InputGroup.Root>
  <Field.Description>${text.loadingDesc}</Field.Description>
</Field.Root>`;
}

export function fieldStatesCode(locale: Locales) {
  const text = fieldCopy[locale];
  return `<Field.Root valid>
  <Field.Label>${text.validLabel}</Field.Label>
  <Input defaultValue="${text.validValue}" />
  <Field.SuccessText>${text.validHint}</Field.SuccessText>
</Field.Root>

<Field.Root invalid>
  <Field.Label>${text.invalidLabel}</Field.Label>
  <Input defaultValue="${text.invalidValue}" />
  <Field.ErrorText>${text.invalidError}</Field.ErrorText>
</Field.Root>

<Field.Root disabled>
  <Field.Label>${text.disabledLabel}</Field.Label>
  <Input defaultValue="${text.disabledValue}" />
  <Field.Description>${text.disabledDesc}</Field.Description>
</Field.Root>

<Field.Root readOnly>
  <Field.Label>${text.readOnlyLabel}</Field.Label>
  <Input defaultValue="${text.readOnlyValue}" />
  <Field.Description>${text.readOnlyDesc}</Field.Description>
</Field.Root>`;
}
