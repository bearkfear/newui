import { ContextMenu, DropdownMenu, Text } from "@egcs/newui";
import { Archive, Copy, Download, FolderInput, Link2, Pencil, Share2, Trash2 } from "lucide-solid";
import { createSignal } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";

const copy = {
  "pt-BR": {
    surfaceHint: "Clique com o botão direito ou mantenha pressionado aqui",
    fileCardTitle: "relatorio-q4.pdf",
    fileCardMeta: "Atualizado há 12 min · 2,4 MB",
    fileCardHint: "Botão direito no cartão ou use o botão de ações",
    actionsButton: "Ações do arquivo",
    result: "Ação selecionada",
    open: "Abrir",
    edit: "Editar",
    rename: "Renomear",
    duplicate: "Duplicar",
    archive: "Arquivar",
    delete: "Excluir",
    groupFile: "Arquivo",
    groupDanger: "Zona de risco",
    share: "Compartilhar",
    copyLink: "Copiar link",
    exportPdf: "Exportar PDF",
    moveTo: "Mover para",
    teamFolder: "Pasta da equipe",
    archiveFolder: "Arquivo morto",
    details: "Ver detalhes",
  },
  en: {
    surfaceHint: "Right-click or press and hold here",
    fileCardTitle: "q4-report.pdf",
    fileCardMeta: "Updated 12 min ago · 2.4 MB",
    fileCardHint: "Right-click the card or use the actions button",
    actionsButton: "File actions",
    result: "Selected action",
    open: "Open",
    edit: "Edit",
    rename: "Rename",
    duplicate: "Duplicate",
    archive: "Archive",
    delete: "Delete",
    groupFile: "File",
    groupDanger: "Danger zone",
    share: "Share",
    copyLink: "Copy link",
    exportPdf: "Export PDF",
    moveTo: "Move to",
    teamFolder: "Team folder",
    archiveFolder: "Archive",
    details: "View details",
  },
} as const;

function StatusLine(props: { label: string; action: string }) {
  return (
    <Text role="status" size="7" tone="muted" class="m-0 min-h-5">
      {props.action && `${props.label} · ${props.action}`}
    </Text>
  );
}

export function ContextMenuUsageExample(props: { locale: Locales }) {
  const text = () => copy[props.locale];
  const [action, setAction] = createSignal("");

  return (
    <div class="grid w-full max-w-md justify-items-start gap-3">
      <ContextMenu.Root>
        <ContextMenu.Trigger
          asChild={(triggerProps) => (
            <div
              {...triggerProps()}
              class="w-full rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground select-none"
            >
              {text().surfaceHint}
            </div>
          )}
        />
        <ContextMenu.Content>
          <ContextMenu.Item value="open" onSelect={() => setAction(text().open)}>
            {text().open}
          </ContextMenu.Item>
          <ContextMenu.Item value="rename" onSelect={() => setAction(text().rename)}>
            {text().rename}
          </ContextMenu.Item>
          <ContextMenu.Item value="duplicate" onSelect={() => setAction(text().duplicate)}>
            {text().duplicate}
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu.Root>
      <StatusLine label={text().result} action={action()} />
    </div>
  );
}

export function contextMenuUsageCode(locale: Locales) {
  const text = copy[locale];
  return `import { ContextMenu } from "@egcs/newui/actions";
import { createSignal } from "solid-js";

export function BasicContextMenu() {
  const [action, setAction] = createSignal("");

  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger
        asChild={(props) => <div {...props()}>${text.surfaceHint}</div>}
      />
      <ContextMenu.Content>
        <ContextMenu.Item value="open" onSelect={() => setAction("${text.open}")}>
          ${text.open}
        </ContextMenu.Item>
        <ContextMenu.Item value="rename" onSelect={() => setAction("${text.rename}")}>
          ${text.rename}
        </ContextMenu.Item>
        <ContextMenu.Item value="duplicate" onSelect={() => setAction("${text.duplicate}")}>
          ${text.duplicate}
        </ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
}`;
}

