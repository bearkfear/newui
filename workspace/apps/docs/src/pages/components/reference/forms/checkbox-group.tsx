import { Text } from "@egcs/newui";
import { Checkbox, CheckboxGroup, Field } from "@egcs/newui/forms";
import { createSignal, For } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  checkboxGroupCopy,
  checkboxGroupFieldCode,
  checkboxGroupLimitCode,
  checkboxGroupOrientationCode,
} from "./checkbox-group-copy";

export { checkboxGroupUsageCode } from "./checkbox-group-copy";

export function Example(props: { locale: Locales }) {
  const text = () => checkboxGroupCopy[props.locale];
  const channels = () => [
    { value: "email", label: text().email },
    { value: "sms", label: text().sms },
    { value: "in-app", label: text().inApp },
  ];

  return (
    <CheckboxGroup.Root name="channels" defaultValue={["email"]}>
      <CheckboxGroup.Label>{text().channelsLabel}</CheckboxGroup.Label>
      <For each={channels()}>
        {(channel) => (
          <Checkbox.Root value={channel.value}>
            <Checkbox.Control />
            <Checkbox.Label>{channel.label}</Checkbox.Label>
          </Checkbox.Root>
        )}
      </For>
    </CheckboxGroup.Root>
  );
}

function CheckboxGroupOrientationExample(props: { locale: Locales }) {
  const text = () => checkboxGroupCopy[props.locale];

  return (
    <CheckboxGroup.Root
      orientation="horizontal"
      size="sm"
      tone="primary"
      defaultValue={["mon", "wed", "fri"]}
    >
      <CheckboxGroup.Label>{text().daysLabel}</CheckboxGroup.Label>
      <For each={text().days}>
        {(day) => (
          <Checkbox.Root value={day.value}>
            <Checkbox.Control />
            <Checkbox.Label>{day.label}</Checkbox.Label>
          </Checkbox.Root>
        )}
      </For>
    </CheckboxGroup.Root>
  );
}

function CheckboxGroupLimitExample(props: { locale: Locales }) {
  const text = () => checkboxGroupCopy[props.locale];
  const [selected, setSelected] = createSignal<string[]>(["email"]);
  const channels = () => [
    { value: "email", label: text().email },
    { value: "sms", label: text().sms },
    { value: "in-app", label: text().inApp },
    { value: "push", label: text().push },
  ];

  return (
    <div class="grid gap-3">
      <CheckboxGroup.Root
        name="limited-channels"
        value={selected()}
        onValueChange={setSelected}
        maxSelectedValues={2}
      >
        <CheckboxGroup.Label>{text().limitLabel}</CheckboxGroup.Label>
        <For each={channels()}>
          {(channel) => (
            <Checkbox.Root value={channel.value}>
              <Checkbox.Control />
              <Checkbox.Label>{channel.label}</Checkbox.Label>
            </Checkbox.Root>
          )}
        </For>
      </CheckboxGroup.Root>
      <Text role="status" size="7" tone="muted" class="m-0">
        {`${text().selectedCount(selected().length)} · ${selected().length ? selected().join(", ") : text().noneSelected}`}
      </Text>
    </div>
  );
}

function CheckboxGroupFieldExample(props: { locale: Locales }) {
  const text = () => checkboxGroupCopy[props.locale];
  const [permissions, setPermissions] = createSignal<string[]>(["read"]);

  return (
    <div class="grid gap-6">
      <Field.Root invalid={permissions().length === 0}>
        <Field.Label asChild={(labelProps) => <span {...labelProps()} />}>
          {text().permissionsLabel}
        </Field.Label>
        <CheckboxGroup.Root name="permissions" value={permissions()} onValueChange={setPermissions}>
          <Checkbox.Root value="read">
            <Checkbox.Control />
            <Checkbox.Label>{text().readPerm}</Checkbox.Label>
          </Checkbox.Root>
          <Checkbox.Root value="write">
            <Checkbox.Control />
            <Checkbox.Label>{text().writePerm}</Checkbox.Label>
          </Checkbox.Root>
          <Checkbox.Root value="billing" disabled>
            <Checkbox.Control />
            <Checkbox.Label>{text().billingPerm}</Checkbox.Label>
          </Checkbox.Root>
        </CheckboxGroup.Root>
        <Field.Description>{text().permissionsDesc}</Field.Description>
        <Field.ErrorText>{text().permissionsError}</Field.ErrorText>
      </Field.Root>

      <CheckboxGroup.Root readOnly defaultValue={["email"]} orientation="horizontal">
        <CheckboxGroup.Label>{text().readOnlyLabel}</CheckboxGroup.Label>
        <Checkbox.Root value="email">
          <Checkbox.Control />
          <Checkbox.Label>{text().email}</Checkbox.Label>
        </Checkbox.Root>
        <Checkbox.Root value="sms">
          <Checkbox.Control />
          <Checkbox.Label>{text().sms}</Checkbox.Label>
        </Checkbox.Root>
      </CheckboxGroup.Root>
    </div>
  );
}

export const checkboxGroupExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "orientation",
    title: { "pt-BR": "Orientação e props compartilhadas", en: "Orientation and shared props" },
    description: {
      "pt-BR":
        'Use `orientation="horizontal"` para dispor as opções em linha (com quebra automática). `size` e `tone` definidos no `Root` propagam para todos os itens.',
      en: 'Use `orientation="horizontal"` to lay out options inline with wrapping. `size` and `tone` set on `Root` propagate to every item.',
    },
    code: checkboxGroupOrientationCode,
    preview: CheckboxGroupOrientationExample,
  },
  {
    id: "selection-limit",
    title: {
      "pt-BR": "Limite de seleção e estado controlado",
      en: "Selection limit and controlled state",
    },
    description: {
      "pt-BR":
        "Controle as escolhas com `value` e `onValueChange` (vetor de strings). Ao atingir `maxSelectedValues`, as opções não marcadas são desabilitadas enquanto as marcadas continuam removíveis.",
      en: "Control choices with `value` and `onValueChange` (string array). When `maxSelectedValues` is reached, unselected items disable while selected ones remain removable.",
    },
    code: checkboxGroupLimitCode,
    preview: CheckboxGroupLimitExample,
  },
  {
    id: "field-and-validation",
    title: { "pt-BR": "Field, validação e estados", en: "Field, validation, and states" },
    description: {
      "pt-BR":
        "Dentro de `Field.Root`, renderize `Field.Label` como `span` via `asChild` e omita `CheckboxGroup.Label`. Desmarque todas as permissões para ver a validação; itens também podem ser `disabled` individualmente e grupos aceitam `readOnly`.",
      en: "Inside `Field.Root`, render `Field.Label` as a `span` via `asChild` and omit `CheckboxGroup.Label`. Clear all permissions to trigger validation; individual items can be `disabled` and groups support `readOnly`.",
    },
    code: checkboxGroupFieldCode,
    preview: CheckboxGroupFieldExample,
  },
];
