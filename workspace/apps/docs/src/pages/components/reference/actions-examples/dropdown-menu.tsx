import { Button, DropdownMenu, Text } from "@egcs/newui";
import {
  Archive,
  ChevronDown,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  Link2,
  MoreHorizontal,
  Pencil,
  RefreshCw,
  Share2,
  Trash2,
  Users,
} from "lucide-solid";
import { createSignal } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  dropdownMenuControlledCode,
  dropdownMenuCopy,
  dropdownMenuIconsCode,
  dropdownMenuSubmenusCode,
  dropdownMenuTriggersCode,
} from "./dropdown-menu-copy";

export { dropdownMenuUsageCode } from "./dropdown-menu-copy";

function StatusLine(props: { label: string; action: string }) {
  return (
    <Text role="status" size="7" tone="muted" class="m-0 min-h-5">
      {props.action && `${props.label} · ${props.action}`}
    </Text>
  );
}

function OutlineTrigger(props: { label: string }) {
  return (
    <DropdownMenu.Trigger
      asChild={(triggerProps) => (
        <Button {...triggerProps()} variant="outline" size="sm" endIcon={<ChevronDown size={15} />}>
          {props.label}
        </Button>
      )}
    />
  );
}

export function DropdownMenuUsageExample(props: { locale: Locales }) {
  const text = () => dropdownMenuCopy[props.locale];
  const [action, setAction] = createSignal("");

  return (
    <div class="grid justify-items-center gap-3">
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>{text().actions}</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item value="duplicate" onSelect={() => setAction(text().duplicate)}>
            {text().duplicate}
          </DropdownMenu.Item>
          <DropdownMenu.Item value="archive" disabled>
            {text().archive}
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item value="delete" destructive onSelect={() => setAction(text().delete)}>
            {text().delete}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <StatusLine label={text().result} action={action()} />
    </div>
  );
}

function DropdownMenuTriggersExample(props: { locale: Locales }) {
  const text = () => dropdownMenuCopy[props.locale];
  const [action, setAction] = createSignal("");

  return (
    <div class="grid justify-items-center gap-3">
      <div class="flex flex-wrap items-center justify-center gap-3">
        <DropdownMenu.Root>
          <OutlineTrigger label={text().actions} />
          <DropdownMenu.Content>
            <DropdownMenu.Item value="edit" onSelect={() => setAction(text().edit)}>
              {text().edit}
            </DropdownMenu.Item>
            <DropdownMenu.Item value="duplicate" onSelect={() => setAction(text().duplicate)}>
              {text().duplicate}
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>

        <DropdownMenu.Root>
          <DropdownMenu.Trigger
            asChild={(triggerProps) => (
              <Button
                {...triggerProps()}
                variant="ghost"
                size="sm"
                iconOnly
                aria-label={text().moreActions}
                startIcon={<MoreHorizontal size={16} />}
              />
            )}
          />
          <DropdownMenu.Content>
            <DropdownMenu.Item value="edit" onSelect={() => setAction(text().edit)}>
              {text().edit}
            </DropdownMenu.Item>
            <DropdownMenu.Item value="delete" destructive onSelect={() => setAction(text().delete)}>
              {text().delete}
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>

        <DropdownMenu.Root>
          <DropdownMenu.Trigger disabled>{text().unavailable}</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item value="edit">{text().edit}</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </div>
      <StatusLine label={text().result} action={action()} />
    </div>
  );
}

function DropdownMenuIconsAndGroupsExample(props: { locale: Locales }) {
  const text = () => dropdownMenuCopy[props.locale];
  const [action, setAction] = createSignal("");

  return (
    <div class="grid justify-items-center gap-3">
      <DropdownMenu.Root>
        <OutlineTrigger label={text().actions} />
        <DropdownMenu.Content>
          <DropdownMenu.Group>
            <DropdownMenu.GroupLabel>{text().groupDocument}</DropdownMenu.GroupLabel>
            <DropdownMenu.Item
              value="edit"
              icon={<Pencil size={15} />}
              onSelect={() => setAction(text().edit)}
            >
              {text().edit}
            </DropdownMenu.Item>
            <DropdownMenu.Item
              value="duplicate"
              icon={<Copy size={15} />}
              onSelect={() => setAction(text().duplicate)}
            >
              {text().duplicate}
            </DropdownMenu.Item>
            <DropdownMenu.Item value="details" onSelect={() => setAction(text().details)}>
              {text().details}
            </DropdownMenu.Item>
            <DropdownMenu.Item value="archive" icon={<Archive size={15} />} disabled>
              {text().archive}
            </DropdownMenu.Item>
          </DropdownMenu.Group>
          <DropdownMenu.Separator />
          <DropdownMenu.Group>
            <DropdownMenu.GroupLabel>{text().groupDanger}</DropdownMenu.GroupLabel>
            <DropdownMenu.Item
              value="delete"
              icon={<Trash2 size={15} />}
              destructive
              onSelect={() => setAction(text().delete)}
            >
              {text().delete}
            </DropdownMenu.Item>
          </DropdownMenu.Group>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <StatusLine label={text().result} action={action()} />
    </div>
  );
}

