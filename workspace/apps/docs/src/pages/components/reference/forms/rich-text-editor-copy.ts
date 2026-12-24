import type { Locales } from "../../../../i18n/i18n-types";

export const richTextEditorCopy = {
  "pt-BR": {
    notesLabel: "Notas do projeto",
    notesInitial: "A revisão está pronta.",
    toolbarAriaLabel: "Formatação",
    bold: "Negrito",
    italic: "Itálico",
    bulletList: "Lista com marcadores",
    articleLabel: "Artigo completo (barra padrão)",
    articleDesc:
      "Omitir filhos em RichTextEditor.Toolbar renderiza os controles padrão de marcação, blocos e histórico.",
    articleHeading: "Resumo da entrega",
    articleIntroStart: "Use ",
    articleIntroBold: "negrito",
    articleIntroMid: ", ",
    articleIntroCode: "código em linha",
    articleIntroEnd: " e listas para estruturar o texto.",
    articleBullet1: "JSON canônico para persistência",
    articleBullet2: "HTML normalizado e texto puro derivados",
    controlledLabel: "Descrição controlada",
    controlledPlaceholder: "Escreva uma descrição…",
    loadSample: "Carregar modelo",
    clearDoc: "Limpar documento",
    sampleHeading: "Atualização semanal",
    sampleText: "Todas as metas de desempenho foram atingidas.",
    emptyLabel: "Vazio",
    yes: "sim",
    no: "não",
    plainTextLabel: "Texto puro",
    htmlLabel: "HTML normalizado",
    formLabel: "Resumo para envio",
    formPlaceholder: "Descreva o motivo da solicitação…",
    formInitial: "Aprovação solicitada para o ambiente de homologação.",
    formError: "Preencha o resumo antes de enviar.",
    submitFormatAria: "Formato enviado no formulário",
    submitButton: "Enviar formulário",
    clearFormButton: "Limpar",
    submittedValueLabel: "FormData enviado",
    sizeSmLabel: "Tamanho sm",
    sizeSmPlaceholder: "Nota curta…",
    validLabel: "Válido",
    validText: "Conteúdo revisado e aprovado.",
    readOnlyLabel: "Somente leitura",
    readOnlyText: "O conteúdo permanece selecionável, sem permitir edição.",
    disabledLabel: "Desabilitado",
    disabledText: "Edição bloqueada neste estado.",
  },
  en: {
    notesLabel: "Project notes",
    notesInitial: "The review is ready.",
    toolbarAriaLabel: "Formatting",
    bold: "Bold",
    italic: "Italic",
    bulletList: "Bullet list",
    articleLabel: "Full article (default toolbar)",
    articleDesc:
      "Omitting children in RichTextEditor.Toolbar renders the default inline, block, and history controls.",
    articleHeading: "Release summary",
    articleIntroStart: "Use ",
    articleIntroBold: "bold",
    articleIntroMid: ", ",
    articleIntroCode: "inline code",
    articleIntroEnd: ", and lists to structure the document.",
    articleBullet1: "Canonical JSON for persistence",
    articleBullet2: "Derived normalized HTML and plain text",
    controlledLabel: "Controlled description",
    controlledPlaceholder: "Write a description…",
    loadSample: "Load sample",
    clearDoc: "Clear document",
    sampleHeading: "Weekly update",
    sampleText: "All performance targets have been met.",
    emptyLabel: "Empty",
    yes: "yes",
    no: "no",
    plainTextLabel: "Plain text",
    htmlLabel: "Normalized HTML",
    formLabel: "Submission summary",
    formPlaceholder: "Describe the reason for the request…",
    formInitial: "Approval requested for the staging environment.",
    formError: "Enter a summary before submitting.",
    submitFormatAria: "Form submission format",
    submitButton: "Submit form",
    clearFormButton: "Clear",
    submittedValueLabel: "Submitted FormData",
    sizeSmLabel: "Size sm",
    sizeSmPlaceholder: "Short note…",
    validLabel: "Valid",
    validText: "Content reviewed and approved.",
    readOnlyLabel: "Read-only",
    readOnlyText: "Content remains selectable while editing is blocked.",
    disabledLabel: "Disabled",
    disabledText: "Editing is disabled in this state.",
  },
} as const;

