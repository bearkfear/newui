import { Badge, Button, Counter, Text } from "@egcs/newui";
import { Tabs } from "@egcs/newui/navigation";
import { Bell, CreditCard, Sparkles } from "lucide-solid";
import { createSignal, For } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  tabsCopy,
  tabsLayoutControlledCode,
  tabsRichCode,
  tabsTonesSizesCode,
  tabsVariantsCode,
} from "./tabs-copy";

export { tabsUsageCode } from "./tabs-copy";

const variants = ["underline", "boxed", "toggle", "rounded", "segmented"] as const;
const tones = ["neutral", "primary", "info", "success", "warning", "danger"] as const;
const sizes = ["sm", "md", "lg", "xl"] as const;

export function Example(props: { locale: Locales }) {
  const text = () => tabsCopy[props.locale];

  return (
    <Tabs.Root defaultValue="overview" variant="segmented" class="w-full max-w-lg">
      <Tabs.List aria-label={text().sections}>
        <Tabs.Trigger value="overview">{text().overview}</Tabs.Trigger>
        <Tabs.Trigger value="activity">{text().activity}</Tabs.Trigger>
        <Tabs.Trigger value="settings">{text().settings}</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">{text().overviewBody}</Tabs.Content>
      <Tabs.Content value="activity">{text().activityBody}</Tabs.Content>
      <Tabs.Content value="settings">{text().settingsBody}</Tabs.Content>
    </Tabs.Root>
  );
}

function TabsVariantsExample(props: { locale: Locales }) {
  const text = () => tabsCopy[props.locale];
  const labelFor = (variant: (typeof variants)[number]) =>
    ({
      underline: text().variantUnderline,
      boxed: text().variantBoxed,
      toggle: text().variantToggle,
      rounded: text().variantRounded,
      segmented: text().variantSegmented,
    })[variant];

  return (
    <div class="grid w-full max-w-2xl gap-5">
      <For each={variants}>
        {(variant) => (
          <div class="grid gap-2">
            <Text size="7" tone="muted" class="m-0 font-mono">
              {labelFor(variant)}
            </Text>
            <Tabs.Root defaultValue="details" variant={variant}>
              <Tabs.List aria-label={labelFor(variant)}>
                <Tabs.Trigger value="details">{text().tabDetails}</Tabs.Trigger>
                <Tabs.Trigger value="history">{text().tabHistory}</Tabs.Trigger>
                <Tabs.Trigger value="logs">{text().tabLogs}</Tabs.Trigger>
              </Tabs.List>
              <Tabs.Content value="details">{text().overviewBody}</Tabs.Content>
              <Tabs.Content value="history">{text().activityBody}</Tabs.Content>
              <Tabs.Content value="logs">{text().settingsBody}</Tabs.Content>
            </Tabs.Root>
          </div>
        )}
      </For>
    </div>
  );
}

function TabsTonesSizesExample(props: { locale: Locales }) {
  const text = () => tabsCopy[props.locale];

  return (
    <div class="grid w-full max-w-2xl gap-6">
      <div class="grid gap-3">
        <Text size="6" class="m-0 font-medium">
          {text().tonesHeading}
        </Text>
        <div class="flex flex-wrap gap-3">
          <For each={tones}>
            {(tone) => (
              <Tabs.Root defaultValue="details" variant="toggle" tone={tone} size="sm">
                <Tabs.List aria-label={tone}>
                  <Tabs.Trigger value="details">{tone}</Tabs.Trigger>
                  <Tabs.Trigger value="history">{text().tabHistory}</Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="details" class="sr-only">
                  {tone}
                </Tabs.Content>
                <Tabs.Content value="history" class="sr-only">
                  {text().tabHistory}
                </Tabs.Content>
              </Tabs.Root>
            )}
          </For>
        </div>
      </div>
      <div class="grid gap-3">
        <Text size="6" class="m-0 font-medium">
          {text().sizesHeading}
        </Text>
        <div class="grid gap-3">
          <For each={sizes}>
            {(size) => (
              <Tabs.Root defaultValue="details" variant="underline" size={size}>
                <Tabs.List aria-label={size}>
                  <Tabs.Trigger value="details">{`${text().tabDetails} (${size})`}</Tabs.Trigger>
                  <Tabs.Trigger value="history">{text().tabHistory}</Tabs.Trigger>
                  <Tabs.Trigger value="logs">{text().tabLogs}</Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="details" class="sr-only">
                  {`${text().tabDetails} (${size})`}
                </Tabs.Content>
                <Tabs.Content value="history" class="sr-only">
                  {text().tabHistory}
                </Tabs.Content>
                <Tabs.Content value="logs" class="sr-only">
                  {text().tabLogs}
                </Tabs.Content>
              </Tabs.Root>
            )}
          </For>
        </div>
      </div>
    </div>
  );
}

