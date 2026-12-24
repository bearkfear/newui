import { lazy } from "solid-js";
import { componentSummaries } from "../../../../i18n/component-summaries";
import type { ComponentDocumentation } from "../reference-types";
import { Example as FieldExample, fieldExamples, fieldUsageCode } from "./field";
import { Example as InputExample, inputExamples, inputUsageCode } from "./input";
import {
  Example as InputGroupExample,
  inputGroupExamples,
  inputGroupUsageCode,
} from "./input-group";
import {
  Example as MaskedInputExample,
  maskedInputExamples,
  maskedInputUsageCode,
} from "./masked-input";
import {
  richTextEditorControlledCode,
  richTextEditorFormCode,
  richTextEditorStatesCode,
  richTextEditorToolbarCode,
  richTextEditorUsageCode,
} from "./rich-text-editor-copy";
import { Example as TextareaExample } from "./textarea";
import textareaCode from "./textarea.tsx?raw";

const RichTextEditorExample = lazy(() =>
  import("./rich-text-editor").then((module) => ({ default: module.Example })),
);
const RichTextToolbarExample = lazy(() =>
  import("./rich-text-editor").then((module) => ({ default: module.RichTextToolbarExample })),
);
const RichTextControlledExample = lazy(() =>
  import("./rich-text-editor").then((module) => ({ default: module.RichTextControlledExample })),
);
const RichTextFormExample = lazy(() =>
  import("./rich-text-editor").then((module) => ({ default: module.RichTextFormExample })),
);
const RichTextStatesExample = lazy(() =>
  import("./rich-text-editor").then((module) => ({ default: module.RichTextStatesExample })),
);

