import type { Locales } from "../../../../i18n/i18n-types";

export const fileInputCopy = {
  "pt-BR": {
    attachmentLabel: "Anexo",
    chooseFile: "Escolher arquivo",
    noFile: "Nenhum arquivo selecionado",
    attachmentDesc: "Selecione um documento PDF.",
    buttonVariantLabel: "Botão (button · padrão)",
    buttonTrigger: "Enviar comprovante",
    compactVariantLabel: "Compacto (compact)",
    compactTrigger: "Selecionar CSV",
    boxedVariantLabel: "Área de arrastar e soltar (boxed)",
    boxedAction: "Clique ou arraste um arquivo aqui",
    boxedHint: "PDF ou PNG até 5 MB",
    multiLabel: "Documentos do processo (até 3 arquivos · máx. 2 MB)",
    multiAction: "Clique ou arraste PDFs e imagens",
    multiHint: "Aceita .pdf, .png, .jpg e .webp até 2 MB cada",
    multiDesc: "Os arquivos selecionados aparecem abaixo com tamanho e remoção individual.",
    clearAll: "Limpar lista",
    rejectedPrefix: "Arquivo recusado:",
    sizeSmLabel: "Pequeno (sm)",
    sizeLgLabel: "Grande (lg) e rounded",
    validLabel: "Documento verificado",
    validHint: "Formato e assinatura conferidos.",
    invalidLabel: "Contrato obrigatório",
    invalidError: "Anexe o contrato assinado em PDF.",
    loadingLabel: "Enviando arquivo (loading)",
    disabledLabel: "Desabilitado",
    readOnlyLabel: "Somente leitura",
  },
  en: {
    attachmentLabel: "Attachment",
    chooseFile: "Choose file",
    noFile: "No file selected",
    attachmentDesc: "Select a PDF document.",
    buttonVariantLabel: "Button (button · default)",
    buttonTrigger: "Upload receipt",
    compactVariantLabel: "Compact (compact)",
    compactTrigger: "Select CSV",
    boxedVariantLabel: "Dropzone surface (boxed)",
    boxedAction: "Click or drag a file here",
    boxedHint: "PDF or PNG up to 5 MB",
    multiLabel: "Case documents (up to 3 files · max 2 MB)",
    multiAction: "Click or drop PDFs and images",
    multiHint: "Accepts .pdf, .png, .jpg, and .webp up to 2 MB each",
    multiDesc: "Selected files appear below with size and individual removal.",
    clearAll: "Clear all",
    rejectedPrefix: "Rejected file:",
    sizeSmLabel: "Small (sm)",
    sizeLgLabel: "Large (lg) and rounded",
    validLabel: "Verified document",
    validHint: "Format and signature verified.",
    invalidLabel: "Required contract",
    invalidError: "Attach the signed PDF contract.",
    loadingLabel: "Uploading file (loading)",
    disabledLabel: "Disabled",
    readOnlyLabel: "Read-only",
  },
} as const;

export function fileInputUsageCode(locale: Locales) {
  const text = fileInputCopy[locale];
  return `import { Field, FileInput } from "@egcs/newui/forms";

<Field.Root>
  <Field.Label>${text.attachmentLabel}</Field.Label>
  <FileInput.Root name="attachment" variant="compact" accept={{ "application/pdf": [".pdf"] }}>
    <FileInput.Control>
      <FileInput.Trigger>
        <FileInput.Indicator />
        ${text.chooseFile}
      </FileInput.Trigger>
      <FileInput.ValueText placeholder="${text.noFile}" />
    </FileInput.Control>
  </FileInput.Root>
  <Field.Description>${text.attachmentDesc}</Field.Description>
</Field.Root>`;
}

export function fileInputVariantsCode(locale: Locales) {
  const text = fileInputCopy[locale];
  return `<Field.Root>
  <Field.Label>${text.buttonVariantLabel}</Field.Label>
  <FileInput.Root variant="button">
    <FileInput.Control>
      <FileInput.Trigger>
        <FileInput.Indicator />
        ${text.buttonTrigger}
      </FileInput.Trigger>
      <FileInput.ValueText placeholder="${text.noFile}" />
    </FileInput.Control>
  </FileInput.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.compactVariantLabel}</Field.Label>
  <FileInput.Root variant="compact" accept={{ "text/csv": [".csv"] }}>
    <FileInput.Control>
      <FileInput.Trigger>
        <FileInput.Indicator />
        ${text.compactTrigger}
      </FileInput.Trigger>
      <FileInput.ValueText placeholder="${text.noFile}" />
    </FileInput.Control>
  </FileInput.Root>
</Field.Root>

<Field.Root>
  <Field.Label>${text.boxedVariantLabel}</Field.Label>
  <FileInput.Root variant="boxed" accept={{ "application/pdf": [".pdf"], "image/png": [".png"] }}>
    <FileInput.Control>
      <FileInput.Dropzone>
        <FileInput.Indicator />
        <div class="grid gap-1">
          <span class="font-medium">${text.boxedAction}</span>
          <span class="text-xs text-muted-foreground">${text.boxedHint}</span>
        </div>
        <FileInput.ValueText placeholder="" />
      </FileInput.Dropzone>
    </FileInput.Control>
  </FileInput.Root>
</Field.Root>`;
}

