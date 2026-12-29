import type { Locales } from "../../../../i18n/i18n-types";

export const checkboxSizes = ["sm", "md", "lg"] as const;
export const checkboxTones = [
  "neutral",
  "primary",
  "info",
  "success",
  "warning",
  "danger",
] as const;

export const checkboxCopy = {
  "pt-BR": {
    termsLabel: "Aceito os termos de uso",
    termsDescription: "Obrigatório para criar uma conta.",
    selectAll: "Selecionar todas as notificações",
    email: "Avisos por e-mail",
    push: "Notificações no navegador",
    weekly: "Resumo semanal",
    sizeLabels: { sm: "Pequeno (sm)", md: "Médio (md)", lg: "Grande (lg)" },
    disabledUnchecked: "Desabilitado",
    disabledChecked: "Desabilitado marcado",
    readOnly: "Somente leitura (continua no envio)",
    valid: "Confirmado (valid)",
    invalidLabel: "Aceito a política de privacidade",
    invalidError: "Confirme a política de privacidade para continuar.",
  },
  en: {
    termsLabel: "I accept the terms of use",
    termsDescription: "Required to create an account.",
    selectAll: "Select all notifications",
    email: "Email alerts",
    push: "Browser notifications",
    weekly: "Weekly digest",
    sizeLabels: { sm: "Small (sm)", md: "Medium (md)", lg: "Large (lg)" },
    disabledUnchecked: "Disabled",
    disabledChecked: "Disabled checked",
    readOnly: "Read-only (still submitted)",
    valid: "Confirmed (valid)",
    invalidLabel: "I accept the privacy policy",
    invalidError: "Please accept the privacy policy to continue.",
  },
} as const;

export function checkboxUsageCode(locale: Locales) {
  const text = checkboxCopy[locale];
  return `import { Checkbox, Field } from "@egcs/newui/forms";

<Field.Root required>
  <Checkbox.Root name="terms" value="accepted">
    <Checkbox.Control />
    <Checkbox.Label>${text.termsLabel}</Checkbox.Label>
  </Checkbox.Root>
  <Field.Description>${text.termsDescription}</Field.Description>
</Field.Root>`;
}

export function checkboxIndeterminateCode(locale: Locales) {
  const text = checkboxCopy[locale];
  return `import { Checkbox } from "@egcs/newui/forms";
import { createSignal } from "solid-js";

const [selected, setSelected] = createSignal(["email"]);
const items = ["email", "push", "weekly"] as const;

const parentState = () => {
  if (selected().length === 0) return false;
  if (selected().length === items.length) return true;
  return "indeterminate" as const;
};

<Checkbox.Root
  checked={parentState()}
  onCheckedChange={(details) => setSelected(details.checked === true ? [...items] : [])}
>
  <Checkbox.Control />
  <Checkbox.Label>${text.selectAll}</Checkbox.Label>
</Checkbox.Root>`;
}

export function checkboxSizesCode(locale: Locales) {
  const text = checkboxCopy[locale];
  return checkboxSizes
    .map(
      (size) =>
        `<Checkbox.Root size="${size}" defaultChecked>\n  <Checkbox.Control />\n  <Checkbox.Label>${text.sizeLabels[size]}</Checkbox.Label>\n</Checkbox.Root>`,
    )
    .join("\n\n");
}

export function checkboxTonesCode() {
  return checkboxTones
    .map(
      (tone) =>
        `<Checkbox.Root tone="${tone}" defaultChecked>\n  <Checkbox.Control />\n  <Checkbox.Label>${tone}</Checkbox.Label>\n</Checkbox.Root>`,
    )
    .join("\n\n");
}

export function checkboxStatesCode(locale: Locales) {
  const text = checkboxCopy[locale];
  return `<Checkbox.Root disabled>
  <Checkbox.Control />
  <Checkbox.Label>${text.disabledUnchecked}</Checkbox.Label>
</Checkbox.Root>

<Checkbox.Root disabled defaultChecked>
  <Checkbox.Control />
  <Checkbox.Label>${text.disabledChecked}</Checkbox.Label>
</Checkbox.Root>

<Checkbox.Root readOnly defaultChecked>
  <Checkbox.Control />
  <Checkbox.Label>${text.readOnly}</Checkbox.Label>
</Checkbox.Root>

<Checkbox.Root valid defaultChecked>
  <Checkbox.Control />
  <Checkbox.Label>${text.valid}</Checkbox.Label>
</Checkbox.Root>

<Field.Root invalid>
  <Checkbox.Root>
    <Checkbox.Control />
    <Checkbox.Label>${text.invalidLabel}</Checkbox.Label>
  </Checkbox.Root>
  <Field.ErrorText>${text.invalidError}</Field.ErrorText>
</Field.Root>`;
}
