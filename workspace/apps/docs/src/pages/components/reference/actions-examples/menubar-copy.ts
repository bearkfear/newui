import type { Locales } from "../../../../i18n/i18n-types";

export const menubarCopy = {
  "pt-BR": {
    commands: "Comandos do documento",
    fileMenu: "Arquivo",
    editMenu: "Editar",
    viewMenu: "Exibir",
    toolsMenu: "Ferramentas",
    newDoc: "Novo documento",
    save: "Salvar",
    print: "Imprimir",
    deleteDoc: "Excluir documento",
    undo: "Desfazer",
    redo: "Refazer",
    cut: "Recortar",
    copy: "Copiar",
    zoomIn: "Aumentar zoom",
    zoomOut: "Reduzir zoom",
    fullScreen: "Tela cheia",
    groupDocument: "Documento",
    groupDanger: "Zona de risco",
    groupClipboard: "Área de transferência",
    openRecent: "Abrir recente",
    proposal: "proposta-2026.md",
    roadmap: "roadmap-q1.md",
    export: "Exportar",
    exportPdf: "PDF",
    exportMarkdown: "Markdown",
    openFileBtn: "Abrir Arquivo",
    openEditBtn: "Abrir Editar",
    stateLabel: "Estado",
    openState: "Aberto",
    closedState: "Fechado",
    result: "Comando selecionado",
  },
  en: {
    commands: "Document commands",
    fileMenu: "File",
    editMenu: "Edit",
    viewMenu: "View",
    toolsMenu: "Tools",
    newDoc: "New document",
    save: "Save",
    print: "Print",
    deleteDoc: "Delete document",
    undo: "Undo",
    redo: "Redo",
    cut: "Cut",
    copy: "Copy",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    fullScreen: "Full screen",
    groupDocument: "Document",
    groupDanger: "Danger zone",
    groupClipboard: "Clipboard",
    openRecent: "Open recent",
    proposal: "proposal-2026.md",
    roadmap: "roadmap-q1.md",
    export: "Export",
    exportPdf: "PDF",
    exportMarkdown: "Markdown",
    openFileBtn: "Open File",
    openEditBtn: "Open Edit",
    stateLabel: "State",
    openState: "Open",
    closedState: "Closed",
    result: "Selected command",
  },
} as const;

export function menubarUsageCode(locale: Locales) {
  const text = menubarCopy[locale];
  return `import { Menubar } from "@egcs/newui/actions";
import { createSignal } from "solid-js";

export function DocumentMenubar() {
  const [action, setAction] = createSignal("");

  return (
    <Menubar.Root aria-label=${JSON.stringify(text.commands)}>
      <Menubar.Menu value="file">
        <Menubar.Trigger>${text.fileMenu}</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item value="new" onSelect={() => setAction("${text.newDoc}")}>
            ${text.newDoc}
          </Menubar.Item>
          <Menubar.Item value="save" onSelect={() => setAction("${text.save}")}>
            ${text.save}
          </Menubar.Item>
          <Menubar.Separator />
          <Menubar.Item value="print" onSelect={() => setAction("${text.print}")}>
            ${text.print}
          </Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu value="edit">
        <Menubar.Trigger>${text.editMenu}</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item value="undo" onSelect={() => setAction("${text.undo}")}>
            ${text.undo}
          </Menubar.Item>
          <Menubar.Item value="redo" onSelect={() => setAction("${text.redo}")}>
            ${text.redo}
          </Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
      <Menubar.Menu value="view">
        <Menubar.Trigger>${text.viewMenu}</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item value="zoom-in" onSelect={() => setAction("${text.zoomIn}")}>
            ${text.zoomIn}
          </Menubar.Item>
          <Menubar.Item value="zoom-out" onSelect={() => setAction("${text.zoomOut}")}>
            ${text.zoomOut}
          </Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>
  );
}`;
}