export function fileInputMultipleCode(locale: Locales) {
  const text = fileInputCopy[locale];
  return `import { Field, FileInput } from "@egcs/newui/forms";
import { FileText, X } from "lucide-solid";
import { createSignal, For, Show } from "solid-js";

const [rejection, setRejection] = createSignal("");

<Field.Root invalid={Boolean(rejection())}>
  <Field.Label>${text.multiLabel}</Field.Label>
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
      setRejection(first ? \`${text.rejectedPrefix} \${first.file.name} (\${first.errors.join(", ")})\` : "");
    }}
  >
    <FileInput.Control>
      <FileInput.Dropzone>
        <FileInput.Indicator />
        <div class="grid gap-1">
          <span class="font-medium">${text.multiAction}</span>
          <span class="text-xs text-muted-foreground">${text.multiHint}</span>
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
              <FileInput.ClearTrigger>${text.clearAll}</FileInput.ClearTrigger>
            </Show>
          </>
        )}
      </FileInput.Context>
    </FileInput.Control>
  </FileInput.Root>
  <Field.Description>${text.multiDesc}</Field.Description>
  <Field.ErrorText>{rejection()}</Field.ErrorText>
</Field.Root>`;
}

export function fileInputStatesCode(locale: Locales) {
  const text = fileInputCopy[locale];
  return `<Field.Root size="sm">
  <Field.Label>${text.sizeSmLabel}</Field.Label>
  <FileInput.Root variant="compact">
    <FileInput.Control>
      <FileInput.Trigger><FileInput.Indicator /> ${text.chooseFile}</FileInput.Trigger>
      <FileInput.ValueText placeholder="${text.noFile}" />
    </FileInput.Control>
  </FileInput.Root>
</Field.Root>

<Field.Root size="lg" rounded>
  <Field.Label>${text.sizeLgLabel}</Field.Label>
  <FileInput.Root variant="compact">
    <FileInput.Control>
      <FileInput.Trigger><FileInput.Indicator /> ${text.chooseFile}</FileInput.Trigger>
      <FileInput.ValueText placeholder="${text.noFile}" />
    </FileInput.Control>
  </FileInput.Root>
</Field.Root>

<Field.Root valid>
  <Field.Label>${text.validLabel}</Field.Label>
  <FileInput.Root variant="compact">
    <FileInput.Control>
      <FileInput.Trigger><FileInput.Indicator /> ${text.chooseFile}</FileInput.Trigger>
      <FileInput.ValueText placeholder="contrato-assinado.pdf" />
    </FileInput.Control>
  </FileInput.Root>
  <Field.SuccessText>${text.validHint}</Field.SuccessText>
</Field.Root>

<Field.Root invalid>
  <Field.Label>${text.invalidLabel}</Field.Label>
  <FileInput.Root variant="compact">
    <FileInput.Control>
      <FileInput.Trigger><FileInput.Indicator /> ${text.chooseFile}</FileInput.Trigger>
      <FileInput.ValueText placeholder="${text.noFile}" />
    </FileInput.Control>
  </FileInput.Root>
  <Field.ErrorText>${text.invalidError}</Field.ErrorText>
</Field.Root>

<Field.Root loading>
  <Field.Label>${text.loadingLabel}</Field.Label>
  <FileInput.Root variant="compact">
    <FileInput.Control>
      <FileInput.Trigger><FileInput.Indicator /> ${text.chooseFile}</FileInput.Trigger>
      <FileInput.ValueText placeholder="relatorio-q2.pdf" />
    </FileInput.Control>
  </FileInput.Root>
</Field.Root>

<Field.Root disabled>
  <Field.Label>${text.disabledLabel}</Field.Label>
  <FileInput.Root variant="compact">
    <FileInput.Control>
      <FileInput.Trigger><FileInput.Indicator /> ${text.chooseFile}</FileInput.Trigger>
      <FileInput.ValueText placeholder="${text.noFile}" />
    </FileInput.Control>
  </FileInput.Root>
</Field.Root>

<Field.Root readOnly>
  <Field.Label>${text.readOnlyLabel}</Field.Label>
  <FileInput.Root variant="compact">
    <FileInput.Control>
      <FileInput.Trigger><FileInput.Indicator /> ${text.chooseFile}</FileInput.Trigger>
      <FileInput.ValueText placeholder="comprovante.pdf" />
    </FileInput.Control>
  </FileInput.Root>
</Field.Root>`;
}
