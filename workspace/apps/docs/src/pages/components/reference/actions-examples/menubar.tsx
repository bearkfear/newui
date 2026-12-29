import { Button, Menubar, Text } from "@egcs/newui";
import {
  Clock,
  Copy,
  Download,
  FilePlus2,
  FileText,
  Printer,
  Save,
  Scissors,
  Trash2,
} from "lucide-solid";
import { createSignal } from "solid-js";
import type { Locales } from "../../../../i18n/i18n-types";
import type { ComponentExampleDocumentation } from "../reference-types";
import {
  menubarControlledCode,
  menubarCopy,
  menubarIconsCode,
  menubarSubmenusCode,
} from "./menubar-copy";

export { menubarUsageCode } from "./menubar-copy";

function StatusLine(props: { label: string; action: string }) {
  return (
    <Text role="status" size="7" tone="muted" class="m-0 min-h-5">
      {props.action && `${props.label} · ${props.action}`}
    </Text>
  );
}

export function MenubarUsageExample(props: { locale: Locales }) {
  const text = () => menubarCopy[props.locale];
  const [action, setAction] = createSignal("");

  return (
    <div class="grid justify-items-center gap-3">
      <Menubar.Root aria-label={text().commands}>
        <Menubar.Menu value="file">
          <Menubar.Trigger>{text().fileMenu}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item value="new" onSelect={() => setAction(text().newDoc)}>
              {text().newDoc}
            </Menubar.Item>
            <Menubar.Item value="save" onSelect={() => setAction(text().save)}>
              {text().save}
            </Menubar.Item>
            <Menubar.Separator />
            <Menubar.Item value="print" onSelect={() => setAction(text().print)}>
              {text().print}
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="edit">
          <Menubar.Trigger>{text().editMenu}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item value="undo" onSelect={() => setAction(text().undo)}>
              {text().undo}
            </Menubar.Item>
            <Menubar.Item value="redo" onSelect={() => setAction(text().redo)}>
              {text().redo}
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="view">
          <Menubar.Trigger>{text().viewMenu}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item value="zoom-in" onSelect={() => setAction(text().zoomIn)}>
              {text().zoomIn}
            </Menubar.Item>
            <Menubar.Item value="zoom-out" onSelect={() => setAction(text().zoomOut)}>
              {text().zoomOut}
            </Menubar.Item>
            <Menubar.Separator />
            <Menubar.Item value="fullscreen" onSelect={() => setAction(text().fullScreen)}>
              {text().fullScreen}
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar.Root>
      <StatusLine label={text().result} action={action()} />
    </div>
  );
}

function MenubarIconsAndGroupsExample(props: { locale: Locales }) {
  const text = () => menubarCopy[props.locale];
  const [action, setAction] = createSignal("");

  return (
    <div class="grid justify-items-center gap-3">
      <Menubar.Root aria-label={text().commands}>
        <Menubar.Menu value="file">
          <Menubar.Trigger>{text().fileMenu}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Group>
              <Menubar.GroupLabel>{text().groupDocument}</Menubar.GroupLabel>
              <Menubar.Item
                value="new"
                icon={<FilePlus2 size={15} />}
                onSelect={() => setAction(text().newDoc)}
              >
                {text().newDoc}
              </Menubar.Item>
              <Menubar.Item
                value="save"
                icon={<Save size={15} />}
                onSelect={() => setAction(text().save)}
              >
                {text().save}
              </Menubar.Item>
              <Menubar.Item value="print" icon={<Printer size={15} />} disabled>
                {text().print}
              </Menubar.Item>
            </Menubar.Group>
            <Menubar.Separator />
            <Menubar.Group>
              <Menubar.GroupLabel>{text().groupDanger}</Menubar.GroupLabel>
              <Menubar.Item
                value="delete"
                icon={<Trash2 size={15} />}
                destructive
                onSelect={() => setAction(text().deleteDoc)}
              >
                {text().deleteDoc}
              </Menubar.Item>
            </Menubar.Group>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="edit">
          <Menubar.Trigger>{text().editMenu}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Group>
              <Menubar.GroupLabel>{text().groupClipboard}</Menubar.GroupLabel>
              <Menubar.Item
                value="cut"
                icon={<Scissors size={15} />}
                onSelect={() => setAction(text().cut)}
              >
                {text().cut}
              </Menubar.Item>
              <Menubar.Item
                value="copy"
                icon={<Copy size={15} />}
                onSelect={() => setAction(text().copy)}
              >
                {text().copy}
              </Menubar.Item>
            </Menubar.Group>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="tools">
          <Menubar.Trigger disabled>{text().toolsMenu}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item value="noop">{text().toolsMenu}</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar.Root>
      <StatusLine label={text().result} action={action()} />
    </div>
  );
}

