import type { Locales } from "../../../../i18n/i18n-types";

export const switchCopy = {
  "pt-BR": {
    notificationsLabel: "Ativar notificações",
    notificationsDesc: "Receba atualizações sobre seu workspace.",
    solidLabel: "Sólido (solid)",
    outlineLabel: "Contorno (outline)",
    squareLabel: "Cantos retos (rounded={false})",
    labelStart: 'Rótulo à esquerda (labelPosition="start")',
    sizesCaption: "Tamanhos",
    tonesCaption: "Tons semânticos",
    passiveCaption: "Tom passivo (desligado vs. ligado)",
    passiveLabel: 'Manutenção programada (passiveTone="danger" / tone="success")',
    controlledLabel: "Sincronização automática",
    customThumbLabel: "Modo compacto com ícone no indicador",
    toggleButton: "Alternar via botão",
    statusLabel: "Estado",
    statusOn: "ativado",
    statusOff: "desativado",
    consentLabel: "Aceito os termos de uso",
    consentError: "Ative a confirmação para continuar.",
    validLabel: "Válido",
    readOnlyLabel: "Somente leitura (mantém foco e envio)",
    disabledChecked: "Desabilitado (ligado)",
    disabledUnchecked: "Desabilitado (desligado)",
  },
  en: {
    notificationsLabel: "Enable notifications",
    notificationsDesc: "Receive updates about your workspace.",
    solidLabel: "Solid (solid)",
    outlineLabel: "Outline (outline)",
    squareLabel: "Square corners (rounded={false})",
    labelStart: 'Label before control (labelPosition="start")',
    sizesCaption: "Sizes",
    tonesCaption: "Semantic tones",
    passiveCaption: "Passive tone (off vs. on)",
    passiveLabel: 'Scheduled maintenance (passiveTone="danger" / tone="success")',
    controlledLabel: "Automatic sync",
    customThumbLabel: "Compact mode with thumb icon",
    toggleButton: "Toggle via button",
    statusLabel: "State",
    statusOn: "on",
    statusOff: "off",
    consentLabel: "I accept the terms of service",
    consentError: "Turn this switch on to continue.",
    validLabel: "Valid",
    readOnlyLabel: "Read-only (stays focusable and submits)",
    disabledChecked: "Disabled (on)",
    disabledUnchecked: "Disabled (off)",
  },
} as const;

export function switchUsageCode(locale: Locales) {
  const text = switchCopy[locale];
  return `import { Field, Switch } from "@egcs/newui/forms";

<Field.Root>
  <Switch.Root name="notifications" defaultChecked>
    <Switch.Control />
    <Switch.Label>${text.notificationsLabel}</Switch.Label>
  </Switch.Root>
  <Field.Description>${text.notificationsDesc}</Field.Description>
</Field.Root>`;
}

export function switchVariantsCode(locale: Locales) {
  const text = switchCopy[locale];
  return `<Switch.Root variant="solid" defaultChecked>
  <Switch.Control />
  <Switch.Label>${text.solidLabel}</Switch.Label>
</Switch.Root>

<Switch.Root variant="outline" defaultChecked>
  <Switch.Control />
  <Switch.Label>${text.outlineLabel}</Switch.Label>
</Switch.Root>

<Switch.Root rounded={false} defaultChecked>
  <Switch.Control />
  <Switch.Label>${text.squareLabel}</Switch.Label>
</Switch.Root>

<Switch.Root labelPosition="start" defaultChecked>
  <Switch.Control />
  <Switch.Label>${text.labelStart}</Switch.Label>
</Switch.Root>`;
}

export function switchSizesTonesCode(locale: Locales) {
  const text = switchCopy[locale];
  return `<Switch.Root size="sm" defaultChecked><Switch.Control /><Switch.Label>sm</Switch.Label></Switch.Root>
<Switch.Root size="md" defaultChecked><Switch.Control /><Switch.Label>md</Switch.Label></Switch.Root>
<Switch.Root size="lg" defaultChecked><Switch.Control /><Switch.Label>lg</Switch.Label></Switch.Root>

<Switch.Root tone="primary" defaultChecked><Switch.Control /><Switch.Label>primary</Switch.Label></Switch.Root>

<Switch.Root tone="success" passiveTone="danger">
  <Switch.Control />
  <Switch.Label>${text.passiveLabel}</Switch.Label>
</Switch.Root>`;
}

export function switchControlledCode(locale: Locales) {
  const text = switchCopy[locale];
  return `import { Check, X } from "lucide-solid";

const [enabled, setEnabled] = createSignal(true);

<Switch.Root
  checked={enabled()}
  onCheckedChange={(details) => setEnabled(details.checked)}
>
  <Switch.Control>
    <Switch.Thumb>
      {enabled() ? <Check class="size-3" aria-hidden="true" /> : <X class="size-3" aria-hidden="true" />}
    </Switch.Thumb>
  </Switch.Control>
  <Switch.Label>${text.controlledLabel}</Switch.Label>
</Switch.Root>`;
}

export function switchStatesCode(locale: Locales) {
  const text = switchCopy[locale];
  return `const [accepted, setAccepted] = createSignal(false);

<Field.Root required invalid={!accepted()}>
  <Switch.Root checked={accepted()} onCheckedChange={(d) => setAccepted(d.checked)}>
    <Switch.Control />
    <Switch.Label>${text.consentLabel}</Switch.Label>
  </Switch.Root>
  <Field.ErrorText>${text.consentError}</Field.ErrorText>
</Field.Root>

<Switch.Root valid defaultChecked><Switch.Control /><Switch.Label>${text.validLabel}</Switch.Label></Switch.Root>
<Switch.Root readOnly defaultChecked><Switch.Control /><Switch.Label>${text.readOnlyLabel}</Switch.Label></Switch.Root>
<Switch.Root disabled defaultChecked><Switch.Control /><Switch.Label>${text.disabledChecked}</Switch.Label></Switch.Root>`;
}