function DropdownMenuSubmenusExample(props: { locale: Locales }) {
  const text = () => dropdownMenuCopy[props.locale];
  const [action, setAction] = createSignal("");

  return (
    <div class="grid justify-items-center gap-3">
      <DropdownMenu.Root>
        <OutlineTrigger label={text().actions} />
        <DropdownMenu.Content>
          <DropdownMenu.Item
            value="edit"
            icon={<Pencil size={15} />}
            onSelect={() => setAction(text().edit)}
          >
            {text().edit}
          </DropdownMenu.Item>
          <DropdownMenu.SubRoot>
            <DropdownMenu.SubTrigger icon={<Download size={15} />}>
              {text().export}
            </DropdownMenu.SubTrigger>
            <DropdownMenu.Content>
              <DropdownMenu.Item
                value="csv"
                icon={<FileSpreadsheet size={15} />}
                onSelect={() => setAction(text().exportCsv)}
              >
                {text().exportCsv}
              </DropdownMenu.Item>
              <DropdownMenu.Item
                value="pdf"
                icon={<FileText size={15} />}
                onSelect={() => setAction(text().exportPdf)}
              >
                {text().exportPdf}
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.SubRoot>
          <DropdownMenu.SubRoot>
            <DropdownMenu.SubTrigger icon={<Share2 size={15} />}>
              {text().share}
            </DropdownMenu.SubTrigger>
            <DropdownMenu.Content>
              <DropdownMenu.Item
                value="copy-link"
                icon={<Link2 size={15} />}
                onSelect={() => setAction(text().copyLink)}
              >
                {text().copyLink}
              </DropdownMenu.Item>
              <DropdownMenu.Item
                value="invite"
                icon={<Users size={15} />}
                onSelect={() => setAction(text().inviteTeam)}
              >
                {text().inviteTeam}
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.SubRoot>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <StatusLine label={text().result} action={action()} />
    </div>
  );
}

function DropdownMenuControlledExample(props: { locale: Locales }) {
  const text = () => dropdownMenuCopy[props.locale];
  const [open, setOpen] = createSignal(false);
  const [action, setAction] = createSignal("");

  return (
    <div class="grid justify-items-center gap-3">
      <div class="flex flex-wrap items-center justify-center gap-3">
        <Button size="sm" variant="ghost" onClick={() => setOpen((value) => !value)}>
          {text().toggleOpen}
        </Button>
        <DropdownMenu.Root
          open={open()}
          onOpenChange={(details) => setOpen(details.open)}
          positioning={{ placement: "bottom-end" }}
        >
          <OutlineTrigger label={text().actions} />
          <DropdownMenu.Content>
            <DropdownMenu.Item
              value="refresh"
              icon={<RefreshCw size={15} />}
              closeOnSelect={false}
              onSelect={() => setAction(text().refreshed)}
            >
              {text().keepOpenItem}
            </DropdownMenu.Item>
            <DropdownMenu.Separator />
            <DropdownMenu.Item value="close" onSelect={() => setAction(text().closeAction)}>
              {text().closeAction}
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </div>
      <Text role="status" size="7" tone="muted" class="m-0 min-h-5">
        {`${text().stateLabel}: ${open() ? text().openLabel : text().closedLabel}${action() ? ` · ${action()}` : ""}`}
      </Text>
    </div>
  );
}

export const dropdownMenuExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "triggers",
    title: { "pt-BR": "Gatilhos personalizados", en: "Custom triggers" },
    description: {
      "pt-BR":
        "Use `asChild` em `DropdownMenu.Trigger` para compor um `Button` (com texto ou `iconOnly`) encaminhando todas as props. O gatilho padrão também suporta o estado `disabled`.",
      en: "Use `asChild` on `DropdownMenu.Trigger` to compose a `Button` (labeled or `iconOnly`) while forwarding all props. The default trigger also supports `disabled`.",
    },
    code: dropdownMenuTriggersCode,
    preview: DropdownMenuTriggersExample,
  },
  {
    id: "icons-and-groups",
    title: { "pt-BR": "Ícones e grupos", en: "Icons and groups" },
    description: {
      "pt-BR":
        "Agrupe ações relacionadas com `Group`, `GroupLabel` e `Separator`. Quando qualquer item informa `icon`, as linhas sem ícone mantêm o alinhamento automático da coluna.",
      en: "Group related actions with `Group`, `GroupLabel`, and `Separator`. When any item provides an `icon`, icon-free rows stay aligned automatically.",
    },
    code: dropdownMenuIconsCode,
    preview: DropdownMenuIconsAndGroupsExample,
  },
  {
    id: "submenus",
    title: { "pt-BR": "Submenus", en: "Submenus" },
    description: {
      "pt-BR":
        "Use `SubRoot`, `SubTrigger` e um `Content` aninhado para organizar ações em cascata com navegação por ponteiro e setas laterais.",
      en: "Use `SubRoot`, `SubTrigger`, and a nested `Content` to organize cascading actions with pointer intent and arrow-key navigation.",
    },
    code: dropdownMenuSubmenusCode,
    preview: DropdownMenuSubmenusExample,
  },
  {
    id: "controlled",
    title: {
      "pt-BR": "Estado controlado e permanência",
      en: "Controlled state and keep-open items",
    },
    description: {
      "pt-BR":
        "Controle a abertura com `open` e `onOpenChange`, ajuste o alinhamento via `positioning` e use `closeOnSelect={false}` quando uma ação não deve fechar o menu imediatamente.",
      en: "Control visibility with `open` and `onOpenChange`, adjust alignment via `positioning`, and set `closeOnSelect={false}` when selecting an item should keep the menu open.",
    },
    code: dropdownMenuControlledCode,
    preview: DropdownMenuControlledExample,
  },
];