export function richTextEditorUsageCode(locale: Locales) {
  const text = richTextEditorCopy[locale];
  return `import { Field, RichTextEditor } from "@egcs/newui/forms";

<Field.Root>
  <Field.Label>${text.notesLabel}</Field.Label>
  <RichTextEditor.Root
    name="notes"
    maxCharacters={300}
    defaultValue={{
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [{ type: "text", text: "${text.notesInitial}" }],
        },
      ],
    }}
  >
    <RichTextEditor.Toolbar aria-label="${text.toolbarAriaLabel}">
      <RichTextEditor.Bold label="${text.bold}" />
      <RichTextEditor.Italic label="${text.italic}" />
      <RichTextEditor.BulletList label="${text.bulletList}" />
    </RichTextEditor.Toolbar>
    <RichTextEditor.Content />
    <RichTextEditor.CharacterCount />
  </RichTextEditor.Root>
</Field.Root>`;
}

export function richTextEditorToolbarCode(locale: Locales) {
  const text = richTextEditorCopy[locale];
  return `<Field.Root>
  <Field.Label>${text.articleLabel}</Field.Label>
  <RichTextEditor.Root defaultValue={initialDocument}>
    <RichTextEditor.Toolbar />
    <RichTextEditor.Content />
    <RichTextEditor.CharacterCount />
  </RichTextEditor.Root>
  <Field.Description>${text.articleDesc}</Field.Description>
</Field.Root>`;
}

export function richTextEditorControlledCode(locale: Locales) {
  const text = richTextEditorCopy[locale];
  return `import type { RichTextDocument } from "@egcs/newui/forms";

const emptyDoc: RichTextDocument = { type: "doc", content: [{ type: "paragraph" }] };
const [doc, setDoc] = createSignal<RichTextDocument>(sampleDoc);
const [html, setHtml] = createSignal("");
const [empty, setEmpty] = createSignal(false);

<RichTextEditor.Root
  value={doc()}
  placeholder="${text.controlledPlaceholder}"
  onValueChange={(details) => {
    setDoc(details.value);
    setHtml(details.html);
    setEmpty(details.empty);
  }}
>
  <RichTextEditor.Toolbar />
  <RichTextEditor.Content />
</RichTextEditor.Root>`;
}

export function richTextEditorFormCode(locale: Locales) {
  const text = richTextEditorCopy[locale];
  return `const [submitMode, setSubmitMode] = createSignal<"json" | "html" | "text">("json");
const [isEmpty, setIsEmpty] = createSignal(false);
const [submitted, setSubmitted] = createSignal(false);

<form
  onSubmit={(event) => {
    event.preventDefault();
    setSubmitted(true);
    if (isEmpty()) return;
    const data = new FormData(event.currentTarget);
    console.log(data.get("summary"));
  }}
>
  <Field.Root required invalid={submitted() && isEmpty()}>
    <Field.Label>${text.formLabel}</Field.Label>
    <RichTextEditor.Root
      name="summary"
      submitValue={submitMode()}
      defaultValue={initialDoc}
      onValueChange={(details) => setIsEmpty(details.empty)}
    >
      <RichTextEditor.Toolbar />
      <RichTextEditor.Content />
    </RichTextEditor.Root>
    <Field.ErrorText>${text.formError}</Field.ErrorText>
  </Field.Root>
  <Button type="submit">${text.submitButton}</Button>
</form>`;
}

export function richTextEditorStatesCode(locale: Locales) {
  const text = richTextEditorCopy[locale];
  return `<RichTextEditor.Root size="sm" placeholder="${text.sizeSmPlaceholder}">
  <RichTextEditor.Toolbar />
  <RichTextEditor.Content />
</RichTextEditor.Root>

<RichTextEditor.Root valid defaultValue={validDoc}>
  <RichTextEditor.Toolbar />
  <RichTextEditor.Content />
</RichTextEditor.Root>

<RichTextEditor.Root readOnly defaultValue={readOnlyDoc}>
  <RichTextEditor.Toolbar />
  <RichTextEditor.Content />
</RichTextEditor.Root>

<RichTextEditor.Root disabled defaultValue={disabledDoc}>
  <RichTextEditor.Toolbar />
  <RichTextEditor.Content />
</RichTextEditor.Root>`;
}