function ContextMenuIconsAndStatesExample(props: { locale: Locales }) {
  const text = () => copy[props.locale];
  const [action, setAction] = createSignal("");

  return (
    <div class="grid w-full max-w-md justify-items-start gap-3">
      <ContextMenu.Root>
        <ContextMenu.Trigger
          asChild={(triggerProps) => (
            <div
              {...triggerProps()}
              class="w-full rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground select-none"
            >
              {text().surfaceHint}
            </div>
          )}
        />
        <ContextMenu.Content>
          <ContextMenu.Group>
            <ContextMenu.GroupLabel>{text().groupFile}</ContextMenu.GroupLabel>
            <ContextMenu.Item
              value="edit"
              icon={<Pencil size={15} />}
              onSelect={() => setAction(text().edit)}
            >
              {text().edit}
            </ContextMenu.Item>
            <ContextMenu.Item
              value="duplicate"
              icon={<Copy size={15} />}
              onSelect={() => setAction(text().duplicate)}
            >
              {text().duplicate}
            </ContextMenu.Item>
            <ContextMenu.Item value="details" onSelect={() => setAction(text().details)}>
              {text().details}
            </ContextMenu.Item>
            <ContextMenu.Item value="archive" icon={<Archive size={15} />} disabled>
              {text().archive}
            </ContextMenu.Item>
          </ContextMenu.Group>
          <ContextMenu.Separator />
          <ContextMenu.Group>
            <ContextMenu.GroupLabel>{text().groupDanger}</ContextMenu.GroupLabel>
            <ContextMenu.Item
              value="delete"
              icon={<Trash2 size={15} />}
              destructive
              onSelect={() => setAction(text().delete)}
            >
              {text().delete}
            </ContextMenu.Item>
          </ContextMenu.Group>
        </ContextMenu.Content>
      </ContextMenu.Root>
      <StatusLine label={text().result} action={action()} />
    </div>
  );
}

function ContextMenuSubmenusExample(props: { locale: Locales }) {
  const text = () => copy[props.locale];
  const [action, setAction] = createSignal("");

  return (
    <div class="grid w-full max-w-md justify-items-start gap-3">
      <ContextMenu.Root>
        <ContextMenu.Trigger
          asChild={(triggerProps) => (
            <div
              {...triggerProps()}
              class="w-full rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground select-none"
            >
              {text().surfaceHint}
            </div>
          )}
        />
        <ContextMenu.Content>
          <ContextMenu.Item
            value="edit"
            icon={<Pencil size={15} />}
            onSelect={() => setAction(text().edit)}
          >
            {text().edit}
          </ContextMenu.Item>
          <ContextMenu.SubRoot>
            <ContextMenu.SubTrigger icon={<Share2 size={15} />}>
              {text().share}
            </ContextMenu.SubTrigger>
            <ContextMenu.Content>
              <ContextMenu.Item
                value="copy-link"
                icon={<Link2 size={15} />}
                onSelect={() => setAction(text().copyLink)}
              >
                {text().copyLink}
              </ContextMenu.Item>
              <ContextMenu.Item
                value="export-pdf"
                icon={<Download size={15} />}
                onSelect={() => setAction(text().exportPdf)}
              >
                {text().exportPdf}
              </ContextMenu.Item>
            </ContextMenu.Content>
          </ContextMenu.SubRoot>
          <ContextMenu.SubRoot>
            <ContextMenu.SubTrigger icon={<FolderInput size={15} />}>
              {text().moveTo}
            </ContextMenu.SubTrigger>
            <ContextMenu.Content>
              <ContextMenu.Item value="team" onSelect={() => setAction(text().teamFolder)}>
                {text().teamFolder}
              </ContextMenu.Item>
              <ContextMenu.Item value="archive-folder" disabled>
                {text().archiveFolder}
              </ContextMenu.Item>
            </ContextMenu.Content>
          </ContextMenu.SubRoot>
        </ContextMenu.Content>
      </ContextMenu.Root>
      <StatusLine label={text().result} action={action()} />
    </div>
  );
}

