import { Button } from "@egcs/newui/actions";
import { Callout } from "@egcs/newui/feedback";
import { Sparkles } from "lucide-solid";
import { createSignal, For, Show } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";

const tones = ["neutral", "primary", "info", "success", "warning", "danger"] as const;

type Tone = (typeof tones)[number];

const toneDescriptions: Record<Tone, { "pt-BR": string; en: string }> = {
  neutral: {
    "pt-BR": "Nota neutra sem ênfase de status.",
    en: "Neutral note without status emphasis.",
  },
  primary: {
    "pt-BR": "Destaque para uma novidade ou recurso principal.",
    en: "Highlight for a primary update or feature.",
  },
  info: {
    "pt-BR": "Sincronização automática ativada neste projeto.",
    en: "Automatic sync is active for this project.",
  },
  success: {
    "pt-BR": "Alterações salvas com sucesso.",
    en: "Changes saved successfully.",
  },
  warning: {
    "pt-BR": "A chave de acesso expira em 3 dias.",
    en: "This access key expires in 3 days.",
  },
  danger: {
    "pt-BR": "Não foi possível conectar ao servidor.",
    en: "Could not reach the server.",
  },
};

export function CalloutExample(props: { locale: Locales }) {
  const pt = () => props.locale === "pt-BR";

  return (
    <div class="grid w-full max-w-lg">
      <Callout.Root tone="info">
        <Callout.Icon />
        <Callout.Content>
          <Callout.Title>
            {pt() ? "Sincronização automática ativa" : "Automatic sync is active"}
          </Callout.Title>
          <Callout.Description>
            {pt()
              ? "As alterações feitas neste projeto são enviadas em segundo plano."
              : "Changes made in this project are synced in the background."}
          </Callout.Description>
        </Callout.Content>
      </Callout.Root>
    </div>
  );
}

export function calloutUsageCode(locale: Locales) {
  const pt = locale === "pt-BR";
  return `import { Callout } from "@egcs/newui/feedback";

<Callout.Root tone="info">
  <Callout.Icon />
  <Callout.Content>
    <Callout.Title>${pt ? "Sincronização automática ativa" : "Automatic sync is active"}</Callout.Title>
    <Callout.Description>
      ${pt ? "As alterações feitas neste projeto são enviadas em segundo plano." : "Changes made in this project are synced in the background."}
    </Callout.Description>
  </Callout.Content>
</Callout.Root>`;
}

function CalloutSingleLineExample(props: { locale: Locales }) {
  const pt = () => props.locale === "pt-BR";
  const [softOpen, setSoftOpen] = createSignal(true);
  const [outlineOpen, setOutlineOpen] = createSignal(true);

  return (
    <div class="grid w-full max-w-lg gap-3">
      <Show
        when={softOpen()}
        fallback={
          <div>
            <Button variant="outline" size="sm" onClick={() => setSoftOpen(true)}>
              {pt() ? "Restaurar aviso soft" : "Restore soft notice"}
            </Button>
          </div>
        }
      >
        <Callout.Root tone="success" role="status">
          <Callout.Icon />
          <Callout.Content>
            <Callout.Description>
              {pt()
                ? "Administração local inicializada com sucesso."
                : "Local workspace initialized successfully."}
            </Callout.Description>
          </Callout.Content>
          <Callout.CloseButton
            aria-label={pt() ? "Fechar aviso" : "Dismiss notice"}
            onClick={() => setSoftOpen(false)}
          />
        </Callout.Root>
      </Show>

      <Show
        when={outlineOpen()}
        fallback={
          <div>
            <Button variant="outline" size="sm" onClick={() => setOutlineOpen(true)}>
              {pt() ? "Restaurar aviso outline" : "Restore outline notice"}
            </Button>
          </div>
        }
      >
        <Callout.Root variant="outline" tone="info">
          <Callout.Icon />
          <Callout.Content>
            <Callout.Description>
              {pt()
                ? "Variante outline em uma linha com botão de fechar."
                : "Single-line outline variant with a close button."}
            </Callout.Description>
          </Callout.Content>
          <Callout.CloseButton
            aria-label={pt() ? "Fechar aviso" : "Dismiss notice"}
            onClick={() => setOutlineOpen(false)}
          />
        </Callout.Root>
      </Show>
    </div>
  );
}

