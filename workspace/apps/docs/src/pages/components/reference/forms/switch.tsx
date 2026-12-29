import { Button, Text } from "@egcs/newui";
import { Field, Switch } from "@egcs/newui/forms";
import { Check, X } from "lucide-solid";
import { createSignal, For } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  switchControlledCode,
  switchCopy,
  switchSizesTonesCode,
  switchStatesCode,
  switchVariantsCode,
} from "./switch-copy";

export { switchUsageCode } from "./switch-copy";

const switchSizes = ["sm", "md", "lg"] as const;
const switchTones = ["neutral", "primary", "info", "success", "warning", "danger"] as const;

export function Example(props: { locale?: Locales }) {
  const text = () => switchCopy[props.locale ?? "pt-BR"];

  return (
    <Field.Root>
      <Switch.Root name="notifications" defaultChecked>
        <Switch.Control />
        <Switch.Label>{text().notificationsLabel}</Switch.Label>
      </Switch.Root>
      <Field.Description>{text().notificationsDesc}</Field.Description>
    </Field.Root>
  );
}

function SwitchVariantsExample(props: { locale: Locales }) {
  const text = () => switchCopy[props.locale];

  return (
    <div class="grid gap-4">
      <Switch.Root variant="solid" defaultChecked>
        <Switch.Control />
        <Switch.Label>{text().solidLabel}</Switch.Label>
      </Switch.Root>
      <Switch.Root variant="outline" defaultChecked>
        <Switch.Control />
        <Switch.Label>{text().outlineLabel}</Switch.Label>
      </Switch.Root>
      <Switch.Root rounded={false} defaultChecked>
        <Switch.Control />
        <Switch.Label>{text().squareLabel}</Switch.Label>
      </Switch.Root>
      <Switch.Root labelPosition="start" defaultChecked>
        <Switch.Control />
        <Switch.Label>{text().labelStart}</Switch.Label>
      </Switch.Root>
    </div>
  );
}

function SwitchSizesTonesExample(props: { locale: Locales }) {
  const text = () => switchCopy[props.locale];

  return (
    <div class="grid gap-6">
      <div class="grid gap-2">
        <Text size="7" tone="muted" class="m-0">
          {text().sizesCaption}
        </Text>
        <div class="flex flex-wrap items-center gap-6">
          <For each={switchSizes}>
            {(size) => (
              <Switch.Root size={size} defaultChecked>
                <Switch.Control />
                <Switch.Label>{size}</Switch.Label>
              </Switch.Root>
            )}
          </For>
        </div>
      </div>

      <div class="grid gap-2">
        <Text size="7" tone="muted" class="m-0">
          {text().tonesCaption}
        </Text>
        <div class="flex flex-wrap items-center gap-5">
          <For each={switchTones}>
            {(tone) => (
              <Switch.Root tone={tone} defaultChecked>
                <Switch.Control />
                <Switch.Label>{tone}</Switch.Label>
              </Switch.Root>
            )}
          </For>
        </div>
      </div>

      <div class="grid gap-2">
        <Text size="7" tone="muted" class="m-0">
          {text().passiveCaption}
        </Text>
        <Switch.Root tone="success" passiveTone="danger">
          <Switch.Control />
          <Switch.Label>{text().passiveLabel}</Switch.Label>
        </Switch.Root>
      </div>
    </div>
  );
}

function SwitchControlledExample(props: { locale: Locales }) {
  const text = () => switchCopy[props.locale];
  const [enabled, setEnabled] = createSignal(true);

  return (
    <div class="grid gap-4">
      <Switch.Root
        name="auto-sync"
        tone="primary"
        checked={enabled()}
        onCheckedChange={(details) => setEnabled(details.checked)}
      >
        <Switch.Control>
          <Switch.Thumb>
            {enabled() ? (
              <Check class="size-3" aria-hidden="true" />
            ) : (
              <X class="size-3" aria-hidden="true" />
            )}
          </Switch.Thumb>
        </Switch.Control>
        <Switch.Label>{text().controlledLabel}</Switch.Label>
      </Switch.Root>

      <div class="flex flex-wrap items-center gap-3">
        <Button size="sm" variant="outline" onClick={() => setEnabled((value) => !value)}>
          {text().toggleButton}
        </Button>
        <Text role="status" size="7" tone="muted" class="m-0">
          {`${text().statusLabel}: ${enabled() ? text().statusOn : text().statusOff}`}
        </Text>
      </div>
    </div>
  );
}

