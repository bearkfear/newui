import { Button, Text } from "@egcs/newui";
import { Field, RadioGroup } from "@egcs/newui/forms";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-solid";
import { createSignal, For } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  radioGroupControlledCode,
  radioGroupCopy,
  radioGroupFieldCode,
  radioGroupLayoutCode,
  radioGroupSegmentedCode,
} from "./radio-group-copy";

export { radioGroupUsageCode } from "./radio-group-copy";

const radioSizes = ["sm", "md", "lg"] as const;
const radioTones = ["neutral", "primary", "info", "success", "warning", "danger"] as const;

export function Example(props: { locale?: Locales }) {
  const text = () => radioGroupCopy[props.locale ?? "pt-BR"];

  return (
    <RadioGroup.Root name="plan" defaultValue="personal">
      <RadioGroup.Label>{text().planLabel}</RadioGroup.Label>
      <RadioGroup.Item value="personal">
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>{text().personal}</RadioGroup.ItemText>
      </RadioGroup.Item>
      <RadioGroup.Item value="team">
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>{text().team}</RadioGroup.ItemText>
      </RadioGroup.Item>
      <RadioGroup.Item value="enterprise">
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>{text().enterprise}</RadioGroup.ItemText>
      </RadioGroup.Item>
    </RadioGroup.Root>
  );
}

function RadioGroupSegmentedExample(props: { locale: Locales }) {
  const text = () => radioGroupCopy[props.locale];

  return (
    <div class="grid gap-5">
      <div class="grid gap-2">
        <Text size="7" tone="muted" class="m-0">
          {text().billingCaption}
        </Text>
        <RadioGroup.Root
          aria-label={text().billingAriaLabel}
          variant="segmented"
          tone="primary"
          defaultValue="monthly"
        >
          <RadioGroup.Item value="monthly">
            <RadioGroup.ItemControl />
            <RadioGroup.ItemText>{text().monthly}</RadioGroup.ItemText>
          </RadioGroup.Item>
          <RadioGroup.Item value="quarterly">
            <RadioGroup.ItemControl />
            <RadioGroup.ItemText>{text().quarterly}</RadioGroup.ItemText>
          </RadioGroup.Item>
          <RadioGroup.Item value="yearly">
            <RadioGroup.ItemControl />
            <RadioGroup.ItemText>{text().yearly}</RadioGroup.ItemText>
          </RadioGroup.Item>
        </RadioGroup.Root>
      </div>

      <div class="grid gap-2">
        <Text size="7" tone="muted" class="m-0">
          {text().alignCaption}
        </Text>
        <RadioGroup.Root
          aria-label={text().alignAriaLabel}
          variant="segmented"
          size="sm"
          defaultValue="left"
        >
          <RadioGroup.Item value="left" aria-label={text().alignLeft}>
            <RadioGroup.ItemControl />
            <AlignLeft class="size-4" aria-hidden="true" />
            <RadioGroup.ItemText class="sr-only">{text().alignLeft}</RadioGroup.ItemText>
          </RadioGroup.Item>
          <RadioGroup.Item value="center" aria-label={text().alignCenter}>
            <RadioGroup.ItemControl />
            <AlignCenter class="size-4" aria-hidden="true" />
            <RadioGroup.ItemText class="sr-only">{text().alignCenter}</RadioGroup.ItemText>
          </RadioGroup.Item>
          <RadioGroup.Item value="right" aria-label={text().alignRight}>
            <RadioGroup.ItemControl />
            <AlignRight class="size-4" aria-hidden="true" />
            <RadioGroup.ItemText class="sr-only">{text().alignRight}</RadioGroup.ItemText>
          </RadioGroup.Item>
        </RadioGroup.Root>
      </div>
    </div>
  );
}

