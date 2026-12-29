import { Text } from "@egcs/newui";
import { Button } from "@egcs/newui/actions";
import { Field, Input, InputGroup } from "@egcs/newui/forms";
import { Check, Copy, Eye, EyeOff, Globe, Lock, Mail, Search, X } from "lucide-solid";
import { createSignal, For, Show } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  inputGroupActionsCode,
  inputGroupAddonsCode,
  inputGroupCopy,
  inputGroupSizesTonesCode,
  inputGroupStatesCode,
} from "./input-group-copy";

export { inputGroupUsageCode } from "./input-group-copy";

const tones = ["neutral", "primary", "info", "success", "warning", "danger"] as const;

export function Example(props: { locale: Locales }) {
  const text = () => inputGroupCopy[props.locale];
  const [filter, setFilter] = createSignal("newui");

  return (
    <Field.Root style={{ width: "min(100%, 24rem)" }}>
      <Field.Label>{text().filterLabel}</Field.Label>
      <InputGroup.Root>
        <InputGroup.Icon>
          <Search size={16} />
        </InputGroup.Icon>
        <Input
          type="text"
          value={filter()}
          placeholder={text().filterPlaceholder}
          onInput={(event) => setFilter(event.currentTarget.value)}
        />
        <Show when={filter()}>
          <InputGroup.Action>
            <Button
              variant="ghost"
              tone="neutral"
              iconOnly
              aria-label={text().clearFilter}
              onClick={() => setFilter("")}
            >
              <X size={14} />
            </Button>
          </InputGroup.Action>
        </Show>
      </InputGroup.Root>
    </Field.Root>
  );
}

function InputGroupAddonsExample(props: { locale: Locales }) {
  const text = () => inputGroupCopy[props.locale];

  return (
    <div class="grid gap-4" style={{ width: "min(100%, 36rem)" }}>
      <Field.Root>
        <Field.Label>{text().domainLabel}</Field.Label>
        <InputGroup.Root>
          <InputGroup.Addon placement="start">https://</InputGroup.Addon>
          <Input defaultValue="docs" />
          <InputGroup.Addon placement="end">.egcs.dev</InputGroup.Addon>
        </InputGroup.Root>
        <Field.Description>{text().domainDesc}</Field.Description>
      </Field.Root>
      <div class="grid gap-4 sm:grid-cols-2">
        <Field.Root>
          <Field.Label>{text().handleLabel}</Field.Label>
          <InputGroup.Root>
            <InputGroup.Addon>@</InputGroup.Addon>
            <Input placeholder={text().handlePlaceholder} />
          </InputGroup.Root>
        </Field.Root>
        <Field.Root>
          <Field.Label>{text().weightLabel}</Field.Label>
          <InputGroup.Root>
            <Input inputMode="decimal" placeholder={text().weightPlaceholder} />
            <InputGroup.Addon placement="end">kg</InputGroup.Addon>
          </InputGroup.Root>
        </Field.Root>
      </div>
    </div>
  );
}

