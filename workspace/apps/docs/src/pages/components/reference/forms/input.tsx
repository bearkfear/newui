import { Button, Text } from "@egcs/newui";
import { Field, Input } from "@egcs/newui/forms";
import { createSignal, For } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  inputControlledCode,
  inputCopy,
  inputSizesTonesCode,
  inputStatesCode,
  inputTypesCode,
} from "./input-copy";

export { inputUsageCode } from "./input-copy";

const tones = ["neutral", "primary", "info", "success", "warning", "danger"] as const;

export function Example(props: { locale: Locales }) {
  const text = () => inputCopy[props.locale];

  return (
    <Field.Root required style={{ width: "min(100%, 22rem)" }}>
      <Field.Label>
        {text().emailLabel} <Field.RequiredIndicator />
      </Field.Label>
      <Input autocomplete="email" name="email" type="email" placeholder="ana@example.com" />
      <Field.Description>{text().emailDesc}</Field.Description>
    </Field.Root>
  );
}

function InputTypesExample(props: { locale: Locales }) {
  const text = () => inputCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 40rem)" }}>
      <Field.Root>
        <Field.Label>{text().typeTextLabel}</Field.Label>
        <Input type="text" autocomplete="name" placeholder={text().typeTextPlaceholder} />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().typeEmailLabel}</Field.Label>
        <Input type="email" autocomplete="email" placeholder="ana@example.com" />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().typePasswordLabel}</Field.Label>
        <Input
          type="password"
          autocomplete="new-password"
          placeholder={text().typePasswordPlaceholder}
        />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().typeSearchLabel}</Field.Label>
        <Input type="search" placeholder={text().typeSearchPlaceholder} />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().typeTelLabel}</Field.Label>
        <Input type="tel" autocomplete="tel" placeholder={text().typeTelPlaceholder} />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().typeUrlLabel}</Field.Label>
        <Input type="url" autocomplete="url" placeholder={text().typeUrlPlaceholder} />
      </Field.Root>
    </div>
  );
}

function InputSizesTonesExample(props: { locale: Locales }) {
  const text = () => inputCopy[props.locale];

  return (
    <div class="grid gap-6" style={{ width: "min(100%, 40rem)" }}>
      <div class="grid gap-3">
        <Text size="6" class="m-0 font-medium">
          {text().sizesHeading}
        </Text>
        <div class="grid gap-3 sm:grid-cols-2">
          <Field.Root>
            <Field.Label>{text().sizeSm}</Field.Label>
            <Input size="sm" defaultValue={text().sizeSm} />
          </Field.Root>
          <Field.Root>
            <Field.Label>{text().sizeMd}</Field.Label>
            <Input size="md" defaultValue={text().sizeMd} />
          </Field.Root>
          <Field.Root>
            <Field.Label>{text().sizeLg}</Field.Label>
            <Input size="lg" defaultValue={text().sizeLg} />
          </Field.Root>
          <Field.Root>
            <Field.Label>{text().sizeLgRounded}</Field.Label>
            <Input size="lg" rounded defaultValue={text().sizeLgRounded} />
          </Field.Root>
        </div>
      </div>
      <div class="grid gap-3">
        <Text size="6" class="m-0 font-medium">
          {text().tonesHeading}
        </Text>
        <div class="grid gap-3 sm:grid-cols-2">
          <For each={tones}>
            {(tone) => (
              <Field.Root>
                <Field.Label>{tone}</Field.Label>
                <Input tone={tone} defaultValue={`tone="${tone}"`} />
              </Field.Root>
            )}
          </For>
        </div>
      </div>
    </div>
  );
}

