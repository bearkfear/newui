import type { Locales } from "../../../../i18n/i18n-types";

export const checkboxGroupCopy = {
  "pt-BR": {
    channelsLabel: "Canais de notificação",
    email: "E-mail",
    sms: "SMS",
    inApp: "No aplicativo",
    push: "Push",
    daysLabel: "Dias de envio (horizontal)",
    days: [
      { value: "mon", label: "Seg" },
      { value: "tue", label: "Ter" },
      { value: "wed", label: "Qua" },
      { value: "thu", label: "Qui" },
      { value: "fri", label: "Sex" },
    ],
    limitLabel: "Escolha até 2 canais",
    selectedCount: (n: number) => `${n}/2 selecionados`,
    noneSelected: "Nenhum selecionado",
    permissionsLabel: "Permissões do membro",
    permissionsDesc: "Selecione ao menos uma permissão para continuar.",
    permissionsError: "Escolha pelo menos uma permissão.",
    readPerm: "Leitura",
    writePerm: "Edição",
    billingPerm: "Faturamento (restrito)",
    readOnlyLabel: "Grupo somente leitura",
  },
  en: {
    channelsLabel: "Notification channels",
    email: "Email",
    sms: "SMS",
    inApp: "In-app",
    push: "Push",
    daysLabel: "Delivery days (horizontal)",
    days: [
      { value: "mon", label: "Mon" },
      { value: "tue", label: "Tue" },
      { value: "wed", label: "Wed" },
      { value: "thu", label: "Thu" },
      { value: "fri", label: "Fri" },
    ],
    limitLabel: "Choose up to 2 channels",
    selectedCount: (n: number) => `${n}/2 selected`,
    noneSelected: "None selected",
    permissionsLabel: "Member permissions",
    permissionsDesc: "Select at least one permission to continue.",
    permissionsError: "Choose at least one permission.",
    readPerm: "Read",
    writePerm: "Write",
    billingPerm: "Billing (restricted)",
    readOnlyLabel: "Read-only group",
  },
} as const;

export function checkboxGroupUsageCode(locale: Locales) {
  const text = checkboxGroupCopy[locale];
  return `import { Checkbox, CheckboxGroup } from "@egcs/newui/forms";

<CheckboxGroup.Root name="channels" defaultValue={["email"]}>
  <CheckboxGroup.Label>${text.channelsLabel}</CheckboxGroup.Label>
  <Checkbox.Root value="email">
    <Checkbox.Control />
    <Checkbox.Label>${text.email}</Checkbox.Label>
  </Checkbox.Root>
  <Checkbox.Root value="sms">
    <Checkbox.Control />
    <Checkbox.Label>${text.sms}</Checkbox.Label>
  </Checkbox.Root>
  <Checkbox.Root value="in-app">
    <Checkbox.Control />
    <Checkbox.Label>${text.inApp}</Checkbox.Label>
  </Checkbox.Root>
</CheckboxGroup.Root>`;
}

export function checkboxGroupOrientationCode(locale: Locales) {
  const text = checkboxGroupCopy[locale];
  return `<CheckboxGroup.Root
  orientation="horizontal"
  size="sm"
  tone="primary"
  defaultValue={["mon", "wed", "fri"]}
>
  <CheckboxGroup.Label>${text.daysLabel}</CheckboxGroup.Label>
  <Checkbox.Root value="mon"><Checkbox.Control /><Checkbox.Label>${text.days[0].label}</Checkbox.Label></Checkbox.Root>
  <Checkbox.Root value="tue"><Checkbox.Control /><Checkbox.Label>${text.days[1].label}</Checkbox.Label></Checkbox.Root>
  <Checkbox.Root value="wed"><Checkbox.Control /><Checkbox.Label>${text.days[2].label}</Checkbox.Label></Checkbox.Root>
  <Checkbox.Root value="thu"><Checkbox.Control /><Checkbox.Label>${text.days[3].label}</Checkbox.Label></Checkbox.Root>
  <Checkbox.Root value="fri"><Checkbox.Control /><Checkbox.Label>${text.days[4].label}</Checkbox.Label></Checkbox.Root>
</CheckboxGroup.Root>`;
}

export function checkboxGroupLimitCode(locale: Locales) {
  const text = checkboxGroupCopy[locale];
  return `const [selected, setSelected] = createSignal(["email"]);

<CheckboxGroup.Root
  name="channels"
  value={selected()}
  onValueChange={setSelected}
  maxSelectedValues={2}
>
  <CheckboxGroup.Label>${text.limitLabel}</CheckboxGroup.Label>
  <Checkbox.Root value="email"><Checkbox.Control /><Checkbox.Label>${text.email}</Checkbox.Label></Checkbox.Root>
  <Checkbox.Root value="sms"><Checkbox.Control /><Checkbox.Label>${text.sms}</Checkbox.Label></Checkbox.Root>
  <Checkbox.Root value="in-app"><Checkbox.Control /><Checkbox.Label>${text.inApp}</Checkbox.Label></Checkbox.Root>
  <Checkbox.Root value="push"><Checkbox.Control /><Checkbox.Label>${text.push}</Checkbox.Label></Checkbox.Root>
</CheckboxGroup.Root>`;
}

export function checkboxGroupFieldCode(locale: Locales) {
  const text = checkboxGroupCopy[locale];
  return `import { Checkbox, CheckboxGroup, Field } from "@egcs/newui/forms";

const [permissions, setPermissions] = createSignal<string[]>(["read"]);

<Field.Root invalid={permissions().length === 0}>
  <Field.Label asChild={(props) => <span {...props()} />}>
    ${text.permissionsLabel}
  </Field.Label>
  <CheckboxGroup.Root
    name="permissions"
    value={permissions()}
    onValueChange={setPermissions}
  >
    <Checkbox.Root value="read">
      <Checkbox.Control />
      <Checkbox.Label>${text.readPerm}</Checkbox.Label>
    </Checkbox.Root>
    <Checkbox.Root value="write">
      <Checkbox.Control />
      <Checkbox.Label>${text.writePerm}</Checkbox.Label>
    </Checkbox.Root>
    <Checkbox.Root value="billing" disabled>
      <Checkbox.Control />
      <Checkbox.Label>${text.billingPerm}</Checkbox.Label>
    </Checkbox.Root>
  </CheckboxGroup.Root>
  <Field.Description>${text.permissionsDesc}</Field.Description>
  <Field.ErrorText>${text.permissionsError}</Field.ErrorText>
</Field.Root>`;
}
