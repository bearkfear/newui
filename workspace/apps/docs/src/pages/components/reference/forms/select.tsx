import { Button, Text } from "@egcs/newui";
import { createListCollection, Field, Select } from "@egcs/newui/forms";
import { createMemo, createSignal, For } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  selectCopy,
  selectGroupsCode,
  selectMultipleCode,
  selectSizesTonesCode,
  selectStatesCode,
} from "./select-copy";

export { selectUsageCode } from "./select-copy";

const stackItems = [
  { label: "SolidJS", value: "solid" },
  { label: "TypeScript", value: "ts" },
  { label: "Tailwind CSS", value: "tailwind" },
  { label: "Ark UI", value: "ark" },
  { label: "Vite", value: "vite" },
];

const selectTones = ["neutral", "primary", "info", "success", "warning", "danger"] as const;

function useCountryCollection(locale: () => Locales) {
  return createMemo(() => {
    const text = selectCopy[locale()];
    return createListCollection({
      items: [
        { label: text.brazil, value: "br" },
        { label: text.chile, value: "cl" },
        { label: text.mexico, value: "mx" },
        { label: text.colombia, value: "co" },
      ],
    });
  });
}

export function Example(props: { locale?: Locales }) {
  const locale = () => props.locale ?? "pt-BR";
  const text = () => selectCopy[locale()];
  const countries = useCountryCollection(locale);

  return (
    <Field.Root style={{ width: "min(100%, 22rem)" }}>
      <Field.Label>{text().countryLabel}</Field.Label>
      <Select.Root collection={countries()} name="country" defaultValue={["br"]}>
        <Select.Trigger>
          <Select.ValueText placeholder={text().countryPlaceholder} />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Content>
          <For each={countries().items}>
            {(item) => (
              <Select.Item item={item}>
                <Select.ItemText>{item.label}</Select.ItemText>
                <Select.ItemIndicator />
              </Select.Item>
            )}
          </For>
        </Select.Content>
      </Select.Root>
    </Field.Root>
  );
}

function SelectMultipleExample(props: { locale: Locales }) {
  const text = () => selectCopy[props.locale];
  const stack = createListCollection({ items: stackItems });
  const [selected, setSelected] = createSignal<string[]>(["solid", "ts"]);

  return (
    <div class="grid w-full max-w-sm gap-3">
      <Field.Root style={{ width: "100%" }}>
        <Field.Label>{text().stackLabel}</Field.Label>
        <Select.Root
          collection={stack}
          name="stack"
          multiple
          closeOnSelect={false}
          value={selected()}
          onValueChange={(details) => setSelected(details.value)}
        >
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder={text().stackPlaceholder} />
              <Select.Indicator />
            </Select.Trigger>
            <Select.ClearTrigger aria-label={text().clearLabel} />
          </Select.Control>
          <Select.Content>
            <For each={stack.items}>
              {(item) => (
                <Select.Item item={item}>
                  <Select.ItemText>{item.label}</Select.ItemText>
                  <Select.ItemIndicator />
                </Select.Item>
              )}
            </For>
          </Select.Content>
        </Select.Root>
      </Field.Root>

      <Text role="status" size="7" tone="muted" class="m-0">
        {`${text().selectedValues}: ${selected().length ? selected().join(", ") : text().noneSelected}`}
      </Text>
    </div>
  );
}

function SelectGroupsExample(props: { locale: Locales }) {
  const text = () => selectCopy[props.locale];

  const americas = createMemo(() => [
    { label: text().saEast, value: "sa-east-1", disabled: false },
    { label: text().usEast, value: "us-east-1", disabled: false },
    { label: text().saWestDisabled, value: "sa-west-1", disabled: true },
  ]);

  const europe = createMemo(() => [
    { label: text().euWest, value: "eu-west-1", disabled: false },
    { label: text().euCentral, value: "eu-central-1", disabled: false },
  ]);

  const regions = createMemo(() =>
    createListCollection({
      items: [...americas(), ...europe()],
      isItemDisabled: (item) => item.disabled,
    }),
  );

  return (
    <Field.Root style={{ width: "min(100%, 22rem)" }}>
      <Field.Label>{text().regionLabel}</Field.Label>
      <Select.Root collection={regions()} name="region" defaultValue={["sa-east-1"]}>
        <Select.Trigger>
          <Select.ValueText placeholder={text().regionPlaceholder} />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Content>
          <Select.Group>
            <Select.GroupLabel>{text().americasGroup}</Select.GroupLabel>
            <For each={americas()}>
              {(item) => (
                <Select.Item item={item}>
                  <Select.ItemText>{item.label}</Select.ItemText>
                  <Select.ItemIndicator />
                </Select.Item>
              )}
            </For>
          </Select.Group>
          <Select.Group>
            <Select.GroupLabel>{text().europeGroup}</Select.GroupLabel>
            <For each={europe()}>
              {(item) => (
                <Select.Item item={item}>
                  <Select.ItemText>{item.label}</Select.ItemText>
                  <Select.ItemIndicator />
                </Select.Item>
              )}
            </For>
          </Select.Group>
        </Select.Content>
      </Select.Root>
    </Field.Root>
  );
}

