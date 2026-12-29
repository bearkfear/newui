import { Text } from "@egcs/newui";
import { Button } from "@egcs/newui/actions";
import {
  Field,
  InputGroup,
  type InputMaskTokens,
  type InputMaskValueDetails,
  MaskedInput,
} from "@egcs/newui/forms";
import { Phone } from "lucide-solid";
import { createSignal, Show } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  maskedInputAlternativesCode,
  maskedInputCopy,
  maskedInputFormCode,
  maskedInputStatesCode,
  maskedInputTokensCode,
} from "./masked-input-copy";

export { maskedInputUsageCode } from "./masked-input-copy";

const phoneMasks = ["(##) ####-####", "(##) #####-####"] as const;
const documentMasks = ["###.###.###-##", "##.###.###/####-##"] as const;

const batchTokens = {
  "#": null,
  D: { pattern: /[0-9]/ },
  L: { pattern: /[a-zA-Z]/, transform: (char: string) => char.toUpperCase() },
} satisfies InputMaskTokens;

export function Example(props: { locale: Locales }) {
  const text = () => maskedInputCopy[props.locale];

  return (
    <Field.Root style={{ width: "min(100%, 22rem)" }}>
      <Field.Label>{text().orderLabel}</Field.Label>
      <MaskedInput
        name="orderCode"
        mask="###-###"
        inputmode="numeric"
        defaultValue="123456"
        submitValue="raw"
      />
      <Field.Description>{text().orderDesc}</Field.Description>
    </Field.Root>
  );
}

function MaskedInputAlternativesExample(props: { locale: Locales }) {
  const text = () => maskedInputCopy[props.locale];
  const [phone, setPhone] = createSignal("11987654321");
  const [phoneDetails, setPhoneDetails] = createSignal<InputMaskValueDetails>({
    rawValue: "11987654321",
    formattedValue: "(11) 98765-4321",
    complete: true,
  });

  const applyPhone = (raw: string) => {
    setPhone(raw);
    const formatted =
      raw.length === 11
        ? `(${raw.slice(0, 2)}) ${raw.slice(2, 7)}-${raw.slice(7)}`
        : raw.length === 10
          ? `(${raw.slice(0, 2)}) ${raw.slice(2, 6)}-${raw.slice(6)}`
          : raw;
    setPhoneDetails({
      rawValue: raw,
      formattedValue: formatted,
      complete: raw.length === 10 || raw.length === 11,
    });
  };

  return (
    <div class="grid gap-5" style={{ width: "min(100%, 34rem)" }}>
      <div class="grid gap-3">
        <Field.Root>
          <Field.Label>{text().phoneLabel}</Field.Label>
          <MaskedInput
            type="tel"
            inputmode="tel"
            mask={phoneMasks}
            value={phone()}
            onValueChange={(details) => {
              setPhone(details.rawValue);
              setPhoneDetails(details);
            }}
          />
          <Field.Description>{text().phoneDesc}</Field.Description>
        </Field.Root>
        <div class="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => applyPhone("1132145678")}>
            {text().fillLandline}
          </Button>
          <Button size="sm" variant="outline" onClick={() => applyPhone("11987654321")}>
            {text().fillMobile}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => applyPhone("")}>
            {text().clear}
          </Button>
        </div>
        <Text role="status" size="7" tone="muted" class="m-0 font-mono">
          {text().detailsStatus(
            phoneDetails().rawValue,
            phoneDetails().formattedValue,
            phoneDetails().complete,
          )}
        </Text>
      </div>
      <Field.Root>
        <Field.Label>{text().docLabel}</Field.Label>
        <MaskedInput inputmode="numeric" mask={documentMasks} defaultValue="12345678901" />
        <Field.Description>{text().docDesc}</Field.Description>
      </Field.Root>
    </div>
  );
}

function MaskedInputTokensExample(props: { locale: Locales }) {
  const text = () => maskedInputCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 38rem)" }}>
      <Field.Root>
        <Field.Label>{text().customTokenLabel}</Field.Label>
        <MaskedInput mask="# LL-DDDD" tokens={batchTokens} defaultValue="br2026" />
        <Field.Description>{text().customTokenDesc}</Field.Description>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().escapeLabel}</Field.Label>
        <MaskedInput mask="!A-###" inputmode="numeric" defaultValue="402" />
        <Field.Description>{text().escapeDesc}</Field.Description>
      </Field.Root>
    </div>
  );
}

