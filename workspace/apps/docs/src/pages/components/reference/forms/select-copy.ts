import type { Locales } from "../../../../i18n/i18n-types";

export const selectCopy = {
  "pt-BR": {
    countryLabel: "País de destino",
    countryPlaceholder: "Escolha um país",
    brazil: "Brasil",
    chile: "Chile",
    mexico: "México",
    colombia: "Colômbia",
    stackLabel: "Tecnologias do projeto",
    stackPlaceholder: "Selecione uma ou mais…",
    clearLabel: "Limpar seleção",
    selectedValues: "Selecionados",
    noneSelected: "nenhum",
    regionLabel: "Região de implantação",
    regionPlaceholder: "Escolha uma região",
    americasGroup: "Américas",
    europeGroup: "Europa",
    saEast: "São Paulo (sa-east-1)",
    usEast: "Virgínia (us-east-1)",
    saWestDisabled: "Santiago (em breve)",
    euWest: "Irlanda (eu-west-1)",
    euCentral: "Frankfurt (eu-central-1)",
    sizesCaption: "Tamanhos e arredondamento",
    sizeSm: "Pequeno (sm)",
    sizeMd: "Médio (md)",
    sizeLg: "Grande (lg)",
    sizeRounded: "Arredondado (rounded)",
    tonesCaption: "Tons semânticos",
    loadingLabel: "Sincronizando opções",
    toggleLoadingOn: "Ativar loading",
    toggleLoadingOff: "Desativar loading",
    validLabel: "Válido",
    validText: "Região disponível para o plano atual.",
    invalidLabel: "Inválido",
    invalidText: "Selecione uma opção antes de continuar.",
    disabledLabel: "Desabilitado",
    readOnlyLabel: "Somente leitura",
  },
  en: {
    countryLabel: "Destination country",
    countryPlaceholder: "Choose a country",
    brazil: "Brazil",
    chile: "Chile",
    mexico: "Mexico",
    colombia: "Colombia",
    stackLabel: "Project stack",
    stackPlaceholder: "Select one or more…",
    clearLabel: "Clear selection",
    selectedValues: "Selected",
    noneSelected: "none",
    regionLabel: "Deployment region",
    regionPlaceholder: "Choose a region",
    americasGroup: "Americas",
    europeGroup: "Europe",
    saEast: "São Paulo (sa-east-1)",
    usEast: "Virginia (us-east-1)",
    saWestDisabled: "Santiago (coming soon)",
    euWest: "Ireland (eu-west-1)",
    euCentral: "Frankfurt (eu-central-1)",
    sizesCaption: "Sizes and rounded",
    sizeSm: "Small (sm)",
    sizeMd: "Medium (md)",
    sizeLg: "Large (lg)",
    sizeRounded: "Rounded",
    tonesCaption: "Semantic tones",
    loadingLabel: "Syncing options",
    toggleLoadingOn: "Enable loading",
    toggleLoadingOff: "Disable loading",
    validLabel: "Valid",
    validText: "Region available on the current plan.",
    invalidLabel: "Invalid",
    invalidText: "Select an option before continuing.",
    disabledLabel: "Disabled",
    readOnlyLabel: "Read-only",
  },
} as const;

export function selectUsageCode(locale: Locales) {
  const text = selectCopy[locale];
  return `import { createListCollection, Field, Select } from "@egcs/newui/forms";
import { For } from "solid-js";

const countries = createListCollection({
  items: [
    { label: "${text.brazil}", value: "br" },
    { label: "${text.chile}", value: "cl" },
    { label: "${text.mexico}", value: "mx" },
  ],
});

<Field.Root>
  <Field.Label>${text.countryLabel}</Field.Label>
  <Select.Root collection={countries} name="country" defaultValue={["br"]}>
    <Select.Trigger>
      <Select.ValueText placeholder="${text.countryPlaceholder}" />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Content>
      <For each={countries.items}>
        {(item) => (
          <Select.Item item={item}>
            <Select.ItemText>{item.label}</Select.ItemText>
            <Select.ItemIndicator />
          </Select.Item>
        )}
      </For>
    </Select.Content>
  </Select.Root>
</Field.Root>`;
}

