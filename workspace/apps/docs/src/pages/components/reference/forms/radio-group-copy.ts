import type { Locales } from "../../../../i18n/i18n-types";

export const radioGroupCopy = {
  "pt-BR": {
    planLabel: "Plano do workspace",
    personal: "Pessoal",
    team: "Equipe",
    enterprise: "Corporativo",
    billingAriaLabel: "Ciclo de cobrança",
    billingCaption: "Ciclo de cobrança (segmentado)",
    monthly: "Mensal",
    quarterly: "Trimestral",
    yearly: "Anual",
    alignAriaLabel: "Alinhamento do texto",
    alignCaption: "Apenas ícones com texto acessível",
    alignLeft: "Alinhar à esquerda",
    alignCenter: "Centralizar",
    alignRight: "Alinhar à direita",
    orientationLabel: "Frequência de resumo (horizontal)",
    daily: "Diário",
    weekly: "Semanal",
    biweekly: "Quinzenal",
    monthlyDigest: "Mensal",
    sizesCaption: "Tamanhos",
    tonesCaption: "Tons semânticos",
    priorityLabel: "Prioridade do chamado",
    low: "Baixa",
    medium: "Média",
    high: "Alta",
    selectHigh: "Selecionar alta",
    clearSelection: "Limpar (null)",
    currentValue: "Valor atual",
    noSelection: "null (nenhuma opção)",
    deliveryLabel: "Modalidade de entrega",
    deliveryDesc: "O frete expresso inclui rastreamento em tempo real.",
    deliveryError: "Selecione uma modalidade de entrega para continuar.",
    standard: "Padrão (3 a 5 dias)",
    express: "Expresso (1 a 2 dias)",
    sameDay: "Mesmo dia (indisponível)",
    clearDelivery: "Limpar para testar erro",
    validLabel: "Válido",
    validOptionA: "Confirmado",
    validOptionB: "Revisar depois",
    disabledLabel: "Desabilitado",
    readOnlyLabel: "Somente leitura (mantém foco e envio)",
  },
  en: {
    planLabel: "Workspace plan",
    personal: "Personal",
    team: "Team",
    enterprise: "Enterprise",
    billingAriaLabel: "Billing cycle",
    billingCaption: "Billing cycle (segmented)",
    monthly: "Monthly",
    quarterly: "Quarterly",
    yearly: "Yearly",
    alignAriaLabel: "Text alignment",
    alignCaption: "Icon-only with accessible text",
    alignLeft: "Align left",
    alignCenter: "Align center",
    alignRight: "Align right",
    orientationLabel: "Digest frequency (horizontal)",
    daily: "Daily",
    weekly: "Weekly",
    biweekly: "Biweekly",
    monthlyDigest: "Monthly",
    sizesCaption: "Sizes",
    tonesCaption: "Semantic tones",
    priorityLabel: "Ticket priority",
    low: "Low",
    medium: "Medium",
    high: "High",
    selectHigh: "Select high",
    clearSelection: "Clear (null)",
    currentValue: "Current value",
    noSelection: "null (no selection)",
    deliveryLabel: "Delivery method",
    deliveryDesc: "Express shipping includes real-time tracking.",
    deliveryError: "Select a delivery method to continue.",
    standard: "Standard (3–5 days)",
    express: "Express (1–2 days)",
    sameDay: "Same day (unavailable)",
    clearDelivery: "Clear to test error",
    validLabel: "Valid",
    validOptionA: "Confirmed",
    validOptionB: "Review later",
    disabledLabel: "Disabled",
    readOnlyLabel: "Read-only (stays focusable and submits)",
  },
} as const;

export function radioGroupUsageCode(locale: Locales) {
  const text = radioGroupCopy[locale];
  return `import { RadioGroup } from "@egcs/newui/forms";

<RadioGroup.Root name="plan" defaultValue="personal">
  <RadioGroup.Label>${text.planLabel}</RadioGroup.Label>
  <RadioGroup.Item value="personal">
    <RadioGroup.ItemControl />
    <RadioGroup.ItemText>${text.personal}</RadioGroup.ItemText>
  </RadioGroup.Item>
  <RadioGroup.Item value="team">
    <RadioGroup.ItemControl />
    <RadioGroup.ItemText>${text.team}</RadioGroup.ItemText>
  </RadioGroup.Item>
  <RadioGroup.Item value="enterprise">
    <RadioGroup.ItemControl />
    <RadioGroup.ItemText>${text.enterprise}</RadioGroup.ItemText>
  </RadioGroup.Item>
</RadioGroup.Root>`;
}

export function radioGroupSegmentedCode(locale: Locales) {
  const text = radioGroupCopy[locale];
  return `import { RadioGroup } from "@egcs/newui/forms";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-solid";

<RadioGroup.Root
  aria-label="${text.billingAriaLabel}"
  variant="segmented"
  tone="primary"
  defaultValue="monthly"
>
  <RadioGroup.Item value="monthly">
    <RadioGroup.ItemControl />
    <RadioGroup.ItemText>${text.monthly}</RadioGroup.ItemText>
  </RadioGroup.Item>
  <RadioGroup.Item value="quarterly">
    <RadioGroup.ItemControl />
    <RadioGroup.ItemText>${text.quarterly}</RadioGroup.ItemText>
  </RadioGroup.Item>
  <RadioGroup.Item value="yearly">
    <RadioGroup.ItemControl />
    <RadioGroup.ItemText>${text.yearly}</RadioGroup.ItemText>
  </RadioGroup.Item>
</RadioGroup.Root>

<RadioGroup.Root
  aria-label="${text.alignAriaLabel}"
  variant="segmented"
  size="sm"
  defaultValue="left"
>
  <RadioGroup.Item value="left" aria-label="${text.alignLeft}">
    <RadioGroup.ItemControl />
    <AlignLeft class="size-4" aria-hidden="true" />
    <RadioGroup.ItemText class="sr-only">${text.alignLeft}</RadioGroup.ItemText>
  </RadioGroup.Item>
  <RadioGroup.Item value="center" aria-label="${text.alignCenter}">
    <RadioGroup.ItemControl />
    <AlignCenter class="size-4" aria-hidden="true" />
    <RadioGroup.ItemText class="sr-only">${text.alignCenter}</RadioGroup.ItemText>
  </RadioGroup.Item>
  <RadioGroup.Item value="right" aria-label="${text.alignRight}">
    <RadioGroup.ItemControl />
    <AlignRight class="size-4" aria-hidden="true" />
    <RadioGroup.ItemText class="sr-only">${text.alignRight}</RadioGroup.ItemText>
  </RadioGroup.Item>
</RadioGroup.Root>`;
}