export const docs = {
  Field: {
    summary: componentSummaries.Field,
    usage: {
      "pt-BR":
        "Field propaga estados como required, invalid e valid ao controle e exibe apenas uma mensagem por vez. Complete o domínio do e-mail para ver `ErrorText` dar lugar a `SuccessText`, ou limpe o campo para ver `Description`.",
      en: "Field passes states such as required, invalid, and valid to its control and shows one message at a time. Complete the email domain to see `ErrorText` switch to `SuccessText`, or clear the field to see `Description`.",
    },
    rows: [
      ["id", "string", "auto-generated"],
      ["orientation", "vertical | horizontal", "vertical"],
      ["required", "boolean", "false"],
      ["invalid", "boolean", "false"],
      ["valid", "boolean", "false"],
      ["disabled", "boolean", "false"],
      ["readOnly", "boolean", "false"],
      ["loading", "boolean", "false"],
      ["size / tone / rounded", "text-control visual options", "md / neutral / false"],
      ["fallback (RequiredIndicator)", "JSX.Element", "—"],
    ],
    code: fieldUsageCode,
    preview: FieldExample,
    examples: fieldExamples,
  },
  Input: {
    summary: componentSummaries.Input,
    usage: {
      "pt-BR":
        "Escolha o type e autocomplete de acordo com o dado esperado. Field conecta o rótulo e a descrição, e o navegador aplica a validação nativa de e-mail.",
      en: "Choose the type and autocomplete value for the expected data. Field associates the label and description, and the browser handles native email validation.",
    },
    rows: [
      ["type", "text | email | password | search | tel | url", "text"],
      ["size", "sm | md | lg", "md"],
      ["tone", "neutral | primary | info | success | warning | danger", "neutral"],
      ["rounded", "boolean", "false"],
      ["htmlSize", "number", "—"],
      ["value / defaultValue", "string", "—"],
      ["onInput", "native input handler", "—"],
      ["valid / invalid / loading", "boolean", "false"],
      ["disabled / readOnly", "boolean", "false"],
    ],
    code: inputUsageCode,
    preview: InputExample,
    examples: inputExamples,
  },
  InputGroup: {
    summary: componentSummaries.InputGroup,
    usage: {
      "pt-BR":
        "Coloque ícones decorativos em Icon e botões em Action. No modo padrão o botão interno acompanha a curvatura do campo; use `attached` para unir o botão à borda da entrada.",
      en: "Put decorative icons in Icon and buttons in Action. In default mode the inner button follows the field's outer curve; use `attached` to join the button flush to the input border.",
    },
    rows: [
      ["attached", "boolean", "false"],
      ["size", "sm | md | lg", "md"],
      ["tone", "neutral | primary | info | success | warning | danger", "neutral"],
      ["rounded", "boolean", "false"],
      ["valid / invalid / loading", "boolean", "false"],
      ["disabled / readOnly", "boolean", "false"],
      ["placement (Icon / Addon)", "start | end", "start"],
      ["placement (Action)", "start | end", "end"],
      ["label (Loading)", "string", '"Checking…"'],
    ],
    code: inputGroupUsageCode,
    preview: InputGroupExample,
    examples: inputGroupExamples,
  },
  MaskedInput: {
    summary: componentSummaries.MaskedInput,
    usage: {
      "pt-BR":
        'O caractere `#` aceita um dígito e o hífen é literal. Passe a sequência inicial sem hífen. `submitValue="raw"` envia somente os dígitos.',
      en: 'The `#` character accepts one digit and the hyphen is literal. Pass the initial sequence without the hyphen. `submitValue="raw"` submits only the digits.',
    },
    rows: [
      ["mask", "string | readonly string[]", "required"],
      ["tokens", "InputMaskTokens", "built-in (#, X, S, A, a)"],
      ["value / defaultValue", "raw string", "—"],
      ["onValueChange", "(details: InputMaskValueDetails) => void", "—"],
      ["type", "text | tel", "text"],
      ["submitValue", "formatted | raw", "formatted"],
      ["size / tone / rounded", "text-control visual options", "md / neutral / false"],
      ["valid / invalid / loading", "boolean", "false"],
      ["disabled / readOnly", "boolean", "false"],
    ],
    code: maskedInputUsageCode,
    preview: MaskedInputExample,
    examples: maskedInputExamples,
  },
  RichTextEditor: {
    summary: componentSummaries.RichTextEditor,
    usage: {
      "pt-BR":
        "Monte `Content` para renderizar o editor. Componha `Toolbar` com as ações necessárias (ou omita seus filhos para usar a barra padrão) e use `CharacterCount` para exibir o total de caracteres. Salve o documento JSON de `onValueChange` como representação canônica.",
      en: "Mount `Content` to render the editor. Compose `Toolbar` with the actions you need (or omit its children for the default toolbar) and use `CharacterCount` to display the total. Persist the JSON document from `onValueChange` as the canonical representation.",
    },
    rows: [
      ["value / defaultValue", "RichTextDocument (JSON)", "empty document"],
      ["onValueChange", "(details: RichTextValueDetails) => void", "—"],
      ["placeholder", "string", "—"],
      ["maxCharacters", "number", "—"],
      ["submitValue", "json | html | text", "json"],
      ["imagePaste", '"embedded" | (file: File) => Promise<string>', "disabled"],
      ["onImagePasteError", "(error: unknown, file: File) => void", "—"],
      ["size / tone / rounded", "text-control visual options", "md / neutral / false"],
      ["valid / invalid / loading", "boolean", "false"],
      ["disabled / readOnly / required", "boolean", "false"],
      ["name / form", "string", "—"],
    ],
    code: richTextEditorUsageCode,
    preview: RichTextEditorExample,
    examples: [
      {
        id: "default-toolbar",
        title: { "pt-BR": "Barra de ferramentas padrão", en: "Default toolbar" },
        description: {
          "pt-BR":
            "Renderize `<RichTextEditor.Toolbar />` sem filhos para expor o conjunto padrão de formatação em linha, títulos (`h2`, `h3`), listas, citação, bloco de código, separador e desfazer/refazer.",
          en: "Render `<RichTextEditor.Toolbar />` without children to expose the default set of inline marks, headings (`h2`, `h3`), lists, blockquote, code block, horizontal rule, and undo/redo.",
        },
        code: richTextEditorToolbarCode,
        preview: RichTextToolbarExample,
      },
      {
        id: "controlled",
        title: { "pt-BR": "Valor controlado e saída", en: "Controlled value and output" },
        description: {
          "pt-BR":
            "Controle o documento com `value` e `onValueChange`. Cada alteração emite o JSON canônico (`value`), além de `html` normalizado, `text` puro e o indicador booleano `empty`.",
          en: "Control the document with `value` and `onValueChange`. Each change emits canonical JSON (`value`) along with normalized `html`, plain `text`, and the boolean `empty` flag.",
        },
        code: richTextEditorControlledCode,
        preview: RichTextControlledExample,
      },
      {
        id: "form-submit",
        title: { "pt-BR": "Envio em formulário e validação", en: "Form submission and validation" },
        description: {
          "pt-BR":
            "Com `name`, o editor inclui um campo oculto controlado por `submitValue` (`json`, `html` ou `text`). Como não há validação nativa de conteúdo rico, use `details.empty` junto com `Field.Root` para validar o envio.",
          en: "With `name`, the editor includes a hidden form field controlled by `submitValue` (`json`, `html`, or `text`). Because rich text has no native constraint validation, combine `details.empty` with `Field.Root` to validate submission.",
        },
        code: richTextEditorFormCode,
        preview: RichTextFormExample,
      },
      {
        id: "states",
        title: { "pt-BR": "Tamanhos e estados", en: "Sizes and states" },
        description: {
          "pt-BR":
            "O editor compartilha `size`, `valid`, `invalid`, `readOnly` e `disabled` com `Field.Root`. Em `readOnly`, o conteúdo continua selecionável sem permitir edição.",
          en: "The editor shares `size`, `valid`, `invalid`, `readOnly`, and `disabled` with `Field.Root`. In `readOnly`, content stays selectable while editing is blocked.",
        },
        code: richTextEditorStatesCode,
        preview: RichTextStatesExample,
      },
    ],
  },
  Textarea: {
    summary: componentSummaries.Textarea,
    usage: {
      "pt-BR":
        "Use `rows` para definir a altura inicial e `maxlength` para limitar o comprimento. O evento nativo onInput atualiza o contador neste exemplo.",
      en: "Set the initial height with `rows` and cap the length with `maxlength`. The native onInput event updates the counter in this example.",
    },
    rows: [
      ["rows", "number", "4"],
      ["resize", "vertical | horizontal | both | none", "vertical"],
      ["autoresize", "boolean", "false"],
      ["maxlength", "number", "—"],
      ["value / defaultValue", "string", "—"],
    ],
    code: textareaCode,
    preview: TextareaExample,
  },
} satisfies Record<string, ComponentDocumentation>;
