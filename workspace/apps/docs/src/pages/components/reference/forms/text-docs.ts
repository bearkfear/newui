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
import richTextEditorCode from "./rich-text-editor.tsx?raw";
import { Example as TextareaExample } from "./textarea";
import textareaCode from "./textarea.tsx?raw";

const RichTextEditorExample = lazy(() =>
  import("./rich-text-editor").then((module) => ({ default: module.Example })),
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
        "Monte Content para renderizar o editor. Componha Toolbar com as ações necessárias e use CharacterCount para exibir o total de caracteres. Salve o documento JSON de `onValueChange` como representação canônica.",
      en: "Mount Content to render the editor. Compose Toolbar with the actions you need and use CharacterCount to display the total. Persist the JSON document from `onValueChange` as the canonical representation.",
    },
    rows: [
      ["value / defaultValue", "RichTextDocument", "empty document"],
      ["onValueChange", "(details: RichTextValueDetails) => void", "—"],
      ["name", "string", "—"],
      ["submitValue", "json | html | text", "json"],
      ["maxCharacters", "number", "—"],
    ],
    code: richTextEditorCode,
    preview: RichTextEditorExample,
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