function ContextMenuCompanionExample(props: { locale: Locales }) {
  const text = () => copy[props.locale];
  const [action, setAction] = createSignal("");

  const sharedItems = () => (
    <>
      <ContextMenu.Item
        value="edit"
        icon={<Pencil size={15} />}
        onSelect={() => setAction(text().edit)}
      >
        {text().edit}
      </ContextMenu.Item>
      <ContextMenu.Item
        value="duplicate"
        icon={<Copy size={15} />}
        onSelect={() => setAction(text().duplicate)}
      >
        {text().duplicate}
      </ContextMenu.Item>
      <ContextMenu.Separator />
      <ContextMenu.Item
        value="delete"
        icon={<Trash2 size={15} />}
        destructive
        onSelect={() => setAction(text().delete)}
      >
        {text().delete}
      </ContextMenu.Item>
    </>
  );

  return (
    <div class="grid w-full max-w-md gap-3">
      <ContextMenu.Root>
        <ContextMenu.Trigger
          asChild={(triggerProps) => (
            <div
              {...triggerProps()}
              class="flex items-center justify-between gap-3 rounded-lg border border-border bg-background p-4"
            >
              <div class="grid min-w-0 gap-0.5">
                <Text as="span" size="5" class="m-0 truncate font-medium">
                  {text().fileCardTitle}
                </Text>
                <Text as="span" size="7" tone="muted" class="m-0">
                  {text().fileCardMeta}
                </Text>
              </div>
              <DropdownMenu.Root>
                <DropdownMenu.Trigger>{text().actionsButton}</DropdownMenu.Trigger>
                <DropdownMenu.Content>{sharedItems()}</DropdownMenu.Content>
              </DropdownMenu.Root>
            </div>
          )}
        />
        <ContextMenu.Content>{sharedItems()}</ContextMenu.Content>
      </ContextMenu.Root>
      <Text size="7" tone="muted" class="m-0">
        {text().fileCardHint}
      </Text>
      <StatusLine label={text().result} action={action()} />
    </div>
  );
}