export function radioGroupLayoutCode(locale: Locales) {
  const text = radioGroupCopy[locale];
  return `<RadioGroup.Root orientation="horizontal" defaultValue="weekly">
  <RadioGroup.Label>${text.orientationLabel}</RadioGroup.Label>
  <RadioGroup.Item value="daily"><RadioGroup.ItemControl /><RadioGroup.ItemText>${text.daily}</RadioGroup.ItemText></RadioGroup.Item>
  <RadioGroup.Item value="weekly"><RadioGroup.ItemControl /><RadioGroup.ItemText>${text.weekly}</RadioGroup.ItemText></RadioGroup.Item>
  <RadioGroup.Item value="biweekly"><RadioGroup.ItemControl /><RadioGroup.ItemText>${text.biweekly}</RadioGroup.ItemText></RadioGroup.Item>
  <RadioGroup.Item value="monthly"><RadioGroup.ItemControl /><RadioGroup.ItemText>${text.monthlyDigest}</RadioGroup.ItemText></RadioGroup.Item>
</RadioGroup.Root>

<RadioGroup.Root orientation="horizontal" size="sm" tone="primary" defaultValue="sm">
  <RadioGroup.Item value="sm"><RadioGroup.ItemControl /><RadioGroup.ItemText>sm</RadioGroup.ItemText></RadioGroup.Item>
</RadioGroup.Root>
<RadioGroup.Root orientation="horizontal" size="lg" tone="success" defaultValue="lg">
  <RadioGroup.Item value="lg"><RadioGroup.ItemControl /><RadioGroup.ItemText>lg</RadioGroup.ItemText></RadioGroup.Item>
</RadioGroup.Root>`;
}

export function radioGroupControlledCode(locale: Locales) {
  const text = radioGroupCopy[locale];
  return `const [priority, setPriority] = createSignal<string | null>("medium");

<RadioGroup.Root
  name="priority"
  orientation="horizontal"
  value={priority()}
  onValueChange={(details) => setPriority(details.value)}
>
  <RadioGroup.Label>${text.priorityLabel}</RadioGroup.Label>
  <RadioGroup.Item value="low"><RadioGroup.ItemControl /><RadioGroup.ItemText>${text.low}</RadioGroup.ItemText></RadioGroup.Item>
  <RadioGroup.Item value="medium"><RadioGroup.ItemControl /><RadioGroup.ItemText>${text.medium}</RadioGroup.ItemText></RadioGroup.Item>
  <RadioGroup.Item value="high"><RadioGroup.ItemControl /><RadioGroup.ItemText>${text.high}</RadioGroup.ItemText></RadioGroup.Item>
</RadioGroup.Root>

<Button size="sm" variant="outline" onClick={() => setPriority(null)}>
  ${text.clearSelection}
</Button>`;
}

export function radioGroupFieldCode(locale: Locales) {
  const text = radioGroupCopy[locale];
  return `import { Field, RadioGroup } from "@egcs/newui/forms";

const [delivery, setDelivery] = createSignal<string | null>("standard");

<Field.Root required invalid={delivery() === null}>
  <Field.Label asChild={(props) => <span {...props()} />}>
    ${text.deliveryLabel}
  </Field.Label>
  <RadioGroup.Root
    name="delivery"
    value={delivery()}
    onValueChange={(details) => setDelivery(details.value)}
  >
    <RadioGroup.Item value="standard">
      <RadioGroup.ItemControl />
      <RadioGroup.ItemText>${text.standard}</RadioGroup.ItemText>
    </RadioGroup.Item>
    <RadioGroup.Item value="express">
      <RadioGroup.ItemControl />
      <RadioGroup.ItemText>${text.express}</RadioGroup.ItemText>
    </RadioGroup.Item>
    <RadioGroup.Item value="same-day" disabled>
      <RadioGroup.ItemControl />
      <RadioGroup.ItemText>${text.sameDay}</RadioGroup.ItemText>
    </RadioGroup.Item>
  </RadioGroup.Root>
  <Field.Description>${text.deliveryDesc}</Field.Description>
  <Field.ErrorText>${text.deliveryError}</Field.ErrorText>
</Field.Root>

<RadioGroup.Root readOnly orientation="horizontal" defaultValue="standard">
  <RadioGroup.Label>${text.readOnlyLabel}</RadioGroup.Label>
  <RadioGroup.Item value="standard"><RadioGroup.ItemControl /><RadioGroup.ItemText>${text.standard}</RadioGroup.ItemText></RadioGroup.Item>
  <RadioGroup.Item value="express"><RadioGroup.ItemControl /><RadioGroup.ItemText>${text.express}</RadioGroup.ItemText></RadioGroup.Item>
</RadioGroup.Root>`;
}
