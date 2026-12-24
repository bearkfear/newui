import { Field, FileInput } from "@egcs/newui/forms";
import { FileText, X } from "lucide-solid";
import { createSignal, For, Show } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  fileInputCopy,
  fileInputMultipleCode,
  fileInputStatesCode,
  fileInputVariantsCode,
} from "./file-input-copy";

export { fileInputUsageCode } from "./file-input-copy";

export function Example(props: { locale: Locales }) {
  const text = () => fileInputCopy[props.locale];

  return (
    <Field.Root style={{ width: "min(100%, 26rem)" }}>
      <Field.Label>{text().attachmentLabel}</Field.Label>
      <FileInput.Root name="attachment" variant="compact" accept={{ "application/pdf": [".pdf"] }}>
        <FileInput.Control>
          <FileInput.Trigger>
            <FileInput.Indicator />
            {text().chooseFile}
          </FileInput.Trigger>
          <FileInput.ValueText placeholder={text().noFile} />
        </FileInput.Control>
      </FileInput.Root>
      <Field.Description>{text().attachmentDesc}</Field.Description>
    </Field.Root>
  );
}

function FileInputVariantsExample(props: { locale: Locales }) {
  const text = () => fileInputCopy[props.locale];

  return (
    <div class="grid gap-5" style={{ width: "min(100%, 30rem)" }}>
      <Field.Root>
        <Field.Label>{text().buttonVariantLabel}</Field.Label>
        <FileInput.Root variant="button">
          <FileInput.Control>
            <FileInput.Trigger>
              <FileInput.Indicator />
              {text().buttonTrigger}
            </FileInput.Trigger>
            <FileInput.ValueText placeholder={text().noFile} />
          </FileInput.Control>
        </FileInput.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().compactVariantLabel}</Field.Label>
        <FileInput.Root variant="compact" accept={{ "text/csv": [".csv"] }}>
          <FileInput.Control>
            <FileInput.Trigger>
              <FileInput.Indicator />
              {text().compactTrigger}
            </FileInput.Trigger>
            <FileInput.ValueText placeholder={text().noFile} />
          </FileInput.Control>
        </FileInput.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().boxedVariantLabel}</Field.Label>
        <FileInput.Root
          variant="boxed"
          accept={{ "application/pdf": [".pdf"], "image/png": [".png"] }}
        >
          <FileInput.Control>
            <FileInput.Dropzone>
              <FileInput.Indicator />
              <div class="grid gap-1">
                <span class="font-medium">{text().boxedAction}</span>
                <span class="text-xs text-muted-foreground">{text().boxedHint}</span>
              </div>
              <FileInput.ValueText placeholder="" />
            </FileInput.Dropzone>
          </FileInput.Control>
        </FileInput.Root>
      </Field.Root>
    </div>
  );
}

function FileInputMultipleExample(props: { locale: Locales }) {
  const text = () => fileInputCopy[props.locale];
  const [rejection, setRejection] = createSignal("");

  return (
    <Field.Root invalid={Boolean(rejection())} style={{ width: "min(100%, 32rem)" }}>
      <Field.Label>{text().multiLabel}</Field.Label>
      <FileInput.Root
        name="documents"
        variant="boxed"
        multiple
        maxFiles={3}
        maxFileSize={2 * 1024 * 1024}
        accept={{ "application/pdf": [".pdf"], "image/*": [".png", ".jpg", ".webp"] }}
        onFileAccept={() => setRejection("")}
        onFileReject={(details) => {
          const first = details.files[0];
          setRejection(
            first ? `${text().rejectedPrefix} ${first.file.name} (${first.errors.join(", ")})` : "",
          );
        }}
      >
        <FileInput.Control>
          <FileInput.Dropzone>
            <FileInput.Indicator />
            <div class="grid gap-1">
              <span class="font-medium">{text().multiAction}</span>
              <span class="text-xs text-muted-foreground">{text().multiHint}</span>
            </div>
          </FileInput.Dropzone>
          <FileInput.Context>
            {(api) => (
              <>
                <FileInput.ItemGroup>
                  <For each={api().acceptedFiles}>
                    {(file) => (
                      <FileInput.Item file={file}>
                        <FileText size={16} aria-hidden="true" />
                        <div class="grid min-w-0 flex-1 gap-0.5">
                          <FileInput.ItemName />
                          <FileInput.ItemSizeText />
                        </div>
                        <FileInput.ItemDeleteTrigger>
                          <X size={14} aria-hidden="true" />
                        </FileInput.ItemDeleteTrigger>
                      </FileInput.Item>
                    )}
                  </For>
                </FileInput.ItemGroup>
                <Show when={api().acceptedFiles.length > 0}>
                  <FileInput.ClearTrigger>{text().clearAll}</FileInput.ClearTrigger>
                </Show>
              </>
            )}
          </FileInput.Context>
        </FileInput.Control>
      </FileInput.Root>
      <Field.Description>{text().multiDesc}</Field.Description>
      <Field.ErrorText>{rejection()}</Field.ErrorText>
    </Field.Root>
  );
}

