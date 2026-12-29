import { Checkbox, Field } from "@egcs/newui/forms";
import { createSignal, For } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  checkboxCopy,
  checkboxIndeterminateCode,
  checkboxSizes,
  checkboxSizesCode,
  checkboxStatesCode,
  checkboxTones,
  checkboxTonesCode,
} from "./checkbox-copy";

export { checkboxUsageCode } from "./checkbox-copy";

export function Example(props: { locale: Locales }) {
  const text = () => checkboxCopy[props.locale];

  return (
    <Field.Root required>
      <Checkbox.Root name="terms" value="accepted">
        <Checkbox.Control />
        <Checkbox.Label>{text().termsLabel}</Checkbox.Label>
      </Checkbox.Root>
      <Field.Description>{text().termsDescription}</Field.Description>
    </Field.Root>
  );
}

const channelKeys = ["email", "push", "weekly"] as const;

function CheckboxIndeterminateExample(props: { locale: Locales }) {
  const text = () => checkboxCopy[props.locale];
  const [selected, setSelected] = createSignal<string[]>(["email"]);

  const parentState = () => {
    const count = selected().length;
    if (count === 0) return false;
    if (count === channelKeys.length) return true;
    return "indeterminate" as const;
  };

  const toggleItem = (key: string, checked: boolean) => {
    setSelected((prev) =>
      checked ? (prev.includes(key) ? prev : [...prev, key]) : prev.filter((item) => item !== key),
    );
  };

  return (
    <div class="grid gap-3">
      <Checkbox.Root
        checked={parentState()}
        onCheckedChange={(details) => setSelected(details.checked === true ? [...channelKeys] : [])}
      >
        <Checkbox.Control />
        <Checkbox.Label>{text().selectAll}</Checkbox.Label>
      </Checkbox.Root>
      <div class="grid gap-2 border-l border-border pl-6">
        <For each={channelKeys}>
          {(key) => (
            <Checkbox.Root
              checked={selected().includes(key)}
              onCheckedChange={(details) => toggleItem(key, details.checked === true)}
            >
              <Checkbox.Control />
              <Checkbox.Label>{text()[key]}</Checkbox.Label>
            </Checkbox.Root>
          )}
        </For>
      </div>
    </div>
  );
}

function CheckboxSizesExample(props: { locale: Locales }) {
  const text = () => checkboxCopy[props.locale];

  return (
    <div class="flex flex-wrap items-center gap-6">
      <For each={checkboxSizes}>
        {(size) => (
          <Checkbox.Root size={size} defaultChecked>
            <Checkbox.Control />
            <Checkbox.Label>{text().sizeLabels[size]}</Checkbox.Label>
          </Checkbox.Root>
        )}
      </For>
    </div>
  );
}

function CheckboxTonesExample() {
  return (
    <div class="flex flex-wrap items-center gap-5">
      <For each={checkboxTones}>
        {(tone) => (
          <Checkbox.Root tone={tone} defaultChecked>
            <Checkbox.Control />
            <Checkbox.Label>{tone}</Checkbox.Label>
          </Checkbox.Root>
        )}
      </For>
    </div>
  );
}

function CheckboxStatesExample(props: { locale: Locales }) {
  const text = () => checkboxCopy[props.locale];

  return (
    <div class="grid gap-3">
      <Checkbox.Root disabled>
        <Checkbox.Control />
        <Checkbox.Label>{text().disabledUnchecked}</Checkbox.Label>
      </Checkbox.Root>
      <Checkbox.Root disabled defaultChecked>
        <Checkbox.Control />
        <Checkbox.Label>{text().disabledChecked}</Checkbox.Label>
      </Checkbox.Root>
      <Checkbox.Root readOnly defaultChecked>
        <Checkbox.Control />
        <Checkbox.Label>{text().readOnly}</Checkbox.Label>
      </Checkbox.Root>
      <Checkbox.Root valid defaultChecked>
        <Checkbox.Control />
        <Checkbox.Label>{text().valid}</Checkbox.Label>
      </Checkbox.Root>
      <Field.Root invalid>
        <Checkbox.Root>
          <Checkbox.Control />
          <Checkbox.Label>{text().invalidLabel}</Checkbox.Label>
        </Checkbox.Root>
        <Field.ErrorText>{text().invalidError}</Field.ErrorText>
      </Field.Root>
    </div>
  );
}

export const checkboxExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "indeterminate",
    title: { "pt-BR": "Estado indeterminado", en: "Indeterminate state" },
    description: {
      "pt-BR":
        'Passe `checked="indeterminate"` para representar seleção parcial em controles de "selecionar tudo". Um checkbox indeterminado não envia valor no formulário até ser marcado.',
      en: 'Pass `checked="indeterminate"` to represent partial selection in "select all" controls. An indeterminate checkbox submits no form value until checked.',
    },
    code: checkboxIndeterminateCode,
    preview: CheckboxIndeterminateExample,
  },
  {
    id: "sizes",
    title: { "pt-BR": "Tamanhos", en: "Sizes" },
    description: {
      "pt-BR": "Ajuste o tamanho do controle e do rótulo com `size` (`sm`, `md` ou `lg`).",
      en: "Adjust the control and label scale with `size` (`sm`, `md`, or `lg`).",
    },
    code: checkboxSizesCode,
    preview: CheckboxSizesExample,
  },
  {
    id: "tones",
    title: { "pt-BR": "Tons", en: "Tones" },
    description: {
      "pt-BR":
        "Combine `tone` com os seis tons semânticos (`neutral`, `primary`, `info`, `success`, `warning` e `danger`).",
      en: "Pair `tone` with any of the six semantic tones (`neutral`, `primary`, `info`, `success`, `warning`, and `danger`).",
    },
    code: checkboxTonesCode,
    preview: CheckboxTonesExample,
  },
  {
    id: "states",
    title: { "pt-BR": "Estados e validação", en: "States and validation" },
    description: {
      "pt-BR":
        "Suporta `disabled`, `readOnly` (mantém foco e envio no formulário), `valid` e `invalid` (local ou herdado de `Field.Root`).",
      en: "Supports `disabled`, `readOnly` (remains focusable and submittable), `valid`, and `invalid` (local or inherited from `Field.Root`).",
    },
    code: checkboxStatesCode,
    preview: CheckboxStatesExample,
  },
];
