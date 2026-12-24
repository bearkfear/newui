import type { Locales } from "../../../../i18n/i18n-types";

export const tabsCopy = {
  "pt-BR": {
    sections: "Seções do projeto",
    overview: "Visão geral",
    activity: "Atividade",
    settings: "Configurações",
    overviewBody: "Resumo das entregas, metas e responsáveis do ciclo atual.",
    activityBody: "Últimos deploys, revisões de código e aprovações recentes.",
    settingsBody: "Permissões do time, integrações e preferências de notificação.",
    variantUnderline: "underline (padrão)",
    variantBoxed: "boxed",
    variantToggle: "toggle",
    variantRounded: "rounded",
    variantSegmented: "segmented",
    tabDetails: "Detalhes",
    tabHistory: "Histórico",
    tabLogs: "Logs",
    tonesHeading: 'Tons (variant="toggle")',
    sizesHeading: 'Tamanhos (variant="underline")',
    richListLabel: "Painel do workspace",
    inbox: "Notificações",
    inboxUnread: (count: number) => `${count} não lidas`,
    releases: "Releases",
    betaTag: "Beta",
    billing: "Faturamento",
    inboxBody: (count: number) =>
      count > 0
        ? `Você tem ${count} notificações pendentes para revisar.`
        : "Todas as notificações foram lidas.",
    addAlert: "Simular alerta",
    markRead: "Marcar como lidas",
    releasesBody: "Versão 0.5.1 publicada com correções de foco e navegação.",
    billingBody: "Acesso restrito a administradores da organização.",
    alignCenter: 'Centralizado (align="center")',
    alignEnd: 'Alinhado à direita (align="end")',
    fullWidthLabel: "Largura total (fullWidth)",
    controlledHeading: 'Controlado com activationMode="manual"',
    controlledHint:
      "Use as setas para mover o foco entre as abas e pressione Enter ou Espaço para trocar o painel.",
    activeTabPrefix: "Aba ativa:",
    jumpOverview: "Ir para Visão geral",
    jumpActivity: "Ir para Atividade",
    jumpSettings: "Ir para Configurações",
  },
  en: {
    sections: "Project sections",
    overview: "Overview",
    activity: "Activity",
    settings: "Settings",
    overviewBody: "Summary of deliverables, milestones, and owners for this cycle.",
    activityBody: "Latest deployments, code reviews, and recent approvals.",
    settingsBody: "Team permissions, integrations, and notification preferences.",
    variantUnderline: "underline (default)",
    variantBoxed: "boxed",
    variantToggle: "toggle",
    variantRounded: "rounded",
    variantSegmented: "segmented",
    tabDetails: "Details",
    tabHistory: "History",
    tabLogs: "Logs",
    tonesHeading: 'Tones (variant="toggle")',
    sizesHeading: 'Sizes (variant="underline")',
    richListLabel: "Workspace panel",
    inbox: "Notifications",
    inboxUnread: (count: number) => `${count} unread`,
    releases: "Releases",
    betaTag: "Beta",
    billing: "Billing",
    inboxBody: (count: number) =>
      count > 0
        ? `You have ${count} unread notifications waiting for review.`
        : "All notifications have been read.",
    addAlert: "Simulate alert",
    markRead: "Mark all read",
    releasesBody: "Version 0.5.1 shipped with focus and navigation fixes.",
    billingBody: "Restricted to organization administrators.",
    alignCenter: 'Centered (align="center")',
    alignEnd: 'End-aligned (align="end")',
    fullWidthLabel: "Full width (fullWidth)",
    controlledHeading: 'Controlled with activationMode="manual"',
    controlledHint:
      "Use arrow keys to move focus between tabs, then press Enter or Space to switch panels.",
    activeTabPrefix: "Active tab:",
    jumpOverview: "Go to Overview",
    jumpActivity: "Go to Activity",
    jumpSettings: "Go to Settings",
  },
} as const;

export function tabsUsageCode(locale: Locales) {
  const text = tabsCopy[locale];
  return `import { Tabs } from "@egcs/newui/navigation";

<Tabs.Root defaultValue="overview" variant="segmented">
  <Tabs.List aria-label="${text.sections}">
    <Tabs.Trigger value="overview">${text.overview}</Tabs.Trigger>
    <Tabs.Trigger value="activity">${text.activity}</Tabs.Trigger>
    <Tabs.Trigger value="settings">${text.settings}</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="overview">${text.overviewBody}</Tabs.Content>
  <Tabs.Content value="activity">${text.activityBody}</Tabs.Content>
  <Tabs.Content value="settings">${text.settingsBody}</Tabs.Content>
</Tabs.Root>`;
}

