import { Text } from "@egcs/newui";
import { Button } from "@egcs/newui/actions";
import { Field, InputGroup, NumberInput, type NumberValueDetails } from "@egcs/newui/forms";
import { createSignal, Show } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  numberInputBoundsCode,
  numberInputCompositionCode,
  numberInputCopy,
  numberInputPrecisionCode,
  numberInputStatesCode,
} from "./number-input-copy";

export { numberInputUsageCode } from "./number-input-copy";

export function Example(props: { locale: Locales }) {
  const text = () => numberInputCopy[props.locale];
  const loc = () => (props.locale === "pt-BR" ? "pt-BR" : "en-US");

  return (
    <Field.Root style={{ width: "min(100%, 22rem)" }}>
      <Field.Label>{text().stockLabel}</Field.Label>
      <NumberInput
        defaultValue="1250"
        locale={loc()}
        name="quantity"
        min="0"
        maximumFractionDigits={0}
        submitValue="raw"
      />
      <Field.Description>{text().stockDesc}</Field.Description>
    </Field.Root>
  );
}

function NumberInputPrecisionExample(props: { locale: Locales }) {
  const text = () => numberInputCopy[props.locale];
  const loc = () => (props.locale === "pt-BR" ? "pt-BR" : "en-US");

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 40rem)" }}>
      <Field.Root>
        <Field.Label>{text().ptDecimalLabel}</Field.Label>
        <NumberInput
          locale="pt-BR"
          defaultValue="1234.5"
          minimumFractionDigits={2}
          maximumFractionDigits={2}
        />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().enDecimalLabel}</Field.Label>
        <NumberInput
          locale="en-US"
          defaultValue="1234.5"
          minimumFractionDigits={2}
          maximumFractionDigits={2}
        />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().noGroupingLabel}</Field.Label>
        <NumberInput
          locale={loc()}
          defaultValue="2026"
          useGrouping={false}
          maximumFractionDigits={0}
        />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().highPrecisionLabel}</Field.Label>
        <NumberInput locale={loc()} defaultValue="0.000125" maximumFractionDigits={6} />
      </Field.Root>
    </div>
  );
}

function NumberInputBoundsExample(props: { locale: Locales }) {
  const text = () => numberInputCopy[props.locale];
  const loc = () => (props.locale === "pt-BR" ? "pt-BR" : "en-US");
  const [temp, setTemp] = createSignal("22.50");
  const [details, setDetails] = createSignal<NumberValueDetails>({
    rawValue: "22.50",
    formattedValue: props.locale === "pt-BR" ? "22,50" : "22.50",
    status: "valid",
  });

  const applyPreset = (raw: string) => {
    setTemp(raw);
    if (!raw) {
      setDetails({ rawValue: "", formattedValue: "", status: "empty" });
      return;
    }
    const numeric = Number(raw);
    const outOfRange = numeric < -50 || numeric > 100;
    const formatted = props.locale === "pt-BR" ? raw.replace(".", ",") : raw;
    setDetails(
      outOfRange
        ? { rawValue: raw, formattedValue: formatted, status: "invalid", reason: "range" }
        : { rawValue: raw, formattedValue: formatted, status: "valid" },
    );
  };

  return (
    <div class="grid gap-5" style={{ width: "min(100%, 36rem)" }}>
      <div class="grid gap-3">
        <Field.Root invalid={details().status === "invalid"}>
          <Field.Label>{text().controlledLabel}</Field.Label>
          <NumberInput
            locale={loc()}
            min="-50"
            max="100"
            minimumFractionDigits={2}
            maximumFractionDigits={2}
            value={temp()}
            onValueChange={(next) => {
              setTemp(next.rawValue);
              setDetails(next);
            }}
          />
          <Field.Description>{text().controlledDesc}</Field.Description>
        </Field.Root>
        <div class="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => applyPreset("-12.50")}>
            {text().presetNegative}
          </Button>
          <Button size="sm" variant="outline" onClick={() => applyPreset("42.75")}>
            {text().presetValid}
          </Button>
          <Button size="sm" variant="outline" onClick={() => applyPreset("150.00")}>
            {text().presetOutOfRange}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => applyPreset("")}>
            {text().clear}
          </Button>
        </div>
        <Text role="status" size="7" tone="muted" class="m-0 font-mono">
          {text().detailsStatus(
            details().rawValue,
            details().formattedValue,
            details().status,
            details().reason,
          )}
        </Text>
      </div>
      <Field.Root>
        <Field.Label>{text().nonNegativeLabel}</Field.Label>
        <NumberInput locale={loc()} allowNegative={false} min="0" defaultValue="15" />
      </Field.Root>
    </div>
  );
}

