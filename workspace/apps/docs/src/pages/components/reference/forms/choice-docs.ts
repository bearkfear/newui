import { componentSummaries } from "../../../../i18n/component-summaries";
import type { ComponentDocumentation } from "../reference-types";
import { Example as CheckboxExample, checkboxExamples, checkboxUsageCode } from "./checkbox";
import {
  Example as CheckboxGroupExample,
  checkboxGroupExamples,
  checkboxGroupUsageCode,
} from "./checkbox-group";
import {
  Example as ColorPickerExample,
  colorPickerExamples,
  colorPickerUsageCode,
} from "./color-picker";
import { Example as FileInputExample, fileInputExamples, fileInputUsageCode } from "./file-input";
import {
  Example as RadioGroupExample,
  radioGroupExamples,
  radioGroupUsageCode,
} from "./radio-group";
import { Example as SelectExample, selectExamples, selectUsageCode } from "./select";
import { Example as SwitchExample, switchExamples, switchUsageCode } from "./switch";

export const docs = {
  Checkbox: {
    summary: componentSummaries.Checkbox,
    usage: {
      "pt-BR":
        "Use `Checkbox.Label` para nomear o controle (em vez de duplicar `Field.Label`) e `Field.Description` para explicar a exigência. `Checkbox.Root` já inclui o input nativo oculto.",
      en: "Use `Checkbox.Label` to name the control (instead of also rendering `Field.Label`) and `Field.Description` to explain the requirement. `Checkbox.Root` includes the native hidden input automatically.",
    },
    rows: [
      ["checked", "boolean | indeterminate", "—"],
      ["defaultChecked", "boolean | indeterminate", "false"],
      ["onCheckedChange", "({ checked }) => void", "—"],
      ["size", "sm, md, lg", "md"],
      ["tone", "neutral, primary, info, success, warning, danger", "neutral"],
      ["valid / invalid", "boolean", "false"],
      ["disabled / readOnly", "boolean", "false"],
      ["required", "boolean", "false"],
      ["name / value / form", "string", "—"],
    ],
    code: checkboxUsageCode,
    preview: CheckboxExample,
    examples: checkboxExamples,
  },
  CheckboxGroup: {
    summary: componentSummaries.CheckboxGroup,
    usage: {
      "pt-BR":
        "Use um `value` único em cada `Checkbox.Root` e nomeie o grupo com `CheckboxGroup.Label` (ou `Field.Label` como `span` dentro de `Field.Root`).",
      en: "Give each `Checkbox.Root` a unique `value` and name the group with `CheckboxGroup.Label` (or `Field.Label` as a `span` inside `Field.Root`).",
    },
    rows: [
      ["value", "string[]", "—"],
      ["defaultValue", "string[]", "[]"],
      ["onValueChange", "(values: string[]) => void", "—"],
      ["maxSelectedValues", "number", "—"],
      ["orientation", "vertical, horizontal", "vertical"],
      ["size", "sm, md, lg", "md"],
      ["tone", "neutral, primary, info, success, warning, danger", "neutral"],
      ["valid / invalid", "boolean", "false"],
      ["disabled / readOnly", "boolean", "false"],
      ["name", "string", "—"],
    ],
    code: checkboxGroupUsageCode,
    preview: CheckboxGroupExample,
    examples: checkboxGroupExamples,
  },
  ColorPicker: {
    summary: componentSummaries.ColorPicker,
    usage: {
      "pt-BR":
        "Crie o valor inicial com `parseColor`. `ColorPicker.Root` já inclui o input oculto para formulários e conecta rótulo e descrição quando envolvido por `Field.Root`.",
      en: "Create the initial value with `parseColor`. `ColorPicker.Root` includes the hidden form input and wires label and description automatically inside `Field.Root`.",
    },
    rows: [
      ["value / defaultValue", "Color (parseColor)", "—"],
      ["onValueChange", "(details: ColorPickerValueChangeDetails) => void", "—"],
      ["size", "sm, md, lg", "md"],
      ["tone", "neutral, primary, info, success, warning, danger", "neutral"],
      ["rounded", "boolean", "false"],
      ["valid / invalid", "boolean", "false"],
      ["disabled / readOnly", "boolean", "false"],
      ["name", "string", "—"],
      ["alpha (Content)", "boolean", "false"],
      ["hexLabel / hueLabel / alphaLabel (Content)", "string", "Hex / Hue / Opacity"],
      ["SwatchGroup / SwatchTrigger", "preset color swatches", "—"],
    ],
    code: colorPickerUsageCode,
    preview: ColorPickerExample,
    examples: colorPickerExamples,
  },
  FileInput: {
    summary: componentSummaries.FileInput,
    usage: {
      "pt-BR":
        "Informe os tipos aceitos e use ValueText para mostrar a seleção. Arquivos selecionados chegam ao FormData como objetos File. Valide também no servidor ao enviar os dados.",
      en: "Specify the accepted types and use ValueText to show the selection. Selected files appear in FormData as File objects. Validate them on the server when submitting data.",
    },
    rows: [
      ["variant", "button | boxed | compact", "button"],
      ["accept", "string | MIME type map", "—"],
      ["multiple", "boolean", "false"],
      ["maxFiles", "number", "1 in single-file mode"],
      ["minFileSize / maxFileSize", "number (bytes)", "—"],
      ["acceptedFiles / defaultAcceptedFiles", "File[]", "—"],
      ["onFileChange", "(details) => void", "—"],
      ["onFileAccept / onFileReject", "(details) => void", "—"],
      ["size / tone / rounded", "text-control visual options", "md / neutral / false"],
      ["valid / invalid / loading / disabled / readOnly", "boolean", "false"],
      ["name", "string", "—"],
    ],
    code: fileInputUsageCode,
    preview: FileInputExample,
    examples: fileInputExamples,
  },
  RadioGroup: {
    summary: componentSummaries.RadioGroup,
    usage: {
      "pt-BR":
        'Cada `RadioGroup.Item` já inclui o input nativo de rádio e renderiza um `<label>` (não aninhe outros elementos interativos). Dentro de `Field.Root`, use `Field.Label` como `span` via `asChild` e omita `RadioGroup.Label`. Para controles compactos, use `variant="segmented"`.',
      en: 'Each `RadioGroup.Item` already includes its native radio input and renders a `<label>` (do not nest other interactive elements). Inside `Field.Root`, render `Field.Label` as a `span` via `asChild` and omit `RadioGroup.Label`. For compact settings, use `variant="segmented"`.',
    },
    rows: [
      ["value / defaultValue", "string | null", "null"],
      ["onValueChange", "(details: { value: string | null }) => void", "—"],
      ["variant", "default | segmented", "default"],
      ["orientation", "vertical | horizontal", "vertical"],
      ["size", "sm, md, lg", "md"],
      ["tone", "neutral, primary, info, success, warning, danger", "neutral"],
      ["valid / invalid", "boolean", "false"],
      ["disabled / readOnly", "boolean", "false"],
      ["required", "boolean", "false"],
      ["name / form", "string", "—"],
      ["disabled / invalid (Item)", "boolean", "false"],
    ],
    code: radioGroupUsageCode,
    preview: RadioGroupExample,
    examples: radioGroupExamples,
  },
  Select: {
    summary: componentSummaries.Select,
    usage: {
      "pt-BR":
        "Crie a coleção com `createListCollection` e valores únicos. O valor selecionado é sempre um vetor de strings, inclusive na seleção simples. Para incluir `Select.ClearTrigger`, envolva o gatilho e o botão em `Select.Control`.",
      en: "Create the collection with `createListCollection` and unique values. Selection is always an array of strings, including in single-select mode. To include `Select.ClearTrigger`, place it beside `Select.Trigger` inside `Select.Control`.",
    },
    rows: [
      ["collection", "ListCollection", "required"],
      ["value / defaultValue", "string[]", "[]"],
      ["onValueChange", "(details: SelectValueChangeDetails) => void", "—"],
      ["multiple", "boolean", "false"],
      ["closeOnSelect", "boolean", "true in single-select mode"],
      ["deselectable", "boolean", "false"],
      ["size / tone / rounded", "text-control visual options", "md / neutral / false"],
      ["valid / invalid / loading", "boolean", "false"],
      ["disabled / readOnly / required", "boolean", "false"],
      ["name / form", "string", "—"],
      ["mount (Content)", "HTMLElement", "document.body"],
    ],
    code: selectUsageCode,
    preview: SelectExample,
    examples: selectExamples,
  },
  Switch: {
    summary: componentSummaries.Switch,
    usage: {
      "pt-BR":
        "Mantenha o rótulo estável nos dois estados e use `Switch.Label` (sem duplicar `Field.Label`) dentro de `Field.Root`. Use `defaultChecked` para iniciar ligado ou `checked` com `onCheckedChange` para controle explícito.",
      en: "Keep the label stable across both states and use `Switch.Label` (without also rendering `Field.Label`) inside `Field.Root`. Use `defaultChecked` to start checked, or `checked` with `onCheckedChange` for controlled state.",
    },
    rows: [
      ["checked / defaultChecked", "boolean", "false"],
      ["onCheckedChange", "(details: { checked: boolean }) => void", "—"],
      ["variant", "solid | outline", "solid"],
      ["rounded", "boolean", "true"],
      ["labelPosition", "start | end", "end"],
      ["size", "sm, md, lg", "md"],
      ["tone", "neutral, primary, info, success, warning, danger", "neutral"],
      ["passiveTone", "neutral, primary, info, success, warning, danger", "neutral"],
      ["valid / invalid", "boolean", "false"],
      ["disabled / readOnly / required", "boolean", "false"],
      ["name / value / form", "string", "—"],
    ],
    code: switchUsageCode,
    preview: SwitchExample,
    examples: switchExamples,
  },
} satisfies Record<string, ComponentDocumentation>;