function MaskedInputFormExample(props: { locale: Locales }) {
  const text = () => maskedInputCopy[props.locale];
  const [submitted, setSubmitted] = createSignal<{ formatted: string; raw: string } | null>(null);

  return (
    <form
      class="grid gap-4"
      style={{ width: "min(100%, 38rem)" }}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSubmitted({
          formatted: String(data.get("cepFormatted") ?? ""),
          raw: String(data.get("cepRaw") ?? ""),
        });
      }}
      onReset={() => setSubmitted(null)}
    >
      <div class="grid gap-4 sm:grid-cols-2">
        <Field.Root>
          <Field.Label>{text().formFormattedLabel}</Field.Label>
          <MaskedInput
            name="cepFormatted"
            mask="#####-###"
            inputmode="numeric"
            defaultValue="01310100"
            submitValue="formatted"
          />
        </Field.Root>
        <Field.Root>
          <Field.Label>{text().formRawLabel}</Field.Label>
          <MaskedInput
            name="cepRaw"
            mask="#####-###"
            inputmode="numeric"
            defaultValue="01310100"
            submitValue="raw"
          />
        </Field.Root>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <Button size="sm" type="submit">
          {text().submitButton}
        </Button>
        <Button size="sm" type="reset" variant="outline" tone="neutral">
          {text().resetButton}
        </Button>
      </div>
      <Show when={submitted()}>
        {(result) => (
          <Text role="status" size="7" tone="muted" class="m-0 font-mono">
            {text().formOutput(result().formatted, result().raw)}
          </Text>
        )}
      </Show>
    </form>
  );
}

function MaskedInputStatesExample(props: { locale: Locales }) {
  const text = () => maskedInputCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 40rem)" }}>
      <Field.Root>
        <Field.Label>{text().sizeSmLabel}</Field.Label>
        <MaskedInput size="sm" mask="###-###" inputmode="numeric" defaultValue="102030" />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().sizeLgRoundedLabel}</Field.Label>
        <MaskedInput size="lg" rounded mask="###-###" inputmode="numeric" defaultValue="405060" />
      </Field.Root>
      <Field.Root class="sm:col-span-2">
        <Field.Label>{text().groupLabel}</Field.Label>
        <InputGroup.Root>
          <InputGroup.Icon>
            <Phone size={16} />
          </InputGroup.Icon>
          <MaskedInput
            type="tel"
            inputmode="tel"
            mask="(##) #####-####"
            defaultValue="11999990000"
          />
        </InputGroup.Root>
      </Field.Root>
      <Field.Root valid>
        <Field.Label>{text().validLabel}</Field.Label>
        <MaskedInput mask="#####-###" inputmode="numeric" defaultValue="01310100" />
        <Field.SuccessText>{text().validHint}</Field.SuccessText>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>{text().invalidLabel}</Field.Label>
        <MaskedInput mask="#####-###" inputmode="numeric" defaultValue="013" />
        <Field.ErrorText>{text().invalidError}</Field.ErrorText>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>{text().disabledLabel}</Field.Label>
        <MaskedInput mask="###.###.###-##" inputmode="numeric" defaultValue="12345678901" />
      </Field.Root>
      <Field.Root readOnly>
        <Field.Label>{text().readOnlyLabel}</Field.Label>
        <MaskedInput mask="###.###.###-##" inputmode="numeric" defaultValue="12345678901" />
      </Field.Root>
    </div>
  );
}

export const maskedInputExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "alternatives-and-controlled",
    title: {
      "pt-BR": "Máscaras alternativas e valor controlado",
      en: "Alternative masks and controlled value",
    },
    description: {
      "pt-BR":
        "Passe uma lista de padrões em `mask` para alternar automaticamente pelo número de caracteres aceitos (como telefone ou CPF/CNPJ) e acompanhe `rawValue`, `formattedValue` e `complete` em `onValueChange`.",
      en: "Pass a list of patterns to `mask` to switch automatically by accepted character count (such as phone or tax IDs) and observe `rawValue`, `formattedValue`, and `complete` in `onValueChange`.",
    },
    code: maskedInputAlternativesCode,
    preview: MaskedInputAlternativesExample,
  },
  {
    id: "custom-tokens",
    title: { "pt-BR": "Tokens personalizados e escape", en: "Custom tokens and escaping" },
    description: {
      "pt-BR":
        "Sobrescreva ou adicione símbolos em `tokens` (com regex e `transform`), use `null` para tornar um token padrão literal ou prefixe com `!` para escapar o caractere seguinte.",
      en: "Override or add symbols in `tokens` (with regex and `transform`), pass `null` to turn a built-in token into a literal, or prefix with `!` to escape the next character.",
    },
    code: maskedInputTokensCode,
    preview: MaskedInputTokensExample,
  },
  {
    id: "form-submission",
    title: { "pt-BR": "Envio em formulários (submitValue)", en: "Form submission (submitValue)" },
    description: {
      "pt-BR":
        '`submitValue="formatted"` envia o texto exibido com literais; `submitValue="raw"` mantém o valor exibido no campo e envia apenas os caracteres crus por um `<input type="hidden">`.',
      en: '`submitValue="formatted"` submits the displayed masked text; `submitValue="raw"` keeps the formatted display while submitting only raw characters via a hidden input.',
    },
    code: maskedInputFormCode,
    preview: MaskedInputFormExample,
  },
  {
    id: "sizes-and-states",
    title: {
      "pt-BR": "Tamanhos, InputGroup e estados",
      en: "Sizes, InputGroup, and states",
    },
    description: {
      "pt-BR":
        "`MaskedInput` compartilha o mesmo contrato visual de `Input`, funcionando com `size`, `rounded`, `InputGroup` e os estados de `Field`.",
      en: "`MaskedInput` shares the same visual contract as `Input`, working with `size`, `rounded`, `InputGroup`, and `Field` states.",
    },
    code: maskedInputStatesCode,
    preview: MaskedInputStatesExample,
  },
];
