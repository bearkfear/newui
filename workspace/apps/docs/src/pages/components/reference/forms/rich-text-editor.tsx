import { Button, Text } from "@egcs/newui";
import {
  Field,
  RadioGroup,
  type RichTextDocument,
  RichTextEditor,
  type RichTextSubmitValue,
} from "@egcs/newui/forms";
import { createSignal, Show } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import { richTextEditorCopy } from "./rich-text-editor-copy";

const emptyDocument: RichTextDocument = {
  type: "doc",
  content: [{ type: "paragraph" }],
};

function makeParagraphDoc(text: string): RichTextDocument {
  return {
    type: "doc",
    content: [{ type: "paragraph", content: [{ type: "text", text }] }],
  };
}

export function Example(props: { locale?: Locales }) {
  const text = () => richTextEditorCopy[props.locale ?? "pt-BR"];

  return (
    <Field.Root style={{ width: "100%" }}>
      <Field.Label>{text().notesLabel}</Field.Label>
      <RichTextEditor.Root
        name="notes"
        maxCharacters={300}
        defaultValue={makeParagraphDoc(text().notesInitial)}
      >
        <RichTextEditor.Toolbar aria-label={text().toolbarAriaLabel}>
          <RichTextEditor.Bold label={text().bold} />
          <RichTextEditor.Italic label={text().italic} />
          <RichTextEditor.BulletList label={text().bulletList} />
        </RichTextEditor.Toolbar>
        <RichTextEditor.Content />
        <RichTextEditor.CharacterCount />
      </RichTextEditor.Root>
    </Field.Root>
  );
}

export function RichTextToolbarExample(props: { locale?: Locales }) {
  const text = () => richTextEditorCopy[props.locale ?? "pt-BR"];

  const initialArticle: RichTextDocument = {
    type: "doc",
    content: [
      {
        type: "heading",
        attrs: { level: 2 },
        content: [{ type: "text", text: text().articleHeading }],
      },
      {
        type: "paragraph",
        content: [
          { type: "text", text: text().articleIntroStart },
          { type: "text", marks: [{ type: "bold" }], text: text().articleIntroBold },
          { type: "text", text: text().articleIntroMid },
          { type: "text", marks: [{ type: "code" }], text: text().articleIntroCode },
          { type: "text", text: text().articleIntroEnd },
        ],
      },
      {
        type: "bulletList",
        content: [
          {
            type: "listItem",
            content: [
              { type: "paragraph", content: [{ type: "text", text: text().articleBullet1 }] },
            ],
          },
          {
            type: "listItem",
            content: [
              { type: "paragraph", content: [{ type: "text", text: text().articleBullet2 }] },
            ],
          },
        ],
      },
    ],
  };

  return (
    <Field.Root style={{ width: "100%" }}>
      <Field.Label>{text().articleLabel}</Field.Label>
      <RichTextEditor.Root defaultValue={initialArticle}>
        <RichTextEditor.Toolbar />
        <RichTextEditor.Content />
        <RichTextEditor.CharacterCount />
      </RichTextEditor.Root>
      <Field.Description>{text().articleDesc}</Field.Description>
    </Field.Root>
  );
}