function InputControlledExample(props: { locale: Locales }) {
  const text = () => inputCopy[props.locale];
  const [slug, setSlug] = createSignal("newui-docs");

  return (
    <div class="grid gap-5" style={{ width: "min(100%, 30rem)" }}>
      <div class="grid gap-3">
        <Field.Root>
          <Field.Label>{text().controlledLabel}</Field.Label>
          <Input
            maxLength={32}
            value={slug()}
            onInput={(event) => setSlug(event.currentTarget.value)}
          />
          <Field.Description>{text().controlledDesc}</Field.Description>
        </Field.Root>
        <div class="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => setSlug("design-system-v1")}>
            {text().fillSample}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setSlug("")}>
            {text().clear}
          </Button>
          <Text role="status" size="7" tone="muted" class="m-0 font-mono">
            {text().charsCount(slug().length)}
          </Text>
        </div>
      </div>
      <Field.Root>
        <Field.Label>{text().htmlSizeLabel}</Field.Label>
        <Input htmlSize={12} defaultValue="BR-2026-001" />
        <Field.Description>{text().htmlSizeDesc}</Field.Description>
      </Field.Root>
    </div>
  );
}

function InputStatesExample(props: { locale: Locales }) {
  const text = () => inputCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 40rem)" }}>
      <Field.Root valid>
        <Field.Label>{text().validLabel}</Field.Label>
        <Input defaultValue={text().validValue} />
        <Field.SuccessText>{text().validHint}</Field.SuccessText>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>{text().invalidLabel}</Field.Label>
        <Input defaultValue={text().invalidValue} />
        <Field.ErrorText>{text().invalidError}</Field.ErrorText>
      </Field.Root>
      <Field.Root loading>
        <Field.Label>{text().loadingLabel}</Field.Label>
        <Input defaultValue={text().loadingValue} />
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>{text().disabledLabel}</Field.Label>
        <Input defaultValue={text().disabledValue} />
      </Field.Root>
      <Field.Root readOnly>
        <Field.Label>{text().readOnlyLabel}</Field.Label>
        <Input defaultValue={text().readOnlyValue} />
      </Field.Root>
    </div>
  );
}

export const inputExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "types",
    title: { "pt-BR": "Tipos de texto suportados", en: "Supported text types" },
    description: {
      "pt-BR":
        "`Input` suporta a família textual nativa (`text`, `email`, `password`, `search`, `tel` e `url`) preservando `autocomplete`, `inputmode` e validação do navegador.",
      en: "`Input` supports the native text family (`text`, `email`, `password`, `search`, `tel`, and `url`) while preserving `autocomplete`, `inputmode`, and browser validation.",
    },
    code: inputTypesCode,
    preview: InputTypesExample,
  },
  {
    id: "sizes-and-tones",
    title: { "pt-BR": "Tamanhos, rounded e tons", en: "Sizes, rounded, and tones" },
    description: {
      "pt-BR":
        "Combine `size` (`sm`, `md`, `lg`), `rounded` e os seis tons semânticos (`neutral`, `primary`, `info`, `success`, `warning` e `danger`).",
      en: "Combine `size` (`sm`, `md`, `lg`), `rounded`, and all six semantic tones (`neutral`, `primary`, `info`, `success`, `warning`, and `danger`).",
    },
    code: inputSizesTonesCode,
    preview: InputSizesTonesExample,
  },
  {
    id: "controlled-and-html-size",
    title: {
      "pt-BR": "Valor controlado e atributo htmlSize",
      en: "Controlled value and htmlSize attribute",
    },
    description: {
      "pt-BR":
        "Use `value` e `onInput` para controle pela aplicação; como `size` define o tamanho visual, use `htmlSize` quando precisar do atributo nativo `size` em caracteres.",
      en: "Use `value` and `onInput` for application-controlled editing; since `size` controls visual sizing, use `htmlSize` to forward the native character-width `size` attribute.",
    },
    code: inputControlledCode,
    preview: InputControlledExample,
  },
  {
    id: "states",
    title: { "pt-BR": "Estados", en: "States" },
    description: {
      "pt-BR":
        "`valid`, `invalid`, `loading`, `disabled` e `readOnly` podem ser herdados de `Field.Root` ou passados diretamente no `Input`.",
      en: "`valid`, `invalid`, `loading`, `disabled`, and `readOnly` can be inherited from `Field.Root` or passed directly on `Input`.",
    },
    code: inputStatesCode,
    preview: InputStatesExample,
  },
];
