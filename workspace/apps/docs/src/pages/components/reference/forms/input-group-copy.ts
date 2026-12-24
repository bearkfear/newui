import type { Locales } from "../../../../i18n/i18n-types";

export const inputGroupCopy = {
  "pt-BR": {
    filterLabel: "Filtrar componentes",
    filterPlaceholder: "Digite para filtrar...",
    clearFilter: "Limpar filtro",
    domainLabel: "Subdomínio do projeto",
    domainDesc: "Addons são decorativos e não alteram o valor enviado pelo campo.",
    handleLabel: "Identificador da equipe",
    handlePlaceholder: "design-ops",
    weightLabel: "Peso estimado",
    weightPlaceholder: "2.5",
    passwordLabel: "Senha da conta",
    passwordPlaceholder: "Digite sua senha",
    showPassword: "Mostrar senha",
    hidePassword: "Ocultar senha",
    searchLabel: "Buscar projetos (attached)",
    searchPlaceholder: "Nome ou identificador...",
    searchButton: "Buscar",
    searchSubmitted: (query: string) => `Busca enviada: ${query}`,
    leadingActionLabel: "Ação acoplada no início",
    leadingActionButton: "Filtrar",
    leadingActionPlaceholder: "Ex.: status:ativo",
    leadingActionStatus: (value: string) => `Filtro aplicado: ${value}`,
    sizesHeading: "Tamanhos e rounded",
    tonesHeading: "Tons (tone)",
    sizeSm: "Pequeno (sm)",
    sizeMd: "Médio (md · padrão)",
    sizeLg: "Grande (lg)",
    sizeLgRounded: "Grande (lg) e rounded",
    loadingLabel: "Verificação de disponibilidade (loading)",
    loadingAria: "Verificando disponibilidade...",
    loadingDesc: "InputGroup.Loading ocupa o espaço final sem bloquear a digitação.",
    toggleLoading: (active: boolean) => (active ? "Parar verificação" : "Simular verificação"),
    validLabel: "Válido (valid)",
    validHint: "Endereço disponível.",
    invalidLabel: "Inválido (invalid)",
    invalidError: "Informe um endereço válido.",
    disabledLabel: "Desabilitado (disabled)",
    disabledAction: "Copiar",
    readOnlyLabel: "Somente leitura com ação independente",
    readOnlyCopy: "Copiar chave",
    readOnlyCopied: "Chave copiada",
  },
  en: {
    filterLabel: "Filter components",
    filterPlaceholder: "Type to filter...",
    clearFilter: "Clear filter",
    domainLabel: "Project subdomain",
    domainDesc: "Addons are visual only and do not modify the submitted value.",
    handleLabel: "Team handle",
    handlePlaceholder: "design-ops",
    weightLabel: "Estimated weight",
    weightPlaceholder: "2.5",
    passwordLabel: "Account password",
    passwordPlaceholder: "Enter your password",
    showPassword: "Show password",
    hidePassword: "Hide password",
    searchLabel: "Find projects (attached)",
    searchPlaceholder: "Name or slug...",
    searchButton: "Search",
    searchSubmitted: (query: string) => `Search submitted: ${query}`,
    leadingActionLabel: "Leading attached action",
    leadingActionButton: "Filter",
    leadingActionPlaceholder: "e.g. status:active",
    leadingActionStatus: (value: string) => `Filter applied: ${value}`,
    sizesHeading: "Sizes and rounded",
    tonesHeading: "Tones (tone)",
    sizeSm: "Small (sm)",
    sizeMd: "Medium (md · default)",
    sizeLg: "Large (lg)",
    sizeLgRounded: "Large (lg) and rounded",
    loadingLabel: "Availability check (loading)",
    loadingAria: "Checking availability...",
    loadingDesc: "InputGroup.Loading occupies a trailing slot without blocking editing.",
    toggleLoading: (active: boolean) => (active ? "Stop check" : "Simulate check"),
    validLabel: "Valid (valid)",
    validHint: "Address is available.",
    invalidLabel: "Invalid (invalid)",
    invalidError: "Enter a valid address.",
    disabledLabel: "Disabled (disabled)",
    disabledAction: "Copy",
    readOnlyLabel: "Read-only with independent action",
    readOnlyCopy: "Copy key",
    readOnlyCopied: "Key copied",
  },
} as const;

export function inputGroupUsageCode(locale: Locales) {
  const text = inputGroupCopy[locale];
  return `import { Button } from "@egcs/newui/actions";
import { Field, Input, InputGroup } from "@egcs/newui/forms";
import { Search, X } from "lucide-solid";
import { createSignal, Show } from "solid-js";

const [filter, setFilter] = createSignal("newui");

<Field.Root>
  <Field.Label>${text.filterLabel}</Field.Label>
  <InputGroup.Root>
    <InputGroup.Icon>
      <Search size={16} />
    </InputGroup.Icon>
    <Input
      type="text"
      value={filter()}
      placeholder="${text.filterPlaceholder}"
      onInput={(event) => setFilter(event.currentTarget.value)}
    />
    <Show when={filter()}>
      <InputGroup.Action>
        <Button
          variant="ghost"
          tone="neutral"
          iconOnly
          aria-label="${text.clearFilter}"
          onClick={() => setFilter("")}
        >
          <X size={14} />
        </Button>
      </InputGroup.Action>
    </Show>
  </InputGroup.Root>
</Field.Root>`;
}