export function RichTextControlledExample(props: { locale?: Locales }) {
  const text = () => richTextEditorCopy[props.locale ?? "pt-BR"];

  const makeSampleDoc = (): RichTextDocument => ({
    type: "doc",
    content: [
      {
        type: "heading",
        attrs: { level: 3 },
        content: [{ type: "text", text: text().sampleHeading }],
      },
      {
        type: "paragraph",
        content: [{ type: "text", text: text().sampleText }],
      },
    ],
  });

  const [doc, setDoc] = createSignal<RichTextDocument>(makeSampleDoc());
  const [plainText, setPlainText] = createSignal(`${text().sampleHeading}\n\n${text().sampleText}`);
  const [html, setHtml] = createSignal(
    `<h3>${text().sampleHeading}</h3><p>${text().sampleText}</p>`,
  );
  const [isEmpty, setIsEmpty] = createSignal(false);

  const loadSample = () => {
    setDoc(makeSampleDoc());
    setPlainText(`${text().sampleHeading}\n\n${text().sampleText}`);
    setHtml(`<h3>${text().sampleHeading}</h3><p>${text().sampleText}</p>`);
    setIsEmpty(false);
  };

  const clearDoc = () => {
    setDoc(emptyDocument);
    setPlainText("");
    setHtml("<p></p>");
    setIsEmpty(true);
  };

  return (
    <div class="grid w-full gap-4">
      <Field.Root style={{ width: "100%" }}>
        <Field.Label>{text().controlledLabel}</Field.Label>
        <RichTextEditor.Root
          value={doc()}
          placeholder={text().controlledPlaceholder}
          onValueChange={(details) => {
            setDoc(details.value);
            setPlainText(details.text);
            setHtml(details.html);
            setIsEmpty(details.empty);
          }}
        >
          <RichTextEditor.Toolbar aria-label={text().toolbarAriaLabel}>
            <RichTextEditor.Bold label={text().bold} />
            <RichTextEditor.Italic label={text().italic} />
            <RichTextEditor.Heading level={3} />
            <RichTextEditor.BulletList label={text().bulletList} />
          </RichTextEditor.Toolbar>
          <RichTextEditor.Content />
        </RichTextEditor.Root>
      </Field.Root>

      <div class="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={loadSample}>
          {text().loadSample}
        </Button>
        <Button size="sm" variant="outline" onClick={clearDoc}>
          {text().clearDoc}
        </Button>
      </div>

      <div role="status" class="grid gap-1 text-xs text-[var(--nui-muted-foreground)]">
        <Text size="7" tone="muted" class="m-0">
          {`${text().emptyLabel}: ${isEmpty() ? text().yes : text().no}`}
        </Text>
        <Text size="7" tone="muted" class="m-0">
          {`${text().plainTextLabel}: ${plainText() || "—"}`}
        </Text>
        <Text size="7" tone="muted" class="m-0 break-all font-mono">
          {`${text().htmlLabel}: ${html()}`}
        </Text>
      </div>
    </div>
  );
}

export function RichTextFormExample(props: { locale?: Locales }) {
  const text = () => richTextEditorCopy[props.locale ?? "pt-BR"];
  const [submitMode, setSubmitMode] = createSignal<RichTextSubmitValue>("json");
  const [doc, setDoc] = createSignal<RichTextDocument>(makeParagraphDoc(text().formInitial));
  const [isEmpty, setIsEmpty] = createSignal(false);
  const [submitted, setSubmitted] = createSignal(false);
  const [submittedPayload, setSubmittedPayload] = createSignal<string | null>(null);

  return (
    <form
      class="grid w-full gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
        if (isEmpty()) {
          setSubmittedPayload(null);
          return;
        }
        const data = new FormData(event.currentTarget);
        setSubmittedPayload(String(data.get("summary") ?? ""));
      }}
    >
      <div class="flex flex-wrap items-center justify-between gap-2">
        <RadioGroup.Root
          aria-label={text().submitFormatAria}
          variant="segmented"
          size="sm"
          value={submitMode()}
          onValueChange={(details) => {
            if (details.value === "json" || details.value === "html" || details.value === "text") {
              setSubmitMode(details.value);
            }
          }}
        >
          <RadioGroup.Item value="json">
            <RadioGroup.ItemControl />
            <RadioGroup.ItemText>json</RadioGroup.ItemText>
          </RadioGroup.Item>
          <RadioGroup.Item value="html">
            <RadioGroup.ItemControl />
            <RadioGroup.ItemText>html</RadioGroup.ItemText>
          </RadioGroup.Item>
          <RadioGroup.Item value="text">
            <RadioGroup.ItemControl />
            <RadioGroup.ItemText>text</RadioGroup.ItemText>
          </RadioGroup.Item>
        </RadioGroup.Root>
      </div>

      <Field.Root required invalid={submitted() && isEmpty()} style={{ width: "100%" }}>
        <Field.Label>{text().formLabel}</Field.Label>
        <RichTextEditor.Root
          name="summary"
          submitValue={submitMode()}
          value={doc()}
          placeholder={text().formPlaceholder}
          onValueChange={(details) => {
            setDoc(details.value);
            setIsEmpty(details.empty);
          }}
        >
          <RichTextEditor.Toolbar aria-label={text().toolbarAriaLabel}>
            <RichTextEditor.Bold label={text().bold} />
            <RichTextEditor.Italic label={text().italic} />
            <RichTextEditor.BulletList label={text().bulletList} />
          </RichTextEditor.Toolbar>
          <RichTextEditor.Content />
        </RichTextEditor.Root>
        <Field.ErrorText>{text().formError}</Field.ErrorText>
      </Field.Root>

      <div class="flex flex-wrap items-center gap-2">
        <Button type="submit" size="sm">
          {text().submitButton}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => {
            setDoc(emptyDocument);
            setIsEmpty(true);
            setSubmittedPayload(null);
          }}
        >
          {text().clearFormButton}
        </Button>
      </div>

      <Show when={submittedPayload() !== null}>
        <Text role="status" size="7" tone="muted" class="m-0 break-all font-mono">
          {`${text().submittedValueLabel} (${submitMode()}): ${submittedPayload()}`}
        </Text>
      </Show>
    </form>
  );
}