export function menubarIconsCode(locale: Locales) {
  const text = menubarCopy[locale];
  return `import { Menubar } from "@egcs/newui/actions";
import { FilePlus2, Printer, Save, Trash2 } from "lucide-solid";

<Menubar.Root aria-label=${JSON.stringify(text.commands)}>
  <Menubar.Menu value="file">
    <Menubar.Trigger>${text.fileMenu}</Menubar.Trigger>
    <Menubar.Content>
      <Menubar.Group>
        <Menubar.GroupLabel>${text.groupDocument}</Menubar.GroupLabel>
        <Menubar.Item value="new" icon={<FilePlus2 size={15} />}>${text.newDoc}</Menubar.Item>
        <Menubar.Item value="save" icon={<Save size={15} />}>${text.save}</Menubar.Item>
        <Menubar.Item value="print" icon={<Printer size={15} />} disabled>
          ${text.print}
        </Menubar.Item>
      </Menubar.Group>
      <Menubar.Separator />
      <Menubar.Group>
        <Menubar.GroupLabel>${text.groupDanger}</Menubar.GroupLabel>
        <Menubar.Item value="delete" icon={<Trash2 size={15} />} destructive>
          ${text.deleteDoc}
        </Menubar.Item>
      </Menubar.Group>
    </Menubar.Content>
  </Menubar.Menu>
  <Menubar.Menu value="tools">
    <Menubar.Trigger disabled>${text.toolsMenu}</Menubar.Trigger>
    <Menubar.Content>
      <Menubar.Item value="noop">${text.toolsMenu}</Menubar.Item>
    </Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>`;
}

export function menubarSubmenusCode(locale: Locales) {
  const text = menubarCopy[locale];
  return `import { Menubar } from "@egcs/newui/actions";
import { Clock, Download, FileText } from "lucide-solid";

<Menubar.Root aria-label=${JSON.stringify(text.commands)}>
  <Menubar.Menu value="file">
    <Menubar.Trigger>${text.fileMenu}</Menubar.Trigger>
    <Menubar.Content>
      <Menubar.SubRoot>
        <Menubar.SubTrigger icon={<Clock size={15} />}>${text.openRecent}</Menubar.SubTrigger>
        <Menubar.SubContent>
          <Menubar.Item value="proposal" icon={<FileText size={15} />}>
            ${text.proposal}
          </Menubar.Item>
          <Menubar.Item value="roadmap" icon={<FileText size={15} />}>
            ${text.roadmap}
          </Menubar.Item>
        </Menubar.SubContent>
      </Menubar.SubRoot>
      <Menubar.SubRoot>
        <Menubar.SubTrigger icon={<Download size={15} />}>${text.export}</Menubar.SubTrigger>
        <Menubar.SubContent>
          <Menubar.Item value="pdf">${text.exportPdf}</Menubar.Item>
          <Menubar.Item value="md">${text.exportMarkdown}</Menubar.Item>
        </Menubar.SubContent>
      </Menubar.SubRoot>
    </Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>`;
}

export function menubarControlledCode(locale: Locales) {
  const text = menubarCopy[locale];
  return `const [open, setOpen] = createSignal(false);
const [triggerValue, setTriggerValue] = createSignal<string | null>("file");

function openMenu(value: string) {
  setTriggerValue(value);
  setOpen(true);
}

<Menubar.Root
  aria-label=${JSON.stringify(text.commands)}
  open={open()}
  onOpenChange={(details) => setOpen(details.open)}
  triggerValue={triggerValue()}
  onTriggerValueChange={(details) => setTriggerValue(details.value)}
>
  <Menubar.Menu value="file">
    <Menubar.Trigger>${text.fileMenu}</Menubar.Trigger>
    <Menubar.Content>
      <Menubar.Item value="new">${text.newDoc}</Menubar.Item>
      <Menubar.Item value="save">${text.save}</Menubar.Item>
    </Menubar.Content>
  </Menubar.Menu>
  <Menubar.Menu value="edit">
    <Menubar.Trigger>${text.editMenu}</Menubar.Trigger>
    <Menubar.Content>
      <Menubar.Item value="undo">${text.undo}</Menubar.Item>
      <Menubar.Item value="redo">${text.redo}</Menubar.Item>
    </Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>`;
}
