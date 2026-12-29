import { Button, Text } from "@egcs/newui";
import { CurrencyInput, type CurrencyValueDetails, Field, InputGroup } from "@egcs/newui/forms";
import { createSignal } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  currencyInputCompositionCode,
  currencyInputControlledCode,
  currencyInputCopy,
  currencyInputEntryModeCode,
  currencyInputLocalesCode,
} from "./currency-input-copy";

export { currencyInputUsageCode } from "./currency-input-copy";

export function Example(props: { locale: Locales }) {
  const text = () => currencyInputCopy[props.locale];

  return (
    <Field.Root style={{ width: "min(100%, 22rem)" }}>
      <Field.Label>{text().budgetLabel}</Field.Label>
      <CurrencyInput
        currency={text().currency}
        defaultValue="1250.50"
        locale={text().intlLocale}
        min="0"
        name="budget"
        submitValue="raw"
      />
      <Field.Description>{text().budgetDesc}</Field.Description>
    </Field.Root>
  );
}

function CurrencyInputEntryModeExample(props: { locale: Locales }) {
  const text = () => currencyInputCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 36rem)" }}>
      <Field.Root>
        <Field.Label>{text().decimalLabel}</Field.Label>
        <CurrencyInput
          currency={text().currency}
          locale={text().intlLocale}
          entryMode="decimal"
          defaultValue="1234.00"
        />
        <Field.Description>{text().decimalDesc}</Field.Description>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().minorUnitLabel}</Field.Label>
        <CurrencyInput
          currency={text().currency}
          locale={text().intlLocale}
          entryMode="minor-unit"
          defaultValue="12.34"
        />
        <Field.Description>{text().minorUnitDesc}</Field.Description>
      </Field.Root>
    </div>
  );
}

function CurrencyInputLocalesExample(props: { locale: Locales }) {
  const text = () => currencyInputCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 36rem)" }}>
      <Field.Root>
        <Field.Label>{text().brlLabel}</Field.Label>
        <CurrencyInput currency="BRL" locale="pt-BR" defaultValue="1499.90" />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().eurLabel}</Field.Label>
        <CurrencyInput currency="EUR" locale="de-DE" defaultValue="1499.90" />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().usdCodeLabel}</Field.Label>
        <CurrencyInput
          currency="USD"
          locale="en-US"
          currencyDisplay="code"
          defaultValue="1499.90"
        />
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().jpyLabel}</Field.Label>
        <CurrencyInput currency="JPY" locale="ja-JP" defaultValue="15000" />
      </Field.Root>
    </div>
  );
}

function CurrencyInputControlledExample(props: { locale: Locales }) {
  const text = () => currencyInputCopy[props.locale];
  const [value, setValue] = createSignal("250.00");
  const [details, setDetails] = createSignal<CurrencyValueDetails>({
    rawValue: "250.00",
    formattedValue: "",
    status: "valid",
  });

  const applyPreset = (
    nextRaw: string,
    nextStatus: CurrencyValueDetails["status"],
    reason?: CurrencyValueDetails["reason"],
  ) => {
    setValue(nextRaw);
    setDetails({
      rawValue: nextRaw,
      formattedValue: "",
      status: nextStatus,
      ...(reason ? { reason } : {}),
    });
  };

  return (
    <div class="grid gap-3" style={{ width: "min(100%, 26rem)" }}>
      <Field.Root invalid={details().status === "invalid"}>
        <Field.Label>{text().controlledLabel}</Field.Label>
        <CurrencyInput
          currency={text().currency}
          locale={text().intlLocale}
          value={value()}
          min="10"
          max="5000"
          allowNegative={false}
          onValueChange={(next) => {
            setDetails(next);
            setValue(next.rawValue);
          }}
        />
        <Field.ErrorText>{text().controlledError}</Field.ErrorText>
      </Field.Root>
      <div class="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => applyPreset("250.00", "valid")}>
          {text().presetValid}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => applyPreset("6000.00", "invalid", "range")}
        >
          {text().presetOutOfRange}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => applyPreset("", "empty")}>
          {text().presetClear}
        </Button>
      </div>
      <Text role="status" size="7" tone="muted" class="m-0 font-mono">
        {`raw="${details().rawValue}" · status=${details().status}${details().reason ? ` (${details().reason})` : ""}`}
      </Text>
    </div>
  );
}