export const contextMenuExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "icons-and-states",
    title: {
      "pt-BR": "Ícones, grupos e estados",
      en: "Icons, groups, and states",
    },
    description: {
      "pt-BR":
        "Organize ações com `Group`, `GroupLabel` e `Separator`. A prop `icon` alinha automaticamente linhas com e sem ícone; use `disabled` para ações indisponíveis e `destructive` para destacar ações irreversíveis.",
      en: "Organize actions with `Group`, `GroupLabel`, and `Separator`. The `icon` prop aligns rows with and without icons automatically; use `disabled` for unavailable actions and `destructive` to highlight irreversible ones.",
    },
    code: (locale) => {
      const text = copy[locale];
      return `import { ContextMenu } from "@egcs/newui/actions";
import { Archive, Copy, Pencil, Trash2 } from "lucide-solid";

<ContextMenu.Root>
  <ContextMenu.Trigger
    asChild={(props) => <div {...props()}>${text.surfaceHint}</div>}
  />
  <ContextMenu.Content>
    <ContextMenu.Group>
      <ContextMenu.GroupLabel>${text.groupFile}</ContextMenu.GroupLabel>
      <ContextMenu.Item value="edit" icon={<Pencil size={15} />}>${text.edit}</ContextMenu.Item>
      <ContextMenu.Item value="duplicate" icon={<Copy size={15} />}>${text.duplicate}</ContextMenu.Item>
      <ContextMenu.Item value="details">${text.details}</ContextMenu.Item>
      <ContextMenu.Item value="archive" icon={<Archive size={15} />} disabled>
        ${text.archive}
      </ContextMenu.Item>
    </ContextMenu.Group>
    <ContextMenu.Separator />
    <ContextMenu.Group>
      <ContextMenu.GroupLabel>${text.groupDanger}</ContextMenu.GroupLabel>
      <ContextMenu.Item value="delete" icon={<Trash2 size={15} />} destructive>
        ${text.delete}
      </ContextMenu.Item>
    </ContextMenu.Group>
  </ContextMenu.Content>
</ContextMenu.Root>`;
    },
    preview: ContextMenuIconsAndStatesExample,
  },
  {
    id: "submenus",
    title: {
      "pt-BR": "Submenus",
      en: "Submenus",
    },
    description: {
      "pt-BR":
        "Aninhe `ContextMenu.SubRoot` dentro de `ContextMenu.Content`, combinando `SubTrigger` com um novo `Content` para agrupar ações secundárias com navegação por ponteiro e setas laterais.",
      en: "Nest `ContextMenu.SubRoot` inside `ContextMenu.Content`, pairing `SubTrigger` with another `Content` to group secondary actions with pointer and arrow-key navigation.",
    },
    code: (locale) => {
      const text = copy[locale];
      return `import { ContextMenu } from "@egcs/newui/actions";
import { Download, Link2, Pencil, Share2 } from "lucide-solid";

<ContextMenu.Root>
  <ContextMenu.Trigger
    asChild={(props) => <div {...props()}>${text.surfaceHint}</div>}
  />
  <ContextMenu.Content>
    <ContextMenu.Item value="edit" icon={<Pencil size={15} />}>${text.edit}</ContextMenu.Item>
    <ContextMenu.SubRoot>
      <ContextMenu.SubTrigger icon={<Share2 size={15} />}>${text.share}</ContextMenu.SubTrigger>
      <ContextMenu.Content>
        <ContextMenu.Item value="copy-link" icon={<Link2 size={15} />}>
          ${text.copyLink}
        </ContextMenu.Item>
        <ContextMenu.Item value="export-pdf" icon={<Download size={15} />}>
          ${text.exportPdf}
        </ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.SubRoot>
  </ContextMenu.Content>
</ContextMenu.Root>`;
    },
    preview: ContextMenuSubmenusExample,
  },
  {
    id: "keyboard-alternative",
    title: {
      "pt-BR": "Alternativa por clique e teclado",
      en: "Click and keyboard alternative",
    },
    description: {
      "pt-BR":
        "Menus de contexto não ficam visíveis até o clique direito. Extraia a lista de itens e reutilize-a em um `DropdownMenu` separado para garantir acesso por clique comum e teclado.",
      en: "Context menus stay hidden until right-click. Extract the item list and reuse it inside a separate `DropdownMenu` so click and keyboard users have the same actions.",
    },
    code: (locale) => {
      const text = copy[locale];
      return `import { ContextMenu, DropdownMenu } from "@egcs/newui/actions";

function FileActions(props: { onAction: (label: string) => void }) {
  return (
    <>
      <ContextMenu.Item value="edit" onSelect={() => props.onAction("${text.edit}")}>
        ${text.edit}
      </ContextMenu.Item>
      <ContextMenu.Item value="duplicate" onSelect={() => props.onAction("${text.duplicate}")}>
        ${text.duplicate}
      </ContextMenu.Item>
      <ContextMenu.Separator />
      <ContextMenu.Item value="delete" destructive onSelect={() => props.onAction("${text.delete}")}>
        ${text.delete}
      </ContextMenu.Item>
    </>
  );
}

<ContextMenu.Root>
  <ContextMenu.Trigger
    asChild={(props) => (
      <div {...props()}>
        <span>${text.fileCardTitle}</span>
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>${text.actionsButton}</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <FileActions onAction={setAction} />
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </div>
    )}
  />
  <ContextMenu.Content>
    <FileActions onAction={setAction} />
  </ContextMenu.Content>
</ContextMenu.Root>`;
    },
    preview: ContextMenuCompanionExample,
  },
];