function SelectSizesTonesExample(props: { locale: Locales }) {
  const locale = () => props.locale;
  const text = () => selectCopy[locale()];
  const countries = useCountryCollection(locale);

  return (
    <div class="grid w-full gap-6">
      <div class="grid gap-3">
        <Text size="7" tone="muted" class="m-0">
          {text().sizesCaption}
        </Text>
        <div class="grid gap-3 sm:grid-cols-2">
          <Field.Root>
            <Field.Label>{text().sizeSm}</Field.Label>
            <Select.Root collection={countries()} size="sm" defaultValue={["br"]}>
              <Select.Trigger>
                <Select.ValueText placeholder={text().countryPlaceholder} />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Content>
                <For each={countries().items}>
                  {(item) => (
                    <Select.Item item={item}>
                      <Select.ItemText>{item.label}</Select.ItemText>
                      <Select.ItemIndicator />
                    </Select.Item>
                  )}
                </For>
              </Select.Content>
            </Select.Root>
          </Field.Root>

          <Field.Root>
            <Field.Label>{text().sizeMd}</Field.Label>
            <Select.Root collection={countries()} size="md" defaultValue={["cl"]}>
              <Select.Trigger>
                <Select.ValueText placeholder={text().countryPlaceholder} />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Content>
                <For each={countries().items}>
                  {(item) => (
                    <Select.Item item={item}>
                      <Select.ItemText>{item.label}</Select.ItemText>
                      <Select.ItemIndicator />
                    </Select.Item>
                  )}
                </For>
              </Select.Content>
            </Select.Root>
          </Field.Root>

          <Field.Root>
            <Field.Label>{text().sizeLg}</Field.Label>
            <Select.Root collection={countries()} size="lg" defaultValue={["mx"]}>
              <Select.Trigger>
                <Select.ValueText placeholder={text().countryPlaceholder} />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Content>
                <For each={countries().items}>
                  {(item) => (
                    <Select.Item item={item}>
                      <Select.ItemText>{item.label}</Select.ItemText>
                      <Select.ItemIndicator />
                    </Select.Item>
                  )}
                </For>
              </Select.Content>
            </Select.Root>
          </Field.Root>

          <Field.Root>
            <Field.Label>{text().sizeRounded}</Field.Label>
            <Select.Root collection={countries()} size="lg" rounded defaultValue={["co"]}>
              <Select.Trigger>
                <Select.ValueText placeholder={text().countryPlaceholder} />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Content>
                <For each={countries().items}>
                  {(item) => (
                    <Select.Item item={item}>
                      <Select.ItemText>{item.label}</Select.ItemText>
                      <Select.ItemIndicator />
                    </Select.Item>
                  )}
                </For>
              </Select.Content>
            </Select.Root>
          </Field.Root>
        </div>
      </div>

      <div class="grid gap-3">
        <Text size="7" tone="muted" class="m-0">
          {text().tonesCaption}
        </Text>
        <div class="grid gap-3 sm:grid-cols-3">
          <For each={selectTones}>
            {(tone) => (
              <Select.Root collection={countries()} tone={tone} defaultValue={["br"]}>
                <Select.Trigger aria-label={`tone ${tone}`}>
                  <Select.ValueText placeholder={tone} />
                  <Select.Indicator />
                </Select.Trigger>
                <Select.Content>
                  <For each={countries().items}>
                    {(item) => (
                      <Select.Item item={item}>
                        <Select.ItemText>{item.label}</Select.ItemText>
                        <Select.ItemIndicator />
                      </Select.Item>
                    )}
                  </For>
                </Select.Content>
              </Select.Root>
            )}
          </For>
        </div>
      </div>
    </div>
  );
}