export function RichTextStatesExample(props: { locale?: Locales }) {
  const text = () => richTextEditorCopy[props.locale ?? "pt-BR"];

  return (
    <div class="grid w-full gap-5">
      <Field.Root style={{ width: "100%" }}>
        <Field.Label>{text().sizeSmLabel}</Field.Label>
        <RichTextEditor.Root size="sm" placeholder={text().sizeSmPlaceholder}>
          <RichTextEditor.Toolbar aria-label={text().toolbarAriaLabel}>
            <RichTextEditor.Bold label={text().bold} />
            <RichTextEditor.Italic label={text().italic} />
          </RichTextEditor.Toolbar>
          <RichTextEditor.Content />
        </RichTextEditor.Root>
      </Field.Root>

      <Field.Root valid style={{ width: "100%" }}>
        <Field.Label>{text().validLabel}</Field.Label>
        <RichTextEditor.Root defaultValue={makeParagraphDoc(text().validText)}>
          <RichTextEditor.Toolbar aria-label={text().toolbarAriaLabel}>
            <RichTextEditor.Bold label={text().bold} />
            <RichTextEditor.Italic label={text().italic} />
          </RichTextEditor.Toolbar>
          <RichTextEditor.Content />
        </RichTextEditor.Root>
      </Field.Root>

      <Field.Root readOnly style={{ width: "100%" }}>
        <Field.Label>{text().readOnlyLabel}</Field.Label>
        <RichTextEditor.Root defaultValue={makeParagraphDoc(text().readOnlyText)}>
          <RichTextEditor.Toolbar aria-label={text().toolbarAriaLabel}>
            <RichTextEditor.Bold label={text().bold} />
            <RichTextEditor.Italic label={text().italic} />
          </RichTextEditor.Toolbar>
          <RichTextEditor.Content />
        </RichTextEditor.Root>
      </Field.Root>

      <Field.Root disabled style={{ width: "100%" }}>
        <Field.Label>{text().disabledLabel}</Field.Label>
        <RichTextEditor.Root defaultValue={makeParagraphDoc(text().disabledText)}>
          <RichTextEditor.Toolbar aria-label={text().toolbarAriaLabel}>
            <RichTextEditor.Bold label={text().bold} />
            <RichTextEditor.Italic label={text().italic} />
          </RichTextEditor.Toolbar>
          <RichTextEditor.Content />
        </RichTextEditor.Root>
      </Field.Root>
    </div>
  );
}