export function inputGroupAddonsCode(locale: Locales) {
  const text = inputGroupCopy[locale];
  return `<Field.Root>
  <Field.Label>${text.domainLabel}</Field.Label>
  <InputGroup.Root>
    <InputGroup.Addon placement="start">https://</InputGroup.Addon>
    <Input defaultValue="docs" />
    <InputGroup.Addon placement="end">.egcs.dev</InputGroup.Addon>
  </InputGroup.Root>
  <Field.Description>${text.domainDesc}</Field.Description>
</Field.Root>

<Field.Root>
  <Field.Label>${text.handleLabel}</Field.Label>
  <InputGroup.Root>
    <InputGroup.Addon>@</InputGroup.Addon>
    <Input placeholder="${text.handlePlaceholder}" />
  </InputGroup.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.weightLabel}</Field.Label>
  <InputGroup.Root>
    <Input inputMode="decimal" placeholder="${text.weightPlaceholder}" />
    <InputGroup.Addon placement="end">kg</InputGroup.Addon>
  </InputGroup.Root>
</Field.Root>`;
}

export function inputGroupActionsCode(locale: Locales) {
  const text = inputGroupCopy[locale];
  return `const [revealed, setRevealed] = createSignal(false);

<Field.Root>
  <Field.Label>${text.passwordLabel}</Field.Label>
  <InputGroup.Root>
    <InputGroup.Icon>
      <Lock size={16} />
    </InputGroup.Icon>
    <Input
      type={revealed() ? "text" : "password"}
      defaultValue="nui-secret-42"
      placeholder="${text.passwordPlaceholder}"
    />
    <InputGroup.Action>
      <Button
        variant="ghost"
        tone="neutral"
        iconOnly
        aria-label={revealed() ? "${text.hidePassword}" : "${text.showPassword}"}
        aria-pressed={revealed()}
        onClick={() => setRevealed((prev) => !prev)}
      >
        {revealed() ? <EyeOff size={16} /> : <Eye size={16} />}
      </Button>
    </InputGroup.Action>
  </InputGroup.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.searchLabel}</Field.Label>
  <InputGroup.Root attached>
    <InputGroup.Icon>
      <Search size={16} />
    </InputGroup.Icon>
    <Input name="query" type="search" placeholder="${text.searchPlaceholder}" required />
    <InputGroup.Action>
      <Button type="submit">${text.searchButton}</Button>
    </InputGroup.Action>
  </InputGroup.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.leadingActionLabel}</Field.Label>
  <InputGroup.Root attached>
    <InputGroup.Action placement="start">
      <Button type="button" variant="outline" tone="neutral">
        ${text.leadingActionButton}
      </Button>
    </InputGroup.Action>
    <Input placeholder="${text.leadingActionPlaceholder}" />
  </InputGroup.Root>
</Field.Root>`;
}

export function inputGroupSizesTonesCode(locale: Locales) {
  const text = inputGroupCopy[locale];
  return `<InputGroup.Root size="sm">
  <InputGroup.Icon><Search size={14} /></InputGroup.Icon>
  <Input defaultValue="${text.sizeSm}" />
</InputGroup.Root>

<InputGroup.Root size="lg" rounded>
  <InputGroup.Icon><Search size={18} /></InputGroup.Icon>
  <Input defaultValue="${text.sizeLgRounded}" />
  <InputGroup.Action>
    <Button variant="ghost" tone="neutral" iconOnly aria-label="${text.clearFilter}">
      <X size={16} />
    </Button>
  </InputGroup.Action>
</InputGroup.Root>

<InputGroup.Root tone="primary">
  <InputGroup.Addon>https://</InputGroup.Addon>
  <Input defaultValue="primary" />
</InputGroup.Root>`;
}

export function inputGroupStatesCode(locale: Locales) {
  const text = inputGroupCopy[locale];
  return `<Field.Root loading>
  <Field.Label>${text.loadingLabel}</Field.Label>
  <InputGroup.Root>
    <InputGroup.Icon><Mail size={16} /></InputGroup.Icon>
    <Input defaultValue="ana@egcs.dev" />
    <InputGroup.Loading label="${text.loadingAria}" />
  </InputGroup.Root>
</Field.Root>

<Field.Root valid>
  <Field.Label>${text.validLabel}</Field.Label>
  <InputGroup.Root>
    <InputGroup.Addon>https://</InputGroup.Addon>
    <Input defaultValue="newui.egcs.dev" />
  </InputGroup.Root>
  <Field.SuccessText>${text.validHint}</Field.SuccessText>
</Field.Root>

<Field.Root invalid>
  <Field.Label>${text.invalidLabel}</Field.Label>
  <InputGroup.Root>
    <InputGroup.Addon>https://</InputGroup.Addon>
    <Input defaultValue="espaco invalido" />
  </InputGroup.Root>
  <Field.ErrorText>${text.invalidError}</Field.ErrorText>
</Field.Root>

<Field.Root disabled>
  <Field.Label>${text.disabledLabel}</Field.Label>
  <InputGroup.Root attached>
    <Input defaultValue="org_01J9X8K2" />
    <InputGroup.Action>
      <Button variant="outline" tone="neutral">${text.disabledAction}</Button>
    </InputGroup.Action>
  </InputGroup.Root>
</Field.Root>

<Field.Root readOnly>
  <Field.Label>${text.readOnlyLabel}</Field.Label>
  <InputGroup.Root>
    <Input defaultValue="pk_live_01J9X8K2" />
    <InputGroup.Action>
      <Button variant="ghost" tone="neutral" iconOnly aria-label="${text.readOnlyCopy}">
        <Copy size={16} />
      </Button>
    </InputGroup.Action>
  </InputGroup.Root>
</Field.Root>`;
}