function SwitchStatesExample(props: { locale: Locales }) {
  const text = () => switchCopy[props.locale];
  const [accepted, setAccepted] = createSignal(false);

  return (
    <div class="grid gap-5">
      <Field.Root required invalid={!accepted()}>
        <Switch.Root
          name="consent"
          checked={accepted()}
          onCheckedChange={(details) => setAccepted(details.checked)}
        >
          <Switch.Control />
          <Switch.Label>{text().consentLabel}</Switch.Label>
        </Switch.Root>
        <Field.ErrorText>{text().consentError}</Field.ErrorText>
      </Field.Root>

      <div class="grid gap-3">
        <Switch.Root valid defaultChecked>
          <Switch.Control />
          <Switch.Label>{text().validLabel}</Switch.Label>
        </Switch.Root>
        <Switch.Root readOnly defaultChecked>
          <Switch.Control />
          <Switch.Label>{text().readOnlyLabel}</Switch.Label>
        </Switch.Root>
        <div class="flex flex-wrap gap-6">
          <Switch.Root disabled defaultChecked>
            <Switch.Control />
            <Switch.Label>{text().disabledChecked}</Switch.Label>
          </Switch.Root>
          <Switch.Root disabled>
            <Switch.Control />
            <Switch.Label>{text().disabledUnchecked}</Switch.Label>
          </Switch.Root>
        </div>
      </div>
    </div>
  );
}

export const switchExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "variants-and-layout",
    title: { "pt-BR": "Variantes, formato e rótulo", en: "Variants, shape, and label" },
    description: {
      "pt-BR":
        'Alterne entre `variant="solid"` (padrão) e `variant="outline"`, use `rounded={false}` para cantos retos e `labelPosition="start"` para posicionar o rótulo antes do controle.',
      en: 'Switch between `variant="solid"` (default) and `variant="outline"`, set `rounded={false}` for square corners, and use `labelPosition="start"` to place the label before the track.',
    },
    code: switchVariantsCode,
    preview: SwitchVariantsExample,
  },
  {
    id: "sizes-and-tones",
    title: { "pt-BR": "Tamanhos, tons e tom passivo", en: "Sizes, tones, and passive tone" },
    description: {
      "pt-BR":
        "`size` (`sm`, `md`, `lg`) ajusta trilho, indicador e rótulo. `tone` estiliza o estado ligado e `passiveTone` define a cor do trilho quando desligado.",
      en: "`size` (`sm`, `md`, `lg`) scales the track, thumb, and label. `tone` styles the checked state while `passiveTone` sets the unchecked track color.",
    },
    code: switchSizesTonesCode,
    preview: SwitchSizesTonesExample,
  },
  {
    id: "controlled-and-thumb",
    title: {
      "pt-BR": "Estado controlado e ícone no indicador",
      en: "Controlled state and thumb icon",
    },
    description: {
      "pt-BR":
        "Controle o valor booleano com `checked` e `onCheckedChange` (`details.checked`). Passe `Switch.Thumb` dentro de `Switch.Control` para incluir ícones decorativos.",
      en: "Control the boolean value with `checked` and `onCheckedChange` (`details.checked`). Place `Switch.Thumb` inside `Switch.Control` to render decorative icons.",
    },
    code: switchControlledCode,
    preview: SwitchControlledExample,
  },
  {
    id: "states",
    title: { "pt-BR": "Validação e estados", en: "Validation and states" },
    description: {
      "pt-BR":
        "Use `Switch.Label` (em vez de `Field.Label`) dentro de `Field.Root` para conectar `Field.ErrorText` e `Field.Description`. `readOnly` mantém foco e envio no formulário bloqueando alterações.",
      en: "Use `Switch.Label` (instead of `Field.Label`) inside `Field.Root` to wire `Field.ErrorText` and `Field.Description`. `readOnly` stays focusable and submits while blocking edits.",
    },
    code: switchStatesCode,
    preview: SwitchStatesExample,
  },
];