function InputGroupActionsExample(props: { locale: Locales }) {
  const text = () => inputGroupCopy[props.locale];
  const [revealed, setRevealed] = createSignal(false);
  const [search, setSearch] = createSignal("");
  const [filterQuery, setFilterQuery] = createSignal("status:ativo");
  const [appliedFilter, setAppliedFilter] = createSignal("");

  return (
    <div class="grid gap-5" style={{ width: "min(100%, 34rem)" }}>
      <Field.Root>
        <Field.Label>{text().passwordLabel}</Field.Label>
        <InputGroup.Root>
          <InputGroup.Icon>
            <Lock size={16} />
          </InputGroup.Icon>
          <Input
            type={revealed() ? "text" : "password"}
            defaultValue="nui-secret-42"
            placeholder={text().passwordPlaceholder}
          />
          <InputGroup.Action>
            <Button
              variant="ghost"
              tone="neutral"
              iconOnly
              aria-label={revealed() ? text().hidePassword : text().showPassword}
              aria-pressed={revealed()}
              onClick={() => setRevealed((prev) => !prev)}
            >
              {revealed() ? <EyeOff size={16} /> : <Eye size={16} />}
            </Button>
          </InputGroup.Action>
        </InputGroup.Root>
      </Field.Root>
      <form
        class="grid gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          const query = new FormData(event.currentTarget).get("query");
          if (typeof query === "string") setSearch(query.trim());
        }}
      >
        <Field.Root>
          <Field.Label>{text().searchLabel}</Field.Label>
          <InputGroup.Root attached>
            <InputGroup.Icon>
              <Search size={16} />
            </InputGroup.Icon>
            <Input name="query" type="search" placeholder={text().searchPlaceholder} required />
            <InputGroup.Action>
              <Button type="submit">{text().searchButton}</Button>
            </InputGroup.Action>
          </InputGroup.Root>
        </Field.Root>
        <Show when={search()}>
          <Text role="status" size="7" tone="muted" class="m-0">
            {text().searchSubmitted(search())}
          </Text>
        </Show>
      </form>
      <div class="grid gap-2">
        <Field.Root>
          <Field.Label>{text().leadingActionLabel}</Field.Label>
          <InputGroup.Root attached>
            <InputGroup.Action placement="start">
              <Button
                type="button"
                variant="outline"
                tone="neutral"
                onClick={() => setAppliedFilter(filterQuery().trim())}
              >
                {text().leadingActionButton}
              </Button>
            </InputGroup.Action>
            <Input
              value={filterQuery()}
              placeholder={text().leadingActionPlaceholder}
              onInput={(event) => setFilterQuery(event.currentTarget.value)}
            />
          </InputGroup.Root>
        </Field.Root>
        <Show when={appliedFilter()}>
          <Text role="status" size="7" tone="muted" class="m-0">
            {text().leadingActionStatus(appliedFilter())}
          </Text>
        </Show>
      </div>
    </div>
  );
}

function InputGroupSizesTonesExample(props: { locale: Locales }) {
  const text = () => inputGroupCopy[props.locale];

  return (
    <div class="grid gap-6" style={{ width: "min(100%, 40rem)" }}>
      <div class="grid gap-3">
        <Text size="6" class="m-0 font-medium">
          {text().sizesHeading}
        </Text>
        <div class="grid gap-3 sm:grid-cols-2">
          <Field.Root>
            <Field.Label>{text().sizeSm}</Field.Label>
            <InputGroup.Root size="sm">
              <InputGroup.Icon>
                <Search size={14} />
              </InputGroup.Icon>
              <Input defaultValue={text().sizeSm} />
            </InputGroup.Root>
          </Field.Root>
          <Field.Root>
            <Field.Label>{text().sizeMd}</Field.Label>
            <InputGroup.Root size="md">
              <InputGroup.Icon>
                <Search size={16} />
              </InputGroup.Icon>
              <Input defaultValue={text().sizeMd} />
            </InputGroup.Root>
          </Field.Root>
          <Field.Root>
            <Field.Label>{text().sizeLg}</Field.Label>
            <InputGroup.Root size="lg">
              <InputGroup.Icon>
                <Search size={18} />
              </InputGroup.Icon>
              <Input defaultValue={text().sizeLg} />
            </InputGroup.Root>
          </Field.Root>
          <Field.Root>
            <Field.Label>{text().sizeLgRounded}</Field.Label>
            <InputGroup.Root size="lg" rounded>
              <InputGroup.Icon>
                <Globe size={18} />
              </InputGroup.Icon>
              <Input defaultValue={text().sizeLgRounded} />
              <InputGroup.Action>
                <Button variant="ghost" tone="neutral" iconOnly aria-label={text().clearFilter}>
                  <X size={16} />
                </Button>
              </InputGroup.Action>
            </InputGroup.Root>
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
                <InputGroup.Root tone={tone}>
                  <InputGroup.Addon>https://</InputGroup.Addon>
                  <Input defaultValue={`tone="${tone}"`} />
                </InputGroup.Root>
              </Field.Root>
            )}
          </For>
        </div>
      </div>
    </div>
  );
}