function CalloutVariantsExample(props: { locale: Locales }) {
  const pt = () => props.locale === "pt-BR";
  const [messageOpen, setMessageOpen] = createSignal(true);

  return (
    <div class="grid w-full max-w-lg gap-3">
      <Callout.Root variant="soft" tone="primary">
        <Callout.Icon />
        <Callout.Content>
          <Callout.Title>{pt() ? "Variante soft" : "Soft variant"}</Callout.Title>
          <Callout.Description>
            {pt()
              ? "Fundo suave no tom escolhido para avisos contextuais do dia a dia."
              : "Tinted soft surface for everyday contextual notices."}
          </Callout.Description>
        </Callout.Content>
      </Callout.Root>

      <Callout.Root variant="outline" tone="primary">
        <Callout.Icon />
        <Callout.Content>
          <Callout.Title>{pt() ? "Variante outline" : "Outline variant"}</Callout.Title>
          <Callout.Description>
            {pt()
              ? "Superfície neutra com borda colorida para menor peso visual."
              : "Neutral surface with a tinted border for lower visual weight."}
          </Callout.Description>
        </Callout.Content>
      </Callout.Root>

      <Show
        when={messageOpen()}
        fallback={
          <div>
            <Button variant="outline" size="sm" onClick={() => setMessageOpen(true)}>
              {pt() ? "Restaurar mensagem" : "Restore message"}
            </Button>
          </div>
        }
      >
        <Callout.Root variant="message" tone="primary">
          <Callout.Header>
            <Callout.Icon />
            <Callout.Content>
              <Callout.Title>{pt() ? "Variante message" : "Message variant"}</Callout.Title>
            </Callout.Content>
            <Callout.CloseButton
              aria-label={pt() ? "Fechar mensagem" : "Dismiss message"}
              onClick={() => setMessageOpen(false)}
            />
          </Callout.Header>
          <Callout.Body>
            <Callout.Description>
              {pt()
                ? "Separa cabeçalho sólido e corpo suave quando o aviso precisa de mais destaque ou conteúdo longo."
                : "Separates a solid header and soft body when a notice needs stronger emphasis or longer content."}
            </Callout.Description>
            <Callout.Actions>
              <Button size="sm">{pt() ? "Atualizar agora" : "Update now"}</Button>
            </Callout.Actions>
          </Callout.Body>
        </Callout.Root>
      </Show>
    </div>
  );
}

function CalloutTonesExample(props: { locale: Locales }) {
  return (
    <div class="grid w-full max-w-lg gap-2.5">
      <For each={tones}>
        {(tone) => (
          <Callout.Root tone={tone}>
            <Callout.Icon />
            <Callout.Content>
              <Callout.Description>
                <strong>{tone}:</strong> {toneDescriptions[tone][props.locale]}
              </Callout.Description>
            </Callout.Content>
          </Callout.Root>
        )}
      </For>
    </div>
  );
}

function CalloutCompositionExample(props: { locale: Locales }) {
  const pt = () => props.locale === "pt-BR";

  return (
    <div class="grid w-full max-w-lg gap-3">
      <Callout.Root tone="warning">
        <Callout.Icon />
        <Callout.Content>
          <Callout.Title>
            {pt() ? "Revise o compartilhamento" : "Review sharing settings"}
          </Callout.Title>
          <Callout.Description>
            {pt()
              ? "Todos os membros podem acessar este projeto. "
              : "All workspace members can access this project. "}
            <a href="#api">{pt() ? "Ver permissões" : "View permissions"}</a>
          </Callout.Description>
          <Callout.Actions>
            <Button size="sm" tone="warning">
              {pt() ? "Revisar agora" : "Review now"}
            </Button>
            <Button size="sm" variant="ghost" tone="warning">
              {pt() ? "Depois" : "Later"}
            </Button>
          </Callout.Actions>
        </Callout.Content>
      </Callout.Root>

      <Callout.Root tone="primary">
        <Callout.Icon>
          <Sparkles />
        </Callout.Icon>
        <Callout.Content>
          <Callout.Description>
            {pt()
              ? "Passe um elemento em Callout.Icon para substituir o ícone padrão do tom."
              : "Pass a child to Callout.Icon to replace the default tone icon."}
          </Callout.Description>
        </Callout.Content>
      </Callout.Root>

      <Callout.Root tone="neutral" variant="outline">
        <Callout.Content>
          <Callout.Description>
            {pt()
              ? "Omita Callout.Icon quando a mensagem funcionar melhor apenas com texto."
              : "Omit Callout.Icon when the message works better as plain text."}
          </Callout.Description>
        </Callout.Content>
      </Callout.Root>
    </div>
  );
}

