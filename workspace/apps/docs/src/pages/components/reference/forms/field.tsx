import { Field, Input, InputGroup, Textarea } from "@egcs/newui/forms";
import { createSignal } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import { fieldAppearanceCode, fieldCopy, fieldHorizontalCode, fieldStatesCode } from "./field-copy";

export { fieldUsageCode } from "./field-copy";

export function Example(props: { locale: Locales }) {
  const text = () => fieldCopy[props.locale];
  const [email, setEmail] = createSignal("ana@example");
  const isValidEmail = () => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email());
  const invalid = () => email().length > 0 && !isValidEmail();
  const valid = () => email().length > 0 && isValidEmail();

  return (
    <Field.Root
      id="account-email"
      invalid={invalid()}
      valid={valid()}
      required
      style={{ width: "min(100%, 26rem)" }}
    >
      <Field.Label>
        {text().emailLabel} <Field.RequiredIndicator />
      </Field.Label>
      <Input
        autocomplete="email"
        defaultValue="ana@example"
        name="email"
        type="email"
        onInput={(event) => setEmail(event.currentTarget.value)}
      />
      <Field.Description>{text().emailDesc}</Field.Description>
      <Field.ErrorText>{text().emailError}</Field.ErrorText>
      <Field.SuccessText>{text().emailSuccess}</Field.SuccessText>
    </Field.Root>
  );
}

function FieldHorizontalExample(props: { locale: Locales }) {
  const text = () => fieldCopy[props.locale];

  return (
    <div class="grid gap-4" style={{ width: "min(100%, 36rem)" }}>
      <Field.Root orientation="horizontal" required>
        <Field.Label>
          {text().displayNameLabel} <Field.RequiredIndicator />
        </Field.Label>
        <Field.Content>
          <Input name="displayName" placeholder={text().displayNamePlaceholder} />
          <Field.Description>{text().displayNameDesc}</Field.Description>
        </Field.Content>
      </Field.Root>
      <Field.Root orientation="horizontal">
        <Field.Label>
          {text().bioLabel}
          <Field.RequiredIndicator
            fallback={<span class="text-muted-foreground">{text().optionalTag}</span>}
          />
        </Field.Label>
        <Field.Content>
          <Textarea name="bio" rows={3} placeholder={text().bioPlaceholder} />
          <Field.Description>{text().bioDesc}</Field.Description>
        </Field.Content>
      </Field.Root>
    </div>
  );
}

function FieldAppearanceExample(props: { locale: Locales }) {
  const text = () => fieldCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 38rem)" }}>
      <Field.Root size="sm">
        <Field.Label>{text().sizeSmLabel}</Field.Label>
        <Input defaultValue={text().sizeSmValue} />
      </Field.Root>
      <Field.Root size="lg" rounded>
        <Field.Label>{text().sizeLgLabel}</Field.Label>
        <Input defaultValue={text().sizeLgValue} />
      </Field.Root>
      <Field.Root tone="info">
        <Field.Label>{text().toneInfoLabel}</Field.Label>
        <Input defaultValue={text().toneInfoValue} />
        <Field.Description>{text().toneInfoDesc}</Field.Description>
      </Field.Root>
      <Field.Root loading>
        <Field.Label>{text().loadingLabel}</Field.Label>
        <InputGroup.Root>
          <Input defaultValue={text().loadingValue} />
          <InputGroup.Loading />
        </InputGroup.Root>
        <Field.Description>{text().loadingDesc}</Field.Description>
      </Field.Root>
    </div>
  );
}

function FieldStatesExample(props: { locale: Locales }) {
  const text = () => fieldCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 38rem)" }}>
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
      <Field.Root disabled>
        <Field.Label>{text().disabledLabel}</Field.Label>
        <Input defaultValue={text().disabledValue} />
        <Field.Description>{text().disabledDesc}</Field.Description>
      </Field.Root>
      <Field.Root readOnly>
        <Field.Label>{text().readOnlyLabel}</Field.Label>
        <Input defaultValue={text().readOnlyValue} />
        <Field.Description>{text().readOnlyDesc}</Field.Description>
      </Field.Root>
    </div>
  );
}

export const fieldExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "horizontal-layout",
    title: {
      "pt-BR": "Orientação horizontal e indicador opcional",
      en: "Horizontal layout and optional indicator",
    },
    description: {
      "pt-BR":
        'Com `orientation="horizontal"`, envolva o controle e as mensagens em `Field.Content` após `Field.Label`. Em campos não obrigatórios, `Field.RequiredIndicator` aceita `fallback` para exibir um rótulo opcional.',
      en: 'With `orientation="horizontal"`, wrap the control and messages inside `Field.Content` after `Field.Label`. On optional fields, `Field.RequiredIndicator` accepts `fallback` to render an optional hint.',
    },
    code: fieldHorizontalCode,
    preview: FieldHorizontalExample,
  },
  {
    id: "appearance-and-loading",
    title: {
      "pt-BR": "Propagação visual e carregamento",
      en: "Visual propagation and loading",
    },
    description: {
      "pt-BR":
        "`Field.Root` propaga `size`, `tone`, `rounded` e `loading` para o controle interno via contexto. Para um indicador visual de carregamento, combine `loading` com `InputGroup.Loading`.",
      en: "`Field.Root` propagates `size`, `tone`, `rounded`, and `loading` to the inner control via context. For a visible spinner, combine `loading` with `InputGroup.Loading`.",
    },
    code: fieldAppearanceCode,
    preview: FieldAppearanceExample,
  },
  {
    id: "states",
    title: {
      "pt-BR": "Validação, desabilitado e somente leitura",
      en: "Validation, disabled, and read-only",
    },
    description: {
      "pt-BR":
        "Apenas uma mensagem é exibida por vez: `ErrorText` (quando `invalid`), `SuccessText` (quando `valid`) ou `Description` como padrão. Quando `invalid` e `valid` são ambos verdadeiros, `invalid` tem precedência.",
      en: "Only one built-in message renders at a time: `ErrorText` (when `invalid`), `SuccessText` (when `valid`), or `Description` as fallback. When both `invalid` and `valid` are true, `invalid` takes precedence.",
    },
    code: fieldStatesCode,
    preview: FieldStatesExample,
  },
];
