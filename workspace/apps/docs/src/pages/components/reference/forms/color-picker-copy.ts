import type { Locales } from "../../../../i18n/i18n-types";

export const colorPickerCopy = {
  "pt-BR": {
    accentLabel: "Cor de destaque",
    accentDesc: "Abre o seletor visual com área de saturação, matiz e entrada hexadecimal.",
    hueLabel: "Matiz",
    alphaLabel: "Opacidade",
    brandLabel: "Cor da marca com transparência",
    brandDesc: "Escolha uma amostra pronta ou ajuste o controle de opacidade.",
    controlledLabel: "Cor do cartão",
    previewTitle: "Prévia aplicada",
    reset: "Restaurar",
    sizeSm: "Pequeno (sm)",
    sizeMd: "Médio (md)",
    sizeLg: "Grande (lg)",
    roundedLabel: "Arredondado (rounded)",
    validLabel: "Cor validada",
    validHint: "Contraste aprovado para uso em destaque.",
    invalidLabel: "Cor de fundo",
    invalidError: "Escolha uma cor com contraste suficiente.",
    disabledLabel: "Desabilitado",
    readOnlyLabel: "Somente leitura",
  },
  en: {
    accentLabel: "Accent color",
    accentDesc: "Opens the visual picker with saturation area, hue slider, and hex input.",
    hueLabel: "Hue",
    alphaLabel: "Opacity",
    brandLabel: "Brand color with transparency",
    brandDesc: "Pick a preset swatch or fine-tune the opacity slider.",
    controlledLabel: "Card color",
    previewTitle: "Live preview",
    reset: "Reset",
    sizeSm: "Small (sm)",
    sizeMd: "Medium (md)",
    sizeLg: "Large (lg)",
    roundedLabel: "Pill (rounded)",
    validLabel: "Validated color",
    validHint: "Contrast approved for accent use.",
    invalidLabel: "Background color",
    invalidError: "Choose a color with enough contrast.",
    disabledLabel: "Disabled",
    readOnlyLabel: "Read-only",
  },
} as const;

export const presetSwatches = [
  "#0090ff",
  "#30a46c",
  "#e5484d",
  "#f76b15",
  "#8e4ec6",
  "#0090ff80",
] as const;

export function colorPickerUsageCode(locale: Locales) {
  const text = colorPickerCopy[locale];
  return `import { ColorPicker, Field, parseColor } from "@egcs/newui/forms";

<Field.Root>
  <Field.Label>${text.accentLabel}</Field.Label>
  <ColorPicker.Root name="accent" defaultValue={parseColor("#0090ff")}>
    <ColorPicker.Trigger />
    <ColorPicker.Content hueLabel="${text.hueLabel}" />
  </ColorPicker.Root>
  <Field.Description>${text.accentDesc}</Field.Description>
</Field.Root>`;
}

export function colorPickerSwatchesCode(locale: Locales) {
  const text = colorPickerCopy[locale];
  return `const presets = ["#0090ff", "#30a46c", "#e5484d", "#f76b15", "#8e4ec6", "#0090ff80"];

<Field.Root>
  <Field.Label>${text.brandLabel}</Field.Label>
  <ColorPicker.Root name="brand" defaultValue={parseColor("#0090ffcc")}>
    <ColorPicker.Trigger />
    <ColorPicker.Content
      alpha
      hueLabel="${text.hueLabel}"
      alphaLabel="${text.alphaLabel}"
    >
      <ColorPicker.SwatchGroup>
        <For each={presets}>
          {(hex) => <ColorPicker.SwatchTrigger value={hex} />}
        </For>
      </ColorPicker.SwatchGroup>
    </ColorPicker.Content>
  </ColorPicker.Root>
  <Field.Description>${text.brandDesc}</Field.Description>
</Field.Root>`;
}

export function colorPickerControlledCode(locale: Locales) {
  const text = colorPickerCopy[locale];
  return `import { Button, Text } from "@egcs/newui";
import { type Color, ColorPicker, Field, parseColor } from "@egcs/newui/forms";
import { createSignal } from "solid-js";

const initial = parseColor("#8e4ec6");
const [color, setColor] = createSignal<Color>(initial);

<Field.Root>
  <Field.Label>${text.controlledLabel}</Field.Label>
  <ColorPicker.Root
    value={color()}
    onValueChange={(details) => setColor(details.value)}
  >
    <ColorPicker.Trigger />
    <ColorPicker.Content alpha hueLabel="${text.hueLabel}" alphaLabel="${text.alphaLabel}" />
  </ColorPicker.Root>
</Field.Root>
<div style={{ background: color().toString("css") }}>
  {color().toString("hex")} · {color().toString("rgba")}
</div>
<Button variant="outline" size="sm" onClick={() => setColor(initial)}>
  ${text.reset}
</Button>`;
}

export function colorPickerSizesCode(locale: Locales) {
  const text = colorPickerCopy[locale];
  return `<Field.Root>
  <Field.Label>${text.sizeSm}</Field.Label>
  <ColorPicker.Root size="sm" defaultValue={parseColor("#0090ff")}>
    <ColorPicker.Trigger />
    <ColorPicker.Content hueLabel="${text.hueLabel}" />
  </ColorPicker.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.sizeMd}</Field.Label>
  <ColorPicker.Root size="md" defaultValue={parseColor("#30a46c")}>
    <ColorPicker.Trigger />
    <ColorPicker.Content hueLabel="${text.hueLabel}" />
  </ColorPicker.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.sizeLg}</Field.Label>
  <ColorPicker.Root size="lg" defaultValue={parseColor("#8e4ec6")}>
    <ColorPicker.Trigger />
    <ColorPicker.Content hueLabel="${text.hueLabel}" />
  </ColorPicker.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.roundedLabel}</Field.Label>
  <ColorPicker.Root rounded tone="primary" defaultValue={parseColor("#f76b15")}>
    <ColorPicker.Trigger />
    <ColorPicker.Content hueLabel="${text.hueLabel}" />
  </ColorPicker.Root>
</Field.Root>`;
}

export function colorPickerStatesCode(locale: Locales) {
  const text = colorPickerCopy[locale];
  return `<Field.Root valid>
  <Field.Label>${text.validLabel}</Field.Label>
  <ColorPicker.Root defaultValue={parseColor("#30a46c")}>
    <ColorPicker.Trigger />
    <ColorPicker.Content hueLabel="${text.hueLabel}" />
  </ColorPicker.Root>
  <Field.SuccessText>${text.validHint}</Field.SuccessText>
</Field.Root>

<Field.Root invalid>
  <Field.Label>${text.invalidLabel}</Field.Label>
  <ColorPicker.Root defaultValue={parseColor("#e5484d")}>
    <ColorPicker.Trigger />
    <ColorPicker.Content hueLabel="${text.hueLabel}" />
  </ColorPicker.Root>
  <Field.ErrorText>${text.invalidError}</Field.ErrorText>
</Field.Root>

<Field.Root disabled>
  <Field.Label>${text.disabledLabel}</Field.Label>
  <ColorPicker.Root defaultValue={parseColor("#6e6e73")}>
    <ColorPicker.Trigger />
    <ColorPicker.Content hueLabel="${text.hueLabel}" />
  </ColorPicker.Root>
</Field.Root>

<Field.Root readOnly>
  <Field.Label>${text.readOnlyLabel}</Field.Label>
  <ColorPicker.Root defaultValue={parseColor("#0090ff")}>
    <ColorPicker.Trigger />
    <ColorPicker.Content hueLabel="${text.hueLabel}" />
  </ColorPicker.Root>
</Field.Root>`;
}