function NumberInputCompositionExample(props: { locale: Locales }) {
  const text = () => numberInputCopy[props.locale];
  const loc = () => (props.locale === "pt-BR" ? "pt-BR" : "en-US");
  const [delta, setDelta] = createSignal("12.5");
  const [submitted, setSubmitted] = createSignal<{ formatted: string; raw: string } | null>(null);

  const toggleSign = () => {
    setDelta((prev) => {
      if (!prev || prev === "0") return prev;
      return prev.startsWith("-") ? prev.slice(1) : `-${prev}`;
    });
  };

  return (
    <div class="grid gap-5" style={{ width: "min(100%, 40rem)" }}>
      <Field.Root style={{ width: "min(100%, 22rem)" }}>
        <Field.Label>{text().composedLabel}</Field.Label>
        <InputGroup.Root>
          <InputGroup.Action placement="start">
            <Button
              variant="ghost"
              tone="neutral"
              aria-label={text().toggleSignAria}
              disabled={!delta() || delta() === "0"}
              onClick={toggleSign}
            >
              ±
            </Button>
          </InputGroup.Action>
          <NumberInput
            locale={loc()}
            value={delta()}
            onValueChange={(details) => setDelta(details.rawValue)}
            minimumFractionDigits={1}
            maximumFractionDigits={2}
          />
          <InputGroup.Addon placement="end">%</InputGroup.Addon>
        </InputGroup.Root>
      </Field.Root>
      <div class="grid gap-3 sm:grid-cols-3">
        <Field.Root>
          <Field.Label>{text().alignLeftLabel}</Field.Label>
          <NumberInput locale={loc()} textAlign="left" defaultValue="42" />
        </Field.Root>
        <Field.Root>
          <Field.Label>{text().alignCenterLabel}</Field.Label>
          <NumberInput locale={loc()} textAlign="center" defaultValue="42" />
        </Field.Root>
        <Field.Root>
          <Field.Label>{text().alignRightLabel}</Field.Label>
          <NumberInput locale={loc()} textAlign="right" defaultValue="42" />
        </Field.Root>
      </div>
      <form
        class="grid gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          setSubmitted({
            formatted: String(data.get("amountFormatted") ?? ""),
            raw: String(data.get("amountRaw") ?? ""),
          });
        }}
        onReset={() => setSubmitted(null)}
      >
        <div class="grid gap-4 sm:grid-cols-2">
          <Field.Root>
            <Field.Label>{text().formFormattedLabel}</Field.Label>
            <NumberInput
              name="amountFormatted"
              locale={loc()}
              defaultValue="1250.5"
              minimumFractionDigits={2}
              maximumFractionDigits={2}
              submitValue="formatted"
            />
          </Field.Root>
          <Field.Root>
            <Field.Label>{text().formRawLabel}</Field.Label>
            <NumberInput
              name="amountRaw"
              locale={loc()}
              defaultValue="1250.5"
              minimumFractionDigits={2}
              maximumFractionDigits={2}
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
    </div>
  );
}

function NumberInputStatesExample(props: { locale: Locales }) {
  const text = () => numberInputCopy[props.locale];
  const loc = () => (props.locale === "pt-BR" ? "pt-BR" : "en-US");

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 40rem)" }}>
      <Field.Root>
        <Field.Label>{text().sizeSmLabel}</Field.Label>
        <NumberInput size="sm" locale={loc()} defaultValue="10.5" />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().sizeLgRoundedLabel}</Field.Label>
        <NumberInput size="lg" rounded locale={loc()} defaultValue="2500" />
      </Field.Root>
      <Field.Root valid>
        <Field.Label>{text().validLabel}</Field.Label>
        <NumberInput locale={loc()} defaultValue="98.5" minimumFractionDigits={1} />
        <Field.SuccessText>{text().validHint}</Field.SuccessText>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>{text().invalidLabel}</Field.Label>
        <NumberInput locale={loc()} defaultValue="150" max="100" />
        <Field.ErrorText>{text().invalidError}</Field.ErrorText>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>{text().disabledLabel}</Field.Label>
        <NumberInput locale={loc()} defaultValue="500" />
      </Field.Root>
      <Field.Root readOnly>
        <Field.Label>{text().readOnlyLabel}</Field.Label>
        <NumberInput locale={loc()} defaultValue="1200.50" minimumFractionDigits={2} />
      </Field.Root>
    </div>
  );
}

export const numberInputExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "precision-and-locale",
    title: {
      "pt-BR": "Precisão decimal, agrupamento e locale",
      en: "Decimal precision, grouping, and locale",
    },
    description: {
      "pt-BR":
        "Configure `locale`, `useGrouping`, `minimumFractionDigits` e `maximumFractionDigits` mantendo o valor canônico exato em texto, sem arredondamento de ponto flutuante.",
      en: "Configure `locale`, `useGrouping`, `minimumFractionDigits`, and `maximumFractionDigits` while keeping exact canonical decimal strings with no floating-point rounding.",
    },
    code: numberInputPrecisionCode,
    preview: NumberInputPrecisionExample,
  },
  {
    id: "bounds-and-controlled",
    title: {
      "pt-BR": "Limites, negativos e valor controlado",
      en: "Bounds, negatives, and controlled value",
    },
    description: {
      "pt-BR":
        "`min` e `max` comparam strings decimais exatas sem reescrever o valor digitado; `allowNegative={false}` impede o sinal negativo.",
      en: "`min` and `max` compare exact decimal strings without clamping user input; `allowNegative={false}` disallows negative signs.",
    },
    code: numberInputBoundsCode,
    preview: NumberInputBoundsExample,
  },
  {
    id: "composition-and-form",
    title: {
      "pt-BR": "InputGroup, alinhamento e envio em formulário",
      en: "InputGroup, alignment, and form submission",
    },
    description: {
      "pt-BR":
        'Componha unidades e um botão `±` em `InputGroup`, ajuste `textAlign` (`left`, `center`, `right`) e escolha entre `submitValue="formatted"` e `submitValue="raw"`.',
      en: 'Compose units and a `±` sign toggle in `InputGroup`, adjust `textAlign` (`left`, `center`, `right`), and choose between `submitValue="formatted"` and `submitValue="raw"`.',
    },
    code: numberInputCompositionCode,
    preview: NumberInputCompositionExample,
  },
  {
    id: "sizes-and-states",
    title: { "pt-BR": "Tamanhos e estados", en: "Sizes and states" },
    description: {
      "pt-BR":
        "Suporta `size`, `rounded`, `valid`, `invalid`, `disabled` e `readOnly` diretamente ou herdados de `Field.Root`.",
      en: "Supports `size`, `rounded`, `valid`, `invalid`, `disabled`, and `readOnly` directly or inherited from `Field.Root`.",
    },
    code: numberInputStatesCode,
    preview: NumberInputStatesExample,
  },
];
