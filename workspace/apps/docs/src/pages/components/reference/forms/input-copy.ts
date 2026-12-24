import type { Locales } from "../../../../i18n/i18n-types";

export const inputCopy = {
  "pt-BR": {
    emailLabel: "E-mail profissional",
    emailDesc: "Usaremos este endereço para enviar o convite.",
    typeTextLabel: "Texto (text)",
    typeTextPlaceholder: "Nome completo",
    typeEmailLabel: "E-mail (email)",
    typePasswordLabel: "Senha (password)",
    typePasswordPlaceholder: "Mínimo de 8 caracteres",
    typeSearchLabel: "Busca (search)",
    typeSearchPlaceholder: "Filtrar por nome ou código...",
    typeTelLabel: "Telefone (tel)",
    typeTelPlaceholder: "(11) 99999-0000",
    typeUrlLabel: "Endereço web (url)",
    typeUrlPlaceholder: "https://newui.egcs.dev",
    sizesHeading: "Tamanhos e rounded",
    tonesHeading: "Tons (tone)",
    sizeSm: "Pequeno (sm)",
    sizeMd: "Médio (md · padrão)",
    sizeLg: "Grande (lg)",
    sizeLgRounded: "Grande (lg) e rounded",
    controlledLabel: "Identificador do projeto (máx. 32 caracteres)",
    controlledDesc: "Entrada controlada via value e onInput sem interferir na digitação nativa.",
    fillSample: "Preencher exemplo",
    clear: "Limpar",
    charsCount: (len: number) => `${len}/32 caracteres`,
    htmlSizeLabel: "Largura por caracteres (htmlSize={12})",
    htmlSizeDesc: "Usa htmlSize para encaminhar o atributo nativo size do <input>.",
    validLabel: "Válido (valid)",
    validValue: "ana.souza",
    validHint: "Nome de usuário disponível.",
    invalidLabel: "Inválido (invalid)",
    invalidValue: "ana@",
    invalidError: "Informe um e-mail completo.",
    loadingLabel: "Carregando (loading)",
    loadingValue: "verificando...",
    disabledLabel: "Desabilitado (disabled)",
    disabledValue: "org_01J9X8K2",
    readOnlyLabel: "Somente leitura (readOnly)",
    readOnlyValue: "https://api.newui.dev/v1",
  },
  en: {
    emailLabel: "Work email",
    emailDesc: "We will use this address to send the invitation.",
    typeTextLabel: "Text (text)",
    typeTextPlaceholder: "Full name",
    typeEmailLabel: "Email (email)",
    typePasswordLabel: "Password (password)",
    typePasswordPlaceholder: "At least 8 characters",
    typeSearchLabel: "Search (search)",
    typeSearchPlaceholder: "Filter by name or code...",
    typeTelLabel: "Telephone (tel)",
    typeTelPlaceholder: "+1 (555) 010-9999",
    typeUrlLabel: "Website (url)",
    typeUrlPlaceholder: "https://newui.egcs.dev",
    sizesHeading: "Sizes and rounded",
    tonesHeading: "Tones (tone)",
    sizeSm: "Small (sm)",
    sizeMd: "Medium (md · default)",
    sizeLg: "Large (lg)",
    sizeLgRounded: "Large (lg) and rounded",
    controlledLabel: "Project slug (max 32 characters)",
    controlledDesc: "Controlled input via value and onInput without altering native editing.",
    fillSample: "Fill sample",
    clear: "Clear",
    charsCount: (len: number) => `${len}/32 characters`,
    htmlSizeLabel: "Character width (htmlSize={12})",
    htmlSizeDesc: "Uses htmlSize to forward the native HTML size attribute on <input>.",
    validLabel: "Valid (valid)",
    validValue: "ana.souza",
    validHint: "Username is available.",
    invalidLabel: "Invalid (invalid)",
    invalidValue: "ana@",
    invalidError: "Enter a complete email address.",
    loadingLabel: "Loading (loading)",
    loadingValue: "checking...",
    disabledLabel: "Disabled (disabled)",
    disabledValue: "org_01J9X8K2",
    readOnlyLabel: "Read-only (readOnly)",
    readOnlyValue: "https://api.newui.dev/v1",
  },
} as const;

