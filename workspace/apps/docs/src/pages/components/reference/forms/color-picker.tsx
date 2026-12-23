import { Button, Text } from "@egcs/newui";
import { type Color, ColorPicker, Field, parseColor } from "@egcs/newui/forms";
import { createSignal, For } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  colorPickerControlledCode,
  colorPickerCopy,
  colorPickerSizesCode,
  colorPickerStatesCode,
  colorPickerSwatchesCode,
  presetSwatches,
} from "./color-picker-copy";

export { colorPickerUsageCode } from "./color-picker-copy";

export function Example(props: { locale: Locales }) {
  const text = () => colorPickerCopy[props.locale];

  return (
    <Field.Root style={{ width: "min(100%, 22rem)" }}>
      <Field.Label>{text().accentLabel}</Field.Label>
      <ColorPicker.Root name="accent" defaultValue={parseColor("#0090ff")}>
        <ColorPicker.Trigger />
        <ColorPicker.Content hueLabel={text().hueLabel} />
      </ColorPicker.Root>
      <Field.Description>{text().accentDesc}</Field.Description>
    </Field.Root>
  );
}

function ColorPickerSwatchesExample(props: { locale: Locales }) {
  const text = () => colorPickerCopy[props.locale];

  return (
    <Field.Root style={{ width: "min(100%, 22rem)" }}>
      <Field.Label>{text().brandLabel}</Field.Label>
      <ColorPicker.Root name="brand" defaultValue={parseColor("#0090ffcc")}>
        <ColorPicker.Trigger />
        <ColorPicker.Content alpha hueLabel={text().hueLabel} alphaLabel={text().alphaLabel}>
          <ColorPicker.SwatchGroup>
            <For each={presetSwatches}>{(hex) => <ColorPicker.SwatchTrigger value={hex} />}</For>
          </ColorPicker.SwatchGroup>
        </ColorPicker.Content>
      </ColorPicker.Root>
      <Field.Description>{text().brandDesc}</Field.Description>
    </Field.Root>
  );
}

function ColorPickerControlledExample(props: { locale: Locales }) {
  const text = () => colorPickerCopy[props.locale];
  const initialColor = parseColor("#8e4ec6");
  const [color, setColor] = createSignal<Color>(initialColor);

  return (
    <div class="grid gap-4" style={{ width: "min(100%, 26rem)" }}>
      <div class="flex flex-wrap items-end gap-3">
        <Field.Root style={{ flex: "1 1 14rem" }}>
          <Field.Label>{text().controlledLabel}</Field.Label>
          <ColorPicker.Root value={color()} onValueChange={(details) => setColor(details.value)}>
            <ColorPicker.Trigger />
            <ColorPicker.Content alpha hueLabel={text().hueLabel} alphaLabel={text().alphaLabel} />
          </ColorPicker.Root>
        </Field.Root>
        <Button variant="outline" size="md" onClick={() => setColor(initialColor)}>
          {text().reset}
        </Button>
      </div>
      <div
        class="flex items-center gap-3 rounded-lg border p-3"
        style={{ "border-color": "var(--nui-border)" }}
      >
        <span
          aria-hidden="true"
          class="size-10 shrink-0 rounded-md border"
          style={{
            background: color().toString("css"),
            "border-color": "var(--nui-border)",
          }}
        />
        <div class="grid min-w-0 gap-0.5">
          <Text size="6" class="m-0 font-medium">
            {text().previewTitle}
          </Text>
          <Text role="status" size="7" tone="muted" class="m-0 font-mono">
            {`${color().toString(color().getChannelValue("alpha") < 1 ? "hexa" : "hex")} · ${color().toString("rgba")}`}
          </Text>
        </div>
      </div>
    </div>
  );
}

function ColorPickerSizesExample(props: { locale: Locales }) {
  const text = () => colorPickerCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 36rem)" }}>
      <Field.Root>
        <Field.Label>{text().sizeSm}</Field.Label>
        <ColorPicker.Root size="sm" defaultValue={parseColor("#0090ff")}>
          <ColorPicker.Trigger />
          <ColorPicker.Content hueLabel={text().hueLabel} />
        </ColorPicker.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().sizeMd}</Field.Label>
        <ColorPicker.Root size="md" defaultValue={parseColor("#30a46c")}>
          <ColorPicker.Trigger />
          <ColorPicker.Content hueLabel={text().hueLabel} />
        </ColorPicker.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().sizeLg}</Field.Label>
        <ColorPicker.Root size="lg" defaultValue={parseColor("#8e4ec6")}>
          <ColorPicker.Trigger />
          <ColorPicker.Content hueLabel={text().hueLabel} />
        </ColorPicker.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().roundedLabel}</Field.Label>
        <ColorPicker.Root rounded tone="primary" defaultValue={parseColor("#f76b15")}>
          <ColorPicker.Trigger />
          <ColorPicker.Content hueLabel={text().hueLabel} />
        </ColorPicker.Root>
      </Field.Root>
    </div>
  );
}