function RadioGroupLayoutExample(props: { locale: Locales }) {
  const text = () => radioGroupCopy[props.locale];

  return (
    <div class="grid gap-6">
      <RadioGroup.Root orientation="horizontal" defaultValue="weekly">
        <RadioGroup.Label>{text().orientationLabel}</RadioGroup.Label>
        <RadioGroup.Item value="daily">
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{text().daily}</RadioGroup.ItemText>
        </RadioGroup.Item>
        <RadioGroup.Item value="weekly">
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{text().weekly}</RadioGroup.ItemText>
        </RadioGroup.Item>
        <RadioGroup.Item value="biweekly">
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{text().biweekly}</RadioGroup.ItemText>
        </RadioGroup.Item>
        <RadioGroup.Item value="monthly">
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{text().monthlyDigest}</RadioGroup.ItemText>
        </RadioGroup.Item>
      </RadioGroup.Root>

      <div class="grid gap-2">
        <Text size="7" tone="muted" class="m-0">
          {text().sizesCaption}
        </Text>
        <div class="flex flex-wrap items-center gap-6">
          <For each={radioSizes}>
            {(size) => (
              <RadioGroup.Root
                aria-label={`size ${size}`}
                orientation="horizontal"
                size={size}
                defaultValue={size}
              >
                <RadioGroup.Item value={size}>
                  <RadioGroup.ItemControl />
                  <RadioGroup.ItemText>{size}</RadioGroup.ItemText>
                </RadioGroup.Item>
              </RadioGroup.Root>
            )}
          </For>
        </div>
      </div>

      <div class="grid gap-2">
        <Text size="7" tone="muted" class="m-0">
          {text().tonesCaption}
        </Text>
        <div class="flex flex-wrap items-center gap-5">
          <For each={radioTones}>
            {(tone) => (
              <RadioGroup.Root
                aria-label={`tone ${tone}`}
                orientation="horizontal"
                tone={tone}
                defaultValue={tone}
              >
                <RadioGroup.Item value={tone}>
                  <RadioGroup.ItemControl />
                  <RadioGroup.ItemText>{tone}</RadioGroup.ItemText>
                </RadioGroup.Item>
              </RadioGroup.Root>
            )}
          </For>
        </div>
      </div>
    </div>
  );
}

function RadioGroupControlledExample(props: { locale: Locales }) {
  const text = () => radioGroupCopy[props.locale];
  const [priority, setPriority] = createSignal<string | null>("medium");

  return (
    <div class="grid gap-4">
      <RadioGroup.Root
        name="priority"
        orientation="horizontal"
        value={priority()}
        onValueChange={(details) => setPriority(details.value)}
      >
        <RadioGroup.Label>{text().priorityLabel}</RadioGroup.Label>
        <RadioGroup.Item value="low">
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{text().low}</RadioGroup.ItemText>
        </RadioGroup.Item>
        <RadioGroup.Item value="medium">
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{text().medium}</RadioGroup.ItemText>
        </RadioGroup.Item>
        <RadioGroup.Item value="high">
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{text().high}</RadioGroup.ItemText>
        </RadioGroup.Item>
      </RadioGroup.Root>

      <div class="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setPriority("high")}>
          {text().selectHigh}
        </Button>
        <Button size="sm" variant="outline" onClick={() => setPriority(null)}>
          {text().clearSelection}
        </Button>
      </div>

      <Text role="status" size="7" tone="muted" class="m-0">
        {`${text().currentValue}: ${priority() ?? text().noSelection}`}
      </Text>
    </div>
  );
}

function RadioGroupFieldExample(props: { locale: Locales }) {
  const text = () => radioGroupCopy[props.locale];
  const [delivery, setDelivery] = createSignal<string | null>("standard");

  return (
    <div class="grid gap-6">
      <div class="grid gap-3">
        <Field.Root required invalid={delivery() === null}>
          <Field.Label asChild={(labelProps) => <span {...labelProps()} />}>
            {text().deliveryLabel}
          </Field.Label>
          <RadioGroup.Root
            name="delivery"
            value={delivery()}
            onValueChange={(details) => setDelivery(details.value)}
          >
            <RadioGroup.Item value="standard">
              <RadioGroup.ItemControl />
              <RadioGroup.ItemText>{text().standard}</RadioGroup.ItemText>
            </RadioGroup.Item>
            <RadioGroup.Item value="express">
              <RadioGroup.ItemControl />
              <RadioGroup.ItemText>{text().express}</RadioGroup.ItemText>
            </RadioGroup.Item>
            <RadioGroup.Item value="same-day" disabled>
              <RadioGroup.ItemControl />
              <RadioGroup.ItemText>{text().sameDay}</RadioGroup.ItemText>
            </RadioGroup.Item>
          </RadioGroup.Root>
          <Field.Description>{text().deliveryDesc}</Field.Description>
          <Field.ErrorText>{text().deliveryError}</Field.ErrorText>
        </Field.Root>

        <div>
          <Button size="sm" variant="outline" onClick={() => setDelivery(null)}>
            {text().clearDelivery}
          </Button>
        </div>
      </div>

      <div class="flex flex-wrap gap-8">
        <RadioGroup.Root valid defaultValue="confirmed">
          <RadioGroup.Label>{text().validLabel}</RadioGroup.Label>
          <RadioGroup.Item value="confirmed">
            <RadioGroup.ItemControl />
            <RadioGroup.ItemText>{text().validOptionA}</RadioGroup.ItemText>
          </RadioGroup.Item>
          <RadioGroup.Item value="later">
            <RadioGroup.ItemControl />
            <RadioGroup.ItemText>{text().validOptionB}</RadioGroup.ItemText>
          </RadioGroup.Item>
        </RadioGroup.Root>

        <RadioGroup.Root disabled defaultValue="standard">
          <RadioGroup.Label>{text().disabledLabel}</RadioGroup.Label>
          <RadioGroup.Item value="standard">
            <RadioGroup.ItemControl />
            <RadioGroup.ItemText>{text().standard}</RadioGroup.ItemText>
          </RadioGroup.Item>
          <RadioGroup.Item value="express">
            <RadioGroup.ItemControl />
            <RadioGroup.ItemText>{text().express}</RadioGroup.ItemText>
          </RadioGroup.Item>
        </RadioGroup.Root>
      </div>

      <RadioGroup.Root readOnly orientation="horizontal" defaultValue="standard">
        <RadioGroup.Label>{text().readOnlyLabel}</RadioGroup.Label>
        <RadioGroup.Item value="standard">
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{text().standard}</RadioGroup.ItemText>
        </RadioGroup.Item>
        <RadioGroup.Item value="express">
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{text().express}</RadioGroup.ItemText>
        </RadioGroup.Item>
      </RadioGroup.Root>
    </div>
  );
}