export function tabsVariantsCode(locale: Locales) {
  const text = tabsCopy[locale];
  return `const variants = ["underline", "boxed", "toggle", "rounded", "segmented"] as const;

<For each={variants}>
  {(variant) => (
    <Tabs.Root defaultValue="details" variant={variant}>
      <Tabs.List aria-label={variant}>
        <Tabs.Trigger value="details">${text.tabDetails}</Tabs.Trigger>
        <Tabs.Trigger value="history">${text.tabHistory}</Tabs.Trigger>
        <Tabs.Trigger value="logs">${text.tabLogs}</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="details">${text.overviewBody}</Tabs.Content>
      <Tabs.Content value="history">${text.activityBody}</Tabs.Content>
      <Tabs.Content value="logs">${text.settingsBody}</Tabs.Content>
    </Tabs.Root>
  )}
</For>`;
}

export function tabsTonesSizesCode(locale: Locales) {
  const text = tabsCopy[locale];
  return `{/* Tones */}
<Tabs.Root defaultValue="details" variant="toggle" tone="success">
  <Tabs.List aria-label="success">
    <Tabs.Trigger value="details">${text.tabDetails}</Tabs.Trigger>
    <Tabs.Trigger value="history">${text.tabHistory}</Tabs.Trigger>
  </Tabs.List>
</Tabs.Root>

{/* Sizes: sm | md | lg | xl */}
<Tabs.Root defaultValue="details" size="lg">
  <Tabs.List aria-label="lg">
    <Tabs.Trigger value="details">${text.tabDetails}</Tabs.Trigger>
    <Tabs.Trigger value="history">${text.tabHistory}</Tabs.Trigger>
  </Tabs.List>
</Tabs.Root>`;
}

export function tabsRichCode(locale: Locales) {
  const text = tabsCopy[locale];
  return `import { Badge, Button, Counter } from "@egcs/newui";
import { Tabs } from "@egcs/newui/navigation";
import { Bell, CreditCard, Sparkles } from "lucide-solid";
import { createSignal } from "solid-js";

const [unread, setUnread] = createSignal(4);

<Tabs.Root defaultValue="inbox" variant="boxed">
  <Tabs.List aria-label="${text.richListLabel}">
    <Tabs.Trigger value="inbox">
      <Bell size={16} aria-hidden="true" />
      ${text.inbox}
      <Counter value={unread()} tone="danger" size="sm" label={\`\${unread()} unread\`} />
    </Tabs.Trigger>
    <Tabs.Trigger value="releases">
      <Sparkles size={16} aria-hidden="true" />
      ${text.releases}
      <Badge variant="soft" tone="info" size="sm">${text.betaTag}</Badge>
    </Tabs.Trigger>
    <Tabs.Trigger value="billing" disabled>
      <CreditCard size={16} aria-hidden="true" />
      ${text.billing}
      <Badge variant="soft" tone="warning" size="sm">Pro</Badge>
    </Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="inbox">...</Tabs.Content>
  <Tabs.Content value="releases">${text.releasesBody}</Tabs.Content>
  <Tabs.Content value="billing">${text.billingBody}</Tabs.Content>
</Tabs.Root>`;
}

export function tabsLayoutControlledCode(locale: Locales) {
  const text = tabsCopy[locale];
  return `import { Button } from "@egcs/newui";
import { Tabs } from "@egcs/newui/navigation";
import { createSignal } from "solid-js";

const [active, setActive] = createSignal("overview");

<Tabs.Root
  value={active()}
  onValueChange={(details) => setActive(details.value)}
  activationMode="manual"
  fullWidth
  variant="underline"
>
  <Tabs.List aria-label="${text.sections}">
    <Tabs.Trigger value="overview">${text.overview}</Tabs.Trigger>
    <Tabs.Trigger value="activity">${text.activity}</Tabs.Trigger>
    <Tabs.Trigger value="settings">${text.settings}</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="overview">${text.overviewBody}</Tabs.Content>
  <Tabs.Content value="activity">${text.activityBody}</Tabs.Content>
  <Tabs.Content value="settings">${text.settingsBody}</Tabs.Content>
</Tabs.Root>`;
}