function ColorPickerStatesExample(props: { locale: Locales }) {
  const text = () => colorPickerCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 36rem)" }}>
      <Field.Root valid>
        <Field.Label>{text().validLabel}</Field.Label>
        <ColorPicker.Root defaultValue={parseColor("#30a46c")}>
          <ColorPicker.Trigger />
          <ColorPicker.Content hueLabel={text().hueLabel} />
        </ColorPicker.Root>
        <Field.SuccessText>{text().validHint}</Field.SuccessText>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>{text().invalidLabel}</Field.Label>
        <ColorPicker.Root defaultValue={parseColor("#e5484d")}>
          <ColorPicker.Trigger />
          <ColorPicker.Content hueLabel={text().hueLabel} />
        </ColorPicker.Root>
        <Field.ErrorText>{text().invalidError}</Field.ErrorText>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>{text().disabledLabel}</Field.Label>
        <ColorPicker.Root defaultValue={parseColor("#6e6e73")}>
          <ColorPicker.Trigger />
          <ColorPicker.Content hueLabel={text().hueLabel} />
        </ColorPicker.Root>
      </Field.Root>
      <Field.Root readOnly>
        <Field.Label>{text().readOnlyLabel}</Field.Label>
        <ColorPicker.Root defaultValue={parseColor("#0090ff")}>
          <ColorPicker.Trigger />
          <ColorPicker.Content hueLabel={text().hueLabel} />
        </ColorPicker.Root>
      </Field.Root>
    </div>
  );
}

export const colorPickerExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "swatches-and-alpha",
    title: { "pt-BR": "Opacidade e amostras", en: "Opacity and swatches" },
    description: {
      "pt-BR":
        "Ative `alpha` em `ColorPicker.Content` para exibir o controle de transparência (o gatilho troca automaticamente para `#RRGGBBAA` quando a opacidade é menor que 100%) e componha `SwatchGroup` com `SwatchTrigger` para cores prontas.",
      en: "Enable `alpha` on `ColorPicker.Content` to show the opacity slider (the trigger switches to `#RRGGBBAA` automatically when opacity is below 100%) and compose `SwatchGroup` with `SwatchTrigger` for preset colors.",
    },
    code: colorPickerSwatchesCode,
    preview: ColorPickerSwatchesExample,
  },
  {
    id: "controlled",
    title: { "pt-BR": "Estado controlado", en: "Controlled state" },
    description: {
      "pt-BR":
        'Controle o objeto `Color` com `value` e `onValueChange`. Use `toString("css")`, `toString("hex")` ou `toString("rgba")` para aplicar e exibir a cor escolhida em tempo real.',
      en: 'Control the `Color` object with `value` and `onValueChange`. Use `toString("css")`, `toString("hex")`, or `toString("rgba")` to apply and display the selected color live.',
    },
    code: colorPickerControlledCode,
    preview: ColorPickerControlledExample,
  },
  {
    id: "sizes-and-tones",
    title: { "pt-BR": "Tamanhos, arredondamento e tons", en: "Sizes, shape, and tones" },
    description: {
      "pt-BR":
        "O gatilho compartilha as opções visuais dos controles de texto: `size` (`sm`, `md`, `lg`), `rounded` em formato pílula e `tone` semântico.",
      en: "The trigger shares text-control visual options: `size` (`sm`, `md`, `lg`), pill `rounded` shape, and semantic `tone`.",
    },
    code: colorPickerSizesCode,
    preview: ColorPickerSizesExample,
  },
  {
    id: "states-and-validation",
    title: { "pt-BR": "Estados e validação", en: "States and validation" },
    description: {
      "pt-BR":
        "`ColorPicker.Root` herda `valid`, `invalid`, `disabled`, `readOnly` e `required` de `Field.Root`, conectando rótulo, sucesso e erro automaticamente.",
      en: "`ColorPicker.Root` inherits `valid`, `invalid`, `disabled`, `readOnly`, and `required` from `Field.Root`, wiring label, success, and error text automatically.",
    },
    code: colorPickerStatesCode,
    preview: ColorPickerStatesExample,
  },
];