export function inputUsageCode(locale: Locales) {
  const text = inputCopy[locale];
  return `import { Field, Input } from "@egcs/newui/forms";

<Field.Root required>
  <Field.Label>
    ${text.emailLabel} <Field.RequiredIndicator />
  </Field.Label>
  <Input autocomplete="email" name="email" type="email" placeholder="ana@example.com" />
  <Field.Description>${text.emailDesc}</Field.Description>
</Field.Root>`;
}

export function inputTypesCode(locale: Locales) {
  const text = inputCopy[locale];
  return `<Field.Root>
  <Field.Label>${text.typeTextLabel}</Field.Label>
  <Input type="text" autocomplete="name" placeholder="${text.typeTextPlaceholder}" />
</Field.Root>

<Field.Root>
  <Field.Label>${text.typeEmailLabel}</Field.Label>
  <Input type="email" autocomplete="email" placeholder="ana@example.com" />
</Field.Root>

<Field.Root>
  <Field.Label>${text.typePasswordLabel}</Field.Label>
  <Input type="password" autocomplete="new-password" placeholder="${text.typePasswordPlaceholder}" />
</Field.Root>

<Field.Root>
  <Field.Label>${text.typeSearchLabel}</Field.Label>
  <Input type="search" placeholder="${text.typeSearchPlaceholder}" />
</Field.Root>

<Field.Root>
  <Field.Label>${text.typeTelLabel}</Field.Label>
  <Input type="tel" autocomplete="tel" placeholder="${text.typeTelPlaceholder}" />
</Field.Root>

<Field.Root>
  <Field.Label>${text.typeUrlLabel}</Field.Label>
  <Input type="url" autocomplete="url" placeholder="${text.typeUrlPlaceholder}" />
</Field.Root>`;
}

export function inputSizesTonesCode(locale: Locales) {
  const text = inputCopy[locale];
  return `<Input size="sm" defaultValue="${text.sizeSm}" />
<Input size="md" defaultValue="${text.sizeMd}" />
<Input size="lg" defaultValue="${text.sizeLg}" />
<Input size="lg" rounded defaultValue="${text.sizeLgRounded}" />

{/* Tones: neutral | primary | info | success | warning | danger */}
<Input tone="primary" defaultValue="primary" />
<Input tone="info" defaultValue="info" />
<Input tone="warning" defaultValue="warning" />`;
}

export function inputControlledCode(locale: Locales) {
  const text = inputCopy[locale];
  return `import { Button, Text } from "@egcs/newui";
import { Field, Input } from "@egcs/newui/forms";
import { createSignal } from "solid-js";

const [slug, setSlug] = createSignal("newui-docs");

<Field.Root>
  <Field.Label>${text.controlledLabel}</Field.Label>
  <Input
    maxLength={32}
    value={slug()}
    onInput={(event) => setSlug(event.currentTarget.value)}
  />
  <Field.Description>${text.controlledDesc}</Field.Description>
</Field.Root>

<Field.Root>
  <Field.Label>${text.htmlSizeLabel}</Field.Label>
  <Input htmlSize={12} defaultValue="BR-2026-001" />
  <Field.Description>${text.htmlSizeDesc}</Field.Description>
</Field.Root>`;
}

export function inputStatesCode(locale: Locales) {
  const text = inputCopy[locale];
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

<Field.Root loading>
  <Field.Label>${text.loadingLabel}</Field.Label>
  <Input defaultValue="${text.loadingValue}" />
</Field.Root>

<Field.Root disabled>
  <Field.Label>${text.disabledLabel}</Field.Label>
  <Input defaultValue="${text.disabledValue}" />
</Field.Root>

<Field.Root readOnly>
  <Field.Label>${text.readOnlyLabel}</Field.Label>
  <Input defaultValue="${text.readOnlyValue}" />
</Field.Root>`;
}