function TabsRichExample(props: { locale: Locales }) {
  const text = () => tabsCopy[props.locale];
  const [unread, setUnread] = createSignal(4);

  return (
    <Tabs.Root defaultValue="inbox" variant="boxed" class="w-full max-w-xl">
      <Tabs.List aria-label={text().richListLabel}>
        <Tabs.Trigger value="inbox">
          <Bell size={16} aria-hidden="true" />
          {text().inbox}
          <Counter value={unread()} tone="danger" size="sm" label={text().inboxUnread(unread())} />
        </Tabs.Trigger>
        <Tabs.Trigger value="releases">
          <Sparkles size={16} aria-hidden="true" />
          {text().releases}
          <Badge variant="soft" tone="info" size="sm">
            {text().betaTag}
          </Badge>
        </Tabs.Trigger>
        <Tabs.Trigger value="billing" disabled>
          <CreditCard size={16} aria-hidden="true" />
          {text().billing}
          <Badge variant="soft" tone="warning" size="sm">
            Pro
          </Badge>
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="inbox">
        <div class="grid gap-3">
          <Text size="6" class="m-0">
            {text().inboxBody(unread())}
          </Text>
          <div class="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => setUnread((n) => n + 1)}>
              {text().addAlert}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setUnread(0)}>
              {text().markRead}
            </Button>
          </div>
        </div>
      </Tabs.Content>
      <Tabs.Content value="releases">{text().releasesBody}</Tabs.Content>
      <Tabs.Content value="billing">{text().billingBody}</Tabs.Content>
    </Tabs.Root>
  );
}

function TabsLayoutControlledExample(props: { locale: Locales }) {
  const text = () => tabsCopy[props.locale];
  const [active, setActive] = createSignal("overview");

  return (
    <div class="grid w-full max-w-2xl gap-6">
      <div class="grid gap-2">
        <Text size="7" tone="muted" class="m-0 font-mono">
          {text().alignCenter}
        </Text>
        <Tabs.Root defaultValue="details" align="center" variant="underline">
          <Tabs.List aria-label={text().alignCenter}>
            <Tabs.Trigger value="details">{text().tabDetails}</Tabs.Trigger>
            <Tabs.Trigger value="history">{text().tabHistory}</Tabs.Trigger>
            <Tabs.Trigger value="logs">{text().tabLogs}</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="details">{text().overviewBody}</Tabs.Content>
          <Tabs.Content value="history">{text().activityBody}</Tabs.Content>
          <Tabs.Content value="logs">{text().settingsBody}</Tabs.Content>
        </Tabs.Root>
      </div>
      <div class="grid gap-2">
        <Text size="7" tone="muted" class="m-0 font-mono">
          {text().alignEnd}
        </Text>
        <Tabs.Root defaultValue="details" align="end" variant="underline">
          <Tabs.List aria-label={text().alignEnd}>
            <Tabs.Trigger value="details">{text().tabDetails}</Tabs.Trigger>
            <Tabs.Trigger value="history">{text().tabHistory}</Tabs.Trigger>
            <Tabs.Trigger value="logs">{text().tabLogs}</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="details">{text().overviewBody}</Tabs.Content>
          <Tabs.Content value="history">{text().activityBody}</Tabs.Content>
          <Tabs.Content value="logs">{text().settingsBody}</Tabs.Content>
        </Tabs.Root>
      </div>
      <div class="grid gap-3">
        <Text size="7" tone="muted" class="m-0 font-mono">
          {`${text().fullWidthLabel} · ${text().controlledHeading}`}
        </Text>
        <Tabs.Root
          value={active()}
          onValueChange={(details) => setActive(details.value)}
          activationMode="manual"
          fullWidth
          variant="underline"
        >
          <Tabs.List aria-label={text().sections}>
            <Tabs.Trigger value="overview">{text().overview}</Tabs.Trigger>
            <Tabs.Trigger value="activity">{text().activity}</Tabs.Trigger>
            <Tabs.Trigger value="settings">{text().settings}</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="overview">{text().overviewBody}</Tabs.Content>
          <Tabs.Content value="activity">{text().activityBody}</Tabs.Content>
          <Tabs.Content value="settings">{text().settingsBody}</Tabs.Content>
        </Tabs.Root>
        <Text size="7" tone="muted" class="m-0">
          {text().controlledHint}
        </Text>
        <div class="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => setActive("overview")}>
            {text().jumpOverview}
          </Button>
          <Button size="sm" variant="outline" onClick={() => setActive("activity")}>
            {text().jumpActivity}
          </Button>
          <Button size="sm" variant="outline" onClick={() => setActive("settings")}>
            {text().jumpSettings}
          </Button>
          <Text role="status" size="7" tone="muted" class="m-0 font-mono">
            {`${text().activeTabPrefix} ${active()}`}
          </Text>
        </div>
      </div>
    </div>
  );
}