function CurrencyInputCompositionExample(props: { locale: Locales }) {
  const text = () => currencyInputCopy[props.locale];

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 36rem)" }}>
      <Field.Root>
        <Field.Label>{text().monthlyLabel}</Field.Label>
        <InputGroup.Root>
          <CurrencyInput
            currency={text().currency}
            locale={text().intlLocale}
            defaultValue="79.90"
          />
          <InputGroup.Addon placement="end">{text().monthlySuffix}</InputGroup.Addon>
        </InputGroup.Root>
        <Field.Description>{text().monthlyDesc}</Field.Description>
      </Field.Root>
      <Field.Root>
        <Field.Label>{text().sizeSmLabel}</Field.Label>
        <CurrencyInput
          currency={text().currency}
          locale={text().intlLocale}
          size="sm"
          defaultValue="49.90"
        />
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>{text().disabledLabel}</Field.Label>
        <CurrencyInput
          currency={text().currency}
          locale={text().intlLocale}
          defaultValue="120.00"
        />
      </Field.Root>
      <Field.Root readOnly>
        <Field.Label>{text().readOnlyLabel}</Field.Label>
        <CurrencyInput
          currency={text().currency}
          locale={text().intlLocale}
          defaultValue="350.00"
        />
      </Field.Root>
    </div>
  );
}

export const currencyInputExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "entry-modes",
    title: { "pt-BR": "Modos de digitação", en: "Entry modes" },
    description: {
      "pt-BR":
        'No modo padrão (`decimal`), `1234` representa unidades inteiras e completa os centavos ao sair. Em `entryMode="minor-unit"`, cada dígito desloca as casas decimais automaticamente (`1234` vira `12,34`), mas valores iniciais e colados continuam em unidades principais.',
      en: 'In default `decimal` mode, typing `1234` enters major units and completes decimals on blur. In `entryMode="minor-unit"`, typed digits shift across the fixed decimal scale (`1234` becomes `12.34`), while initial and pasted amounts remain major units.',
    },
    code: currencyInputEntryModeCode,
    preview: CurrencyInputEntryModeExample,
  },
  {
    id: "currencies-and-locales",
    title: { "pt-BR": "Moedas, locales e exibição", en: "Currencies, locales, and display" },
    description: {
      "pt-BR":
        "`currency` (código ISO 4217) e `locale` são independentes: o locale define separadores e posição do símbolo (prefixo ou sufixo), enquanto a moeda define as casas decimais padrão (`JPY` usa 0). Use `currencyDisplay` para alternar entre `symbol`, `narrowSymbol`, `code` e `none`.",
      en: "`currency` (ISO 4217 code) and `locale` are independent: the locale picks separators and prefix/suffix placement, while the currency sets default fraction digits (`JPY` uses 0). Use `currencyDisplay` to switch between `symbol`, `narrowSymbol`, `code`, and `none`.",
    },
    code: currencyInputLocalesCode,
    preview: CurrencyInputLocalesExample,
  },
  {
    id: "controlled-and-limits",
    title: { "pt-BR": "Estado controlado e limites", en: "Controlled state and limits" },
    description: {
      "pt-BR":
        'Use `value`, `onValueChange`, `min`, `max` e `allowNegative={false}` para validar limites sem truncar o que o usuário digita. Valores fora do intervalo continuam editáveis e reportam `status="invalid"` com `reason="range"`.',
      en: 'Use `value`, `onValueChange`, `min`, `max`, and `allowNegative={false}` to validate bounds without clamping user input. Out-of-range values stay editable and report `status="invalid"` with `reason="range"`.',
    },
    code: currencyInputControlledCode,
    preview: CurrencyInputControlledExample,
  },
  {
    id: "composition-and-states",
    title: {
      "pt-BR": "Composição com InputGroup e estados",
      en: "InputGroup composition and states",
    },
    description: {
      "pt-BR":
        "Quando colocado dentro de um `InputGroup.Root`, `CurrencyInput` reutiliza o grupo existente para adicionar sufixos ou ações sem bordas duplicadas. Também aceita `size`, `tone`, `rounded`, `disabled` e `readOnly`.",
      en: "Inside an existing `InputGroup.Root`, `CurrencyInput` joins the group directly so you can add suffixes or actions without nested borders. It also supports `size`, `tone`, `rounded`, `disabled`, and `readOnly`.",
    },
    code: currencyInputCompositionCode,
    preview: CurrencyInputCompositionExample,
  },
];