function FileInputStatesExample(props: { locale: Locales }) {
  const text = () => fileInputCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 40rem)" }}>
      <Field.Root size="sm">
        <Field.Label>{text().sizeSmLabel}</Field.Label>
        <FileInput.Root variant="compact">
          <FileInput.Control>
            <FileInput.Trigger>
              <FileInput.Indicator />
              {text().chooseFile}
            </FileInput.Trigger>
            <FileInput.ValueText placeholder={text().noFile} />
          </FileInput.Control>
        </FileInput.Root>
      </Field.Root>
      <Field.Root size="lg" rounded>
        <Field.Label>{text().sizeLgLabel}</Field.Label>
        <FileInput.Root variant="compact">
          <FileInput.Control>
            <FileInput.Trigger>
              <FileInput.Indicator />
              {text().chooseFile}
            </FileInput.Trigger>
            <FileInput.ValueText placeholder={text().noFile} />
          </FileInput.Control>
        </FileInput.Root>
      </Field.Root>
      <Field.Root valid>
        <Field.Label>{text().validLabel}</Field.Label>
        <FileInput.Root variant="compact">
          <FileInput.Control>
            <FileInput.Trigger>
              <FileInput.Indicator />
              {text().chooseFile}
            </FileInput.Trigger>
            <FileInput.ValueText placeholder="contrato-assinado.pdf" />
          </FileInput.Control>
        </FileInput.Root>
        <Field.SuccessText>{text().validHint}</Field.SuccessText>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>{text().invalidLabel}</Field.Label>
        <FileInput.Root variant="compact">
          <FileInput.Control>
            <FileInput.Trigger>
              <FileInput.Indicator />
              {text().chooseFile}
            </FileInput.Trigger>
            <FileInput.ValueText placeholder={text().noFile} />
          </FileInput.Control>
        </FileInput.Root>
        <Field.ErrorText>{text().invalidError}</Field.ErrorText>
      </Field.Root>
      <Field.Root loading>
        <Field.Label>{text().loadingLabel}</Field.Label>
        <FileInput.Root variant="compact">
          <FileInput.Control>
            <FileInput.Trigger>
              <FileInput.Indicator />
              {text().chooseFile}
            </FileInput.Trigger>
            <FileInput.ValueText placeholder="relatorio-q2.pdf" />
          </FileInput.Control>
        </FileInput.Root>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>{text().disabledLabel}</Field.Label>
        <FileInput.Root variant="compact">
          <FileInput.Control>
            <FileInput.Trigger>
              <FileInput.Indicator />
              {text().chooseFile}
            </FileInput.Trigger>
            <FileInput.ValueText placeholder={text().noFile} />
          </FileInput.Control>
        </FileInput.Root>
      </Field.Root>
      <Field.Root readOnly>
        <Field.Label>{text().readOnlyLabel}</Field.Label>
        <FileInput.Root variant="compact">
          <FileInput.Control>
            <FileInput.Trigger>
              <FileInput.Indicator />
              {text().chooseFile}
            </FileInput.Trigger>
            <FileInput.ValueText placeholder="comprovante.pdf" />
          </FileInput.Control>
        </FileInput.Root>
      </Field.Root>
    </div>
  );
}

export const fileInputExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "variants",
    title: {
      "pt-BR": "Variantes de apresentação",
      en: "Presentation variants",
    },
    description: {
      "pt-BR":
        "Escolha entre `button` (padrão), `compact` (alinhado às alturas de `Input`, `Select` e `Button`) e `boxed` com `FileInput.Dropzone` para arrastar e soltar.",
      en: "Choose between `button` (default), `compact` (matching `Input`, `Select`, and `Button` heights), and `boxed` with `FileInput.Dropzone` for drag-and-drop uploads.",
    },
    code: fileInputVariantsCode,
    preview: FileInputVariantsExample,
  },
  {
    id: "multiple-and-list",
    title: {
      "pt-BR": "Múltiplos arquivos, lista e validação",
      en: "Multiple files, item list, and validation",
    },
    description: {
      "pt-BR":
        "Use `multiple`, `maxFiles`, `maxFileSize` e `onFileReject` para validar localmente e componha `ItemGroup`, `Item`, `ItemName`, `ItemSizeText`, `ItemDeleteTrigger` e `ClearTrigger` para gerenciar os arquivos selecionados.",
      en: "Use `multiple`, `maxFiles`, `maxFileSize`, and `onFileReject` for local validation, and compose `ItemGroup`, `Item`, `ItemName`, `ItemSizeText`, `ItemDeleteTrigger`, and `ClearTrigger` to manage selected files.",
    },
    code: fileInputMultipleCode,
    preview: FileInputMultipleExample,
  },
  {
    id: "sizes-and-states",
    title: { "pt-BR": "Tamanhos e estados", en: "Sizes and states" },
    description: {
      "pt-BR":
        "`FileInput.Indicator` adapta o ícone automaticamente ao estado herdado (`valid`, `invalid`, `loading`, `disabled` e `readOnly`), enquanto `size` e `rounded` acompanham os controles de texto.",
      en: "`FileInput.Indicator` automatically adapts its icon to the inherited state (`valid`, `invalid`, `loading`, `disabled`, and `readOnly`), while `size` and `rounded` match text controls.",
    },
    code: fileInputStatesCode,
    preview: FileInputStatesExample,
  },
];