function InputGroupStatesExample(props: { locale: Locales }) {
  const text = () => inputGroupCopy[props.locale];
  const [checking, setChecking] = createSignal(true);
  const [copied, setCopied] = createSignal(false);

  return (
    <div class="grid gap-4 sm:grid-cols-2" style={{ width: "min(100%, 40rem)" }}>
      <div class="grid gap-2 sm:col-span-2">
        <Field.Root loading={checking()}>
          <Field.Label>{text().loadingLabel}</Field.Label>
          <InputGroup.Root>
            <InputGroup.Icon>
              <Mail size={16} />
            </InputGroup.Icon>
            <Input defaultValue="ana@egcs.dev" />
            <InputGroup.Loading label={text().loadingAria} />
          </InputGroup.Root>
          <Field.Description>{text().loadingDesc}</Field.Description>
        </Field.Root>
        <div>
          <Button
            size="sm"
            variant="outline"
            tone="neutral"
            onClick={() => setChecking((prev) => !prev)}
          >
            {text().toggleLoading(checking())}
          </Button>
        </div>
      </div>
      <Field.Root valid>
        <Field.Label>{text().validLabel}</Field.Label>
        <InputGroup.Root>
          <InputGroup.Addon>https://</InputGroup.Addon>
          <Input defaultValue="newui.egcs.dev" />
        </InputGroup.Root>
        <Field.SuccessText>{text().validHint}</Field.SuccessText>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>{text().invalidLabel}</Field.Label>
        <InputGroup.Root>
          <InputGroup.Addon>https://</InputGroup.Addon>
          <Input defaultValue="espaco invalido" />
        </InputGroup.Root>
        <Field.ErrorText>{text().invalidError}</Field.ErrorText>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>{text().disabledLabel}</Field.Label>
        <InputGroup.Root attached>
          <Input defaultValue="org_01J9X8K2" />
          <InputGroup.Action>
            <Button variant="outline" tone="neutral">
              {text().disabledAction}
            </Button>
          </InputGroup.Action>
        </InputGroup.Root>
      </Field.Root>
      <Field.Root readOnly>
        <Field.Label>{text().readOnlyLabel}</Field.Label>
        <InputGroup.Root>
          <Input defaultValue="pk_live_01J9X8K2" />
          <InputGroup.Action>
            <Button
              variant="ghost"
              tone="neutral"
              iconOnly
              aria-label={copied() ? text().readOnlyCopied : text().readOnlyCopy}
              onClick={() => setCopied((prev) => !prev)}
            >
              {copied() ? <Check size={16} /> : <Copy size={16} />}
            </Button>
          </InputGroup.Action>
        </InputGroup.Root>
      </Field.Root>
    </div>
  );
}

export const inputGroupExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "addons",
    title: { "pt-BR": "Addons de prefixo e sufixo", en: "Prefix and suffix addons" },
    description: {
      "pt-BR":
        'Use `InputGroup.Addon` com `placement="start"` ou `placement="end"` para protocolos, prefixos e unidades sem interferir no valor digitado.',
      en: 'Use `InputGroup.Addon` with `placement="start"` or `placement="end"` for protocols, prefixes, and units without altering the entered value.',
    },
    code: inputGroupAddonsCode,
    preview: InputGroupAddonsExample,
  },
  {
    id: "actions-and-attached",
    title: { "pt-BR": "Ações internas e acopladas", en: "Inset and attached actions" },
    description: {
      "pt-BR":
        "Ações ficam embutidas por padrão (como alternar visibilidade de senha) ou unidas à borda com `attached` no fim ou no início do campo.",
      en: "Actions sit inset by default (such as password visibility toggles) or flush against the border with `attached` at the trailing or leading edge.",
    },
    code: inputGroupActionsCode,
    preview: InputGroupActionsExample,
  },
  {
    id: "sizes-and-tones",
    title: { "pt-BR": "Tamanhos, rounded e tons", en: "Sizes, rounded, and tones" },
    description: {
      "pt-BR":
        "`InputGroup.Root` compartilha `size`, `rounded` e `tone` entre o campo, os addons, os ícones e os botões internos.",
      en: "`InputGroup.Root` shares `size`, `rounded`, and `tone` across the input, addons, icons, and inner action buttons.",
    },
    code: inputGroupSizesTonesCode,
    preview: InputGroupSizesTonesExample,
  },
  {
    id: "states-and-loading",
    title: { "pt-BR": "Estados e carregamento", en: "States and loading" },
    description: {
      "pt-BR":
        "Combine `loading` com `InputGroup.Loading`, além de `valid`, `invalid`, `disabled` e `readOnly` (que mantém ações independentes habilitadas).",
      en: "Combine `loading` with `InputGroup.Loading`, alongside `valid`, `invalid`, `disabled`, and `readOnly` (which keeps independent actions enabled).",
    },
    code: inputGroupStatesCode,
    preview: InputGroupStatesExample,
  },
];