export const calloutExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "single-line",
    title: {
      "pt-BR": "Uma linha e fechamento",
      en: "Single line and dismissal",
    },
    description: {
      "pt-BR":
        'Para mensagens curtas, use apenas `Callout.Description` com `Callout.CloseButton`. O estado de visibilidade pertence à aplicação; adicione `role="status"` ou `role="alert"` quando precisar de anúncio por leitor de tela.',
      en: 'For compact notices, use `Callout.Description` alone with `Callout.CloseButton`. Visibility state stays in the application; add `role="status"` or `role="alert"` when assistive announcement is needed.',
    },
    code: (locale) => {
      const pt = locale === "pt-BR";
      return `const [open, setOpen] = createSignal(true);

<Show when={open()}>
  <Callout.Root tone="success" role="status">
    <Callout.Icon />
    <Callout.Content>
      <Callout.Description>
        ${pt ? "Administração local inicializada com sucesso." : "Local workspace initialized successfully."}
      </Callout.Description>
    </Callout.Content>
    <Callout.CloseButton
      aria-label=${JSON.stringify(pt ? "Fechar aviso" : "Dismiss notice")}
      onClick={() => setOpen(false)}
    />
  </Callout.Root>
</Show>`;
    },
    preview: CalloutSingleLineExample,
  },
  {
    id: "variants",
    title: {
      "pt-BR": "Variantes",
      en: "Variants",
    },
    description: {
      "pt-BR":
        "Use `soft` (padrão) para avisos com fundo suave, `outline` para menor destaque visual e `message` com `Callout.Header` e `Callout.Body` para separar cabeçalho sólido e corpo.",
      en: "Use `soft` (default) for a tinted surface, `outline` for lower visual weight, and `message` with `Callout.Header` and `Callout.Body` for a solid header and soft body.",
    },
    code: (locale) => {
      const pt = locale === "pt-BR";
      return `<Callout.Root variant="soft" tone="primary">
  <Callout.Icon />
  <Callout.Content>
    <Callout.Title>${pt ? "Variante soft" : "Soft variant"}</Callout.Title>
    <Callout.Description>${pt ? "Fundo suave no tom escolhido." : "Tinted soft surface."}</Callout.Description>
  </Callout.Content>
</Callout.Root>

<Callout.Root variant="outline" tone="primary">
  <Callout.Icon />
  <Callout.Content>
    <Callout.Title>${pt ? "Variante outline" : "Outline variant"}</Callout.Title>
    <Callout.Description>${pt ? "Superfície neutra com borda colorida." : "Neutral surface with a tinted border."}</Callout.Description>
  </Callout.Content>
</Callout.Root>

<Callout.Root variant="message" tone="primary">
  <Callout.Header>
    <Callout.Icon />
    <Callout.Content>
      <Callout.Title>${pt ? "Variante message" : "Message variant"}</Callout.Title>
    </Callout.Content>
    <Callout.CloseButton onClick={dismiss} />
  </Callout.Header>
  <Callout.Body>
    <Callout.Description>${pt ? "Cabeçalho sólido e corpo suave." : "Solid header and soft body."}</Callout.Description>
    <Callout.Actions>
      <Button size="sm">${pt ? "Atualizar agora" : "Update now"}</Button>
    </Callout.Actions>
  </Callout.Body>
</Callout.Root>`;
    },
    preview: CalloutVariantsExample,
  },
  {
    id: "tones",
    title: {
      "pt-BR": "Tons",
      en: "Tones",
    },
    description: {
      "pt-BR":
        "Os seis tons (`neutral`, `primary`, `info`, `success`, `warning` e `danger`) ajustam superfície, borda, texto e ícone padrão automaticamente.",
      en: "All six tones (`neutral`, `primary`, `info`, `success`, `warning`, and `danger`) automatically align surface, border, text, and default icon.",
    },
    code: (locale) =>
      tones
        .map(
          (tone) =>
            `<Callout.Root tone="${tone}">\n  <Callout.Icon />\n  <Callout.Content>\n    <Callout.Description>${toneDescriptions[tone][locale]}</Callout.Description>\n  </Callout.Content>\n</Callout.Root>`,
        )
        .join("\n\n"),
    preview: CalloutTonesExample,
  },
  {
    id: "composition",
    title: {
      "pt-BR": "Ações, links e ícones",
      en: "Actions, links, and icons",
    },
    description: {
      "pt-BR":
        "Combine links nativos em `Callout.Description`, botões em `Callout.Actions`, ícones personalizados dentro de `Callout.Icon` ou omita o ícone por completo.",
      en: "Combine native links inside `Callout.Description`, buttons in `Callout.Actions`, custom icons inside `Callout.Icon`, or omit the icon altogether.",
    },
    code: (locale) => {
      const pt = locale === "pt-BR";
      return `import { Sparkles } from "lucide-solid";

<Callout.Root tone="warning">
  <Callout.Icon />
  <Callout.Content>
    <Callout.Title>${pt ? "Revise o compartilhamento" : "Review sharing settings"}</Callout.Title>
    <Callout.Description>
      ${pt ? "Todos os membros podem acessar este projeto. " : "All workspace members can access this project. "}
      <a href="#permissions">${pt ? "Ver permissões" : "View permissions"}</a>
    </Callout.Description>
    <Callout.Actions>
      <Button size="sm" tone="warning">${pt ? "Revisar agora" : "Review now"}</Button>
      <Button size="sm" variant="ghost" tone="warning">${pt ? "Depois" : "Later"}</Button>
    </Callout.Actions>
  </Callout.Content>
</Callout.Root>

<Callout.Root tone="primary">
  <Callout.Icon>
    <Sparkles />
  </Callout.Icon>
  <Callout.Content>
    <Callout.Description>${pt ? "Ícone personalizado." : "Custom icon."}</Callout.Description>
  </Callout.Content>
</Callout.Root>

<Callout.Root tone="neutral" variant="outline">
  <Callout.Content>
    <Callout.Description>${pt ? "Sem ícone." : "Without an icon."}</Callout.Description>
  </Callout.Content>
</Callout.Root>`;
    },
    preview: CalloutCompositionExample,
  },
];