function SelectStatesExample(props: { locale: Locales }) {
  const locale = () => props.locale;
  const text = () => selectCopy[locale()];
  const countries = useCountryCollection(locale);
  const [loading, setLoading] = createSignal(true);

  return (
    <div class="grid w-full gap-5">
      <div class="grid gap-2" style={{ width: "min(100%, 22rem)" }}>
        <Field.Root loading={loading()}>
          <Field.Label>{text().loadingLabel}</Field.Label>
          <Select.Root collection={countries()} defaultValue={["br"]}>
            <Select.Trigger>
              <Select.ValueText placeholder={text().countryPlaceholder} />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Content>
              <For each={countries().items}>
                {(item) => (
                  <Select.Item item={item}>
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator />
                  </Select.Item>
                )}
              </For>
            </Select.Content>
          </Select.Root>
        </Field.Root>
        <div>
          <Button size="sm" variant="outline" onClick={() => setLoading((v) => !v)}>
            {loading() ? text().toggleLoadingOff : text().toggleLoadingOn}
          </Button>
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <Field.Root valid>
          <Field.Label>{text().validLabel}</Field.Label>
          <Select.Root collection={countries()} defaultValue={["br"]}>
            <Select.Trigger>
              <Select.ValueText placeholder={text().countryPlaceholder} />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Content>
              <For each={countries().items}>
                {(item) => (
                  <Select.Item item={item}>
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator />
                  </Select.Item>
                )}
              </For>
            </Select.Content>
          </Select.Root>
          <Field.SuccessText>{text().validText}</Field.SuccessText>
        </Field.Root>

        <Field.Root invalid>
          <Field.Label>{text().invalidLabel}</Field.Label>
          <Select.Root collection={countries()}>
            <Select.Trigger>
              <Select.ValueText placeholder={text().countryPlaceholder} />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Content>
              <For each={countries().items}>
                {(item) => (
                  <Select.Item item={item}>
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator />
                  </Select.Item>
                )}
              </For>
            </Select.Content>
          </Select.Root>
          <Field.ErrorText>{text().invalidText}</Field.ErrorText>
        </Field.Root>

        <Field.Root disabled>
          <Field.Label>{text().disabledLabel}</Field.Label>
          <Select.Root collection={countries()} defaultValue={["br"]}>
            <Select.Trigger>
              <Select.ValueText placeholder={text().countryPlaceholder} />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Content>
              <For each={countries().items}>
                {(item) => (
                  <Select.Item item={item}>
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator />
                  </Select.Item>
                )}
              </For>
            </Select.Content>
          </Select.Root>
        </Field.Root>

        <Field.Root readOnly>
          <Field.Label>{text().readOnlyLabel}</Field.Label>
          <Select.Root collection={countries()} defaultValue={["cl"]}>
            <Select.Trigger>
              <Select.ValueText placeholder={text().countryPlaceholder} />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Content>
              <For each={countries().items}>
                {(item) => (
                  <Select.Item item={item}>
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator />
                  </Select.Item>
                )}
              </For>
            </Select.Content>
          </Select.Root>
        </Field.Root>
      </div>
    </div>
  );
}

export const selectExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "multiple-and-clear",
    title: {
      "pt-BR": "Seleção múltipla e botão limpar",
      en: "Multiple selection and clear trigger",
    },
    description: {
      "pt-BR":
        "Ative `multiple` para escolher vários itens e `closeOnSelect={false}` para manter a lista aberta entre escolhas. Posicione `Select.ClearTrigger` ao lado de `Select.Trigger` dentro de `Select.Control` (sem aninhar botões).",
      en: "Enable `multiple` for multi-selection and `closeOnSelect={false}` to keep the list open between choices. Place `Select.ClearTrigger` beside `Select.Trigger` inside `Select.Control` without nesting buttons.",
    },
    code: selectMultipleCode,
    preview: SelectMultipleExample,
  },
  {
    id: "groups-and-disabled",
    title: { "pt-BR": "Grupos e itens desabilitados", en: "Groups and disabled items" },
    description: {
      "pt-BR":
        "Organize opções relacionadas com `Select.Group` e `Select.GroupLabel`. Use `isItemDisabled` em `createListCollection` para marcar opções indisponíveis.",
      en: "Organize related options with `Select.Group` and `Select.GroupLabel`. Use `isItemDisabled` in `createListCollection` to mark unavailable items.",
    },
    code: selectGroupsCode,
    preview: SelectGroupsExample,
  },
  {
    id: "sizes-and-tones",
    title: { "pt-BR": "Tamanhos, rounded e tons", en: "Sizes, rounded, and tones" },
    description: {
      "pt-BR":
        "`Select.Root` aceita `size` (`sm`, `md`, `lg`), `rounded` e os seis tons semânticos compartilhados com os demais campos de texto.",
      en: "`Select.Root` accepts `size` (`sm`, `md`, `lg`), `rounded`, and the six semantic tones shared across text-like form controls.",
    },
    code: selectSizesTonesCode,
    preview: SelectSizesTonesExample,
  },
  {
    id: "states",
    title: { "pt-BR": "Estados e carregamento", en: "States and loading" },
    description: {
      "pt-BR":
        "`loading` troca o ícone de `Select.Indicator` por um indicador de carregamento sem impedir o uso. `valid`, `invalid`, `disabled` e `readOnly` podem ser definidos no `Select.Root` ou herdados de `Field.Root`.",
      en: "`loading` swaps `Select.Indicator` for a loading spinner without disabling interaction. `valid`, `invalid`, `disabled`, and `readOnly` can be set on `Select.Root` or inherited from `Field.Root`.",
    },
    code: selectStatesCode,
    preview: SelectStatesExample,
  },
];