export const tabsExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "variants",
    title: { "pt-BR": "Variantes visuais", en: "Visual variants" },
    description: {
      "pt-BR":
        "Escolha entre `underline` (padrão), `boxed`, `toggle`, `rounded` e `segmented` conforme a hierarquia da interface.",
      en: "Choose between `underline` (default), `boxed`, `toggle`, `rounded`, and `segmented` to match the interface hierarchy.",
    },
    code: tabsVariantsCode,
    preview: TabsVariantsExample,
  },
  {
    id: "tones-and-sizes",
    title: { "pt-BR": "Tons e tamanhos", en: "Tones and sizes" },
    description: {
      "pt-BR":
        "Combine os seis tons (`neutral`, `primary`, `info`, `success`, `warning`, `danger`) com quatro tamanhos (`sm`, `md`, `lg`, `xl`).",
      en: "Combine all six tones (`neutral`, `primary`, `info`, `success`, `warning`, `danger`) with four sizes (`sm`, `md`, `lg`, `xl`).",
    },
    code: tabsTonesSizesCode,
    preview: TabsTonesSizesExample,
  },
  {
    id: "rich-triggers",
    title: {
      "pt-BR": "Gatilhos com ícones, contadores, badges e desabilitado",
      en: "Rich triggers with icons, counters, badges, and disabled state",
    },
    description: {
      "pt-BR":
        '`Tabs.Trigger` aceita ícones decorativos (`aria-hidden="true"`), `Counter` e `Badge`. Gatilhos desabilitados neutralizam automaticamente as cores dos badges e contadores internos.',
      en: '`Tabs.Trigger` accepts decorative icons (`aria-hidden="true"`), `Counter`, and `Badge`. Disabled triggers automatically neutralize nested badge and counter colors.',
    },
    code: tabsRichCode,
    preview: TabsRichExample,
  },
  {
    id: "layout-and-controlled",
    title: {
      "pt-BR": "Alinhamento, largura total e ativação manual controlada",
      en: "Alignment, full width, and controlled manual activation",
    },
    description: {
      "pt-BR":
        'Use `align` (`start`, `center`, `end`) ou `fullWidth` para distribuir os gatilhos. Com `value`, `onValueChange` e `activationMode="manual"`, as setas apenas movem o foco até o usuário confirmar com Enter ou Espaço.',
      en: 'Use `align` (`start`, `center`, `end`) or `fullWidth` to distribute triggers. With `value`, `onValueChange`, and `activationMode="manual"`, arrow keys only move focus until the user confirms with Enter or Space.',
    },
    code: tabsLayoutControlledCode,
    preview: TabsLayoutControlledExample,
  },
];