function MenubarSubmenusExample(props: { locale: Locales }) {
  const text = () => menubarCopy[props.locale];
  const [action, setAction] = createSignal("");

  return (
    <div class="grid justify-items-center gap-3">
      <Menubar.Root aria-label={text().commands}>
        <Menubar.Menu value="file">
          <Menubar.Trigger>{text().fileMenu}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item
              value="new"
              icon={<FilePlus2 size={15} />}
              onSelect={() => setAction(text().newDoc)}
            >
              {text().newDoc}
            </Menubar.Item>
            <Menubar.SubRoot>
              <Menubar.SubTrigger icon={<Clock size={15} />}>
                {text().openRecent}
              </Menubar.SubTrigger>
              <Menubar.SubContent>
                <Menubar.Item
                  value="proposal"
                  icon={<FileText size={15} />}
                  onSelect={() => setAction(text().proposal)}
                >
                  {text().proposal}
                </Menubar.Item>
                <Menubar.Item
                  value="roadmap"
                  icon={<FileText size={15} />}
                  onSelect={() => setAction(text().roadmap)}
                >
                  {text().roadmap}
                </Menubar.Item>
              </Menubar.SubContent>
            </Menubar.SubRoot>
            <Menubar.SubRoot>
              <Menubar.SubTrigger icon={<Download size={15} />}>{text().export}</Menubar.SubTrigger>
              <Menubar.SubContent>
                <Menubar.Item value="pdf" onSelect={() => setAction(text().exportPdf)}>
                  {text().exportPdf}
                </Menubar.Item>
                <Menubar.Item value="md" onSelect={() => setAction(text().exportMarkdown)}>
                  {text().exportMarkdown}
                </Menubar.Item>
              </Menubar.SubContent>
            </Menubar.SubRoot>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="edit">
          <Menubar.Trigger>{text().editMenu}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item value="undo" onSelect={() => setAction(text().undo)}>
              {text().undo}
            </Menubar.Item>
            <Menubar.Item value="redo" onSelect={() => setAction(text().redo)}>
              {text().redo}
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar.Root>
      <StatusLine label={text().result} action={action()} />
    </div>
  );
}

function MenubarControlledExample(props: { locale: Locales }) {
  const text = () => menubarCopy[props.locale];
  const [open, setOpen] = createSignal(false);
  const [triggerValue, setTriggerValue] = createSignal<string | null>("file");
  const [action, setAction] = createSignal("");

  const openMenu = (value: string) => {
    setTriggerValue(value);
    setOpen(true);
  };

  return (
    <div class="grid justify-items-center gap-3">
      <div class="flex flex-wrap items-center justify-center gap-2">
        <Button size="sm" variant="outline" onClick={() => openMenu("file")}>
          {text().openFileBtn}
        </Button>
        <Button size="sm" variant="outline" onClick={() => openMenu("edit")}>
          {text().openEditBtn}
        </Button>
      </div>
      <Menubar.Root
        aria-label={text().commands}
        open={open()}
        onOpenChange={(details) => setOpen(details.open)}
        triggerValue={triggerValue()}
        onTriggerValueChange={(details) => setTriggerValue(details.value)}
      >
        <Menubar.Menu value="file">
          <Menubar.Trigger>{text().fileMenu}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item value="new" onSelect={() => setAction(text().newDoc)}>
              {text().newDoc}
            </Menubar.Item>
            <Menubar.Item value="save" onSelect={() => setAction(text().save)}>
              {text().save}
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="edit">
          <Menubar.Trigger>{text().editMenu}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item value="undo" onSelect={() => setAction(text().undo)}>
              {text().undo}
            </Menubar.Item>
            <Menubar.Item value="redo" onSelect={() => setAction(text().redo)}>
              {text().redo}
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar.Root>
      <Text role="status" size="7" tone="muted" class="m-0 min-h-5">
        {`${text().stateLabel}: ${open() ? `${text().openState} (${triggerValue() ?? "—"})` : text().closedState}${action() ? ` · ${action()}` : ""}`}
      </Text>
    </div>
  );
}

export const menubarExamples: readonly ComponentExampleDocumentation[] = [
  {
    id: "icons-and-groups",
    title: { "pt-BR": "Ícones, grupos e estados", en: "Icons, groups, and states" },
    description: {
      "pt-BR":
        "Combine `Group`, `GroupLabel`, `Separator`, `icon`, `disabled` e `destructive` nos painéis. Gatilhos de topo também aceitam `disabled` e são pulados na navegação por setas.",
      en: "Combine `Group`, `GroupLabel`, `Separator`, `icon`, `disabled`, and `destructive` inside panels. Top-level triggers also accept `disabled` and are skipped during arrow navigation.",
    },
    code: menubarIconsCode,
    preview: MenubarIconsAndGroupsExample,
  },
  {
    id: "submenus",
    title: { "pt-BR": "Submenus", en: "Submenus" },
    description: {
      "pt-BR":
        "Use `Menubar.SubRoot`, `Menubar.SubTrigger` e `Menubar.SubContent` dentro de um painel para criar cascatas navegáveis com ponteiro e setas laterais.",
      en: "Use `Menubar.SubRoot`, `Menubar.SubTrigger`, and `Menubar.SubContent` inside a panel for cascading menus with pointer intent and arrow-key navigation.",
    },
    code: menubarSubmenusCode,
    preview: MenubarSubmenusExample,
  },
  {
    id: "controlled",
    title: { "pt-BR": "Estado controlado", en: "Controlled state" },
    description: {
      "pt-BR":
        "Controle abertura e menu ativo com `open`, `onOpenChange`, `triggerValue` e `onTriggerValueChange`. Defina `triggerValue` ao abrir a barra programaticamente.",
      en: "Control visibility and the active top-level menu with `open`, `onOpenChange`, `triggerValue`, and `onTriggerValueChange`. Set `triggerValue` when opening the bar programmatically.",
    },
    code: menubarControlledCode,
    preview: MenubarControlledExample,
  },
];