export function selectMultipleCode(locale: Locales) {
  const text = selectCopy[locale];
  return `const [selected, setSelected] = createSignal(["solid", "ts"]);

<Field.Root>
  <Field.Label>${text.stackLabel}</Field.Label>
  <Select.Root
    collection={stack}
    multiple
    closeOnSelect={false}
    value={selected()}
    onValueChange={(details) => setSelected(details.value)}
  >
    <Select.Control>
      <Select.Trigger>
        <Select.ValueText placeholder="${text.stackPlaceholder}" />
        <Select.Indicator />
      </Select.Trigger>
      <Select.ClearTrigger aria-label="${text.clearLabel}" />
    </Select.Control>
    <Select.Content>
      <For each={stack.items}>
        {(item) => (
          <Select.Item item={item}>
            <Select.ItemText>{item.label}</Select.ItemText>
            <Select.ItemIndicator />
          </Select.Item>
        )}
      </For>
    </Select.Content>
  </Select.Root>
</Field.Root>`;
}

export function selectGroupsCode(locale: Locales) {
  const text = selectCopy[locale];
  return `const regions = createListCollection({
  items: [
    { label: "${text.saEast}", value: "sa-east-1", group: "${text.americasGroup}" },
    { label: "${text.usEast}", value: "us-east-1", group: "${text.americasGroup}" },
    { label: "${text.saWestDisabled}", value: "sa-west-1", group: "${text.americasGroup}", disabled: true },
    { label: "${text.euWest}", value: "eu-west-1", group: "${text.europeGroup}" },
    { label: "${text.euCentral}", value: "eu-central-1", group: "${text.europeGroup}" },
  ],
  isItemDisabled: (item) => Boolean(item.disabled),
});

<Select.Root collection={regions} defaultValue={["sa-east-1"]}>
  <Select.Trigger>
    <Select.ValueText placeholder="${text.regionPlaceholder}" />
    <Select.Indicator />
  </Select.Trigger>
  <Select.Content>
    <Select.Group>
      <Select.GroupLabel>${text.americasGroup}</Select.GroupLabel>
      {/* items... */}
    </Select.Group>
    <Select.Group>
      <Select.GroupLabel>${text.europeGroup}</Select.GroupLabel>
      {/* items... */}
    </Select.Group>
  </Select.Content>
</Select.Root>`;
}

export function selectSizesTonesCode(locale: Locales) {
  const text = selectCopy[locale];
  return `<Select.Root collection={countries} size="sm" defaultValue={["br"]}>...</Select.Root>
<Select.Root collection={countries} size="md" defaultValue={["cl"]}>...</Select.Root>
<Select.Root collection={countries} size="lg" defaultValue={["mx"]}>...</Select.Root>
<Select.Root collection={countries} size="lg" rounded defaultValue={["br"]}>...</Select.Root>

<Select.Root collection={countries} tone="primary" defaultValue={["br"]}>
  <Select.Trigger>
    <Select.ValueText placeholder="${text.countryPlaceholder}" />
    <Select.Indicator />
  </Select.Trigger>
  <Select.Content>...</Select.Content>
</Select.Root>`;
}

export function selectStatesCode(locale: Locales) {
  const text = selectCopy[locale];
  return `<Select.Root collection={countries} loading={loading()} defaultValue={["br"]}>
  <Select.Trigger>
    <Select.ValueText placeholder="${text.countryPlaceholder}" />
    <Select.Indicator />
  </Select.Trigger>
  <Select.Content>...</Select.Content>
</Select.Root>

<Field.Root valid>
  <Field.Label>${text.validLabel}</Field.Label>
  <Select.Root collection={countries} defaultValue={["br"]}>...</Select.Root>
  <Field.SuccessText>${text.validText}</Field.SuccessText>
</Field.Root>

<Field.Root invalid>
  <Field.Label>${text.invalidLabel}</Field.Label>
  <Select.Root collection={countries}>...</Select.Root>
  <Field.ErrorText>${text.invalidText}</Field.ErrorText>
</Field.Root>

<Select.Root collection={countries} disabled defaultValue={["br"]}>...</Select.Root>
<Select.Root collection={countries} readOnly defaultValue={["cl"]}>...</Select.Root>`;
}