export const radioGroupExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "segmented",
    title: { "pt-BR": "Variante segmentada", en: "Segmented variant" },
    description: {
      "pt-BR":
        'Use `variant="segmented"` para opções mutuamente exclusivas em uma única barra conectada. Informe `aria-label` no `Root` (ou envolva em `Field.Root`) e, em controles apenas com ícones, mantenha o nome acessível em `RadioGroup.ItemText` com `sr-only`.',
      en: 'Use `variant="segmented"` for mutually exclusive settings in one connected bar. Pass `aria-label` on `Root` (or wrap in `Field.Root`), and for icon-only controls keep the accessible name in `RadioGroup.ItemText` with `sr-only`.',
    },
    code: radioGroupSegmentedCode,
    preview: RadioGroupSegmentedExample,
  },
  {
    id: "layout-and-tones",
    title: { "pt-BR": "Orientação, tamanhos e tons", en: "Orientation, sizes, and tones" },
    description: {
      "pt-BR":
        'Use `orientation="horizontal"` para dispor as opções em linha com quebra automática. `size` (`sm`, `md`, `lg`) e `tone` definidos no `Root` aplicam-se a todos os itens.',
      en: 'Use `orientation="horizontal"` to lay out options inline with wrapping. `size` (`sm`, `md`, `lg`) and `tone` set on `Root` apply to every item.',
    },
    code: radioGroupLayoutCode,
    preview: RadioGroupLayoutExample,
  },
  {
    id: "controlled",
    title: { "pt-BR": "Valor controlado e limpeza", en: "Controlled value and clearing" },
    description: {
      "pt-BR":
        "Controle a escolha com `value` (`string | null`) e `onValueChange` (`details.value`). Definir `value` como `null` limpa a seleção controlada.",
      en: "Control selection with `value` (`string | null`) and `onValueChange` (`details.value`). Setting `value` to `null` clears the controlled selection.",
    },
    code: radioGroupControlledCode,
    preview: RadioGroupControlledExample,
  },
  {
    id: "field-and-states",
    title: { "pt-BR": "Field, validação e estados", en: "Field, validation, and states" },
    description: {
      "pt-BR":
        "Dentro de `Field.Root`, renderize `Field.Label` como `span` via `asChild` e omita `RadioGroup.Label`. Itens individuais aceitam `disabled`, e o grupo suporta `valid`, `invalid`, `disabled` e `readOnly` (que mantém foco e envio no formulário, bloqueando alterações).",
      en: "Inside `Field.Root`, render `Field.Label` as a `span` via `asChild` and omit `RadioGroup.Label`. Individual items accept `disabled`, and the group supports `valid`, `invalid`, `disabled`, and `readOnly` (which keeps focus and native submission while blocking changes).",
    },
    code: radioGroupFieldCode,
    preview: RadioGroupFieldExample,
  },
];
