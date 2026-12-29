import type { Locales } from "../../../../i18n/i18n-types";

export const dropdownMenuCopy = {
  "pt-BR": {
    actions: "Ações do relatório",
    moreActions: "Mais ações",
    unavailable: "Indisponível",
    result: "Ação selecionada",
    edit: "Editar",
    duplicate: "Duplicar",
    archive: "Arquivar",
    delete: "Excluir",
    details: "Ver detalhes",
    groupDocument: "Documento",
    groupDanger: "Zona de risco",
    export: "Exportar",
    exportCsv: "Planilha CSV",
    exportPdf: "Documento PDF",
    share: "Compartilhar",
    copyLink: "Copiar link",
    inviteTeam: "Convidar equipe",
    toggleOpen: "Alternar menu",
    openLabel: "Aberto",
    closedLabel: "Fechado",
    stateLabel: "Estado",
    keepOpenItem: "Atualizar prévia (mantém aberto)",
    refreshed: "Prévia atualizada",
    closeAction: "Fechar relatório",
  },
  en: {
    actions: "Report actions",
    moreActions: "More actions",
    unavailable: "Unavailable",
    result: "Selected action",
    edit: "Edit",
    duplicate: "Duplicate",
    archive: "Archive",
    delete: "Delete",
    details: "View details",
    groupDocument: "Document",
    groupDanger: "Danger zone",
    export: "Export",
    exportCsv: "CSV spreadsheet",
    exportPdf: "PDF document",
    share: "Share",
    copyLink: "Copy link",
    inviteTeam: "Invite team",
    toggleOpen: "Toggle menu",
    openLabel: "Open",
    closedLabel: "Closed",
    stateLabel: "State",
    keepOpenItem: "Refresh preview (stays open)",
    refreshed: "Preview refreshed",
    closeAction: "Close report",
  },
} as const;

export function dropdownMenuUsageCode(locale: Locales) {
  const text = dropdownMenuCopy[locale];
  return `import { DropdownMenu } from "@egcs/newui/actions";
import { createSignal } from "solid-js";

export function ReportActions() {
  const [action, setAction] = createSignal("");

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>${text.actions}</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item value="duplicate" onSelect={() => setAction("${text.duplicate}")}>
          ${text.duplicate}
        </DropdownMenu.Item>
        <DropdownMenu.Item value="archive" disabled>${text.archive}</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item value="delete" destructive onSelect={() => setAction("${text.delete}")}>
          ${text.delete}
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}`;
}

export function dropdownMenuTriggersCode(locale: Locales) {
  const text = dropdownMenuCopy[locale];
  return `import { Button, DropdownMenu } from "@egcs/newui/actions";
import { ChevronDown, MoreHorizontal } from "lucide-solid";

<DropdownMenu.Root>
  <DropdownMenu.Trigger
    asChild={(props) => (
      <Button {...props()} variant="outline" size="sm" endIcon={<ChevronDown size={15} />}>
        ${text.actions}
      </Button>
    )}
  />
  <DropdownMenu.Content>
    <DropdownMenu.Item value="edit">${text.edit}</DropdownMenu.Item>
    <DropdownMenu.Item value="duplicate">${text.duplicate}</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>

<DropdownMenu.Root>
  <DropdownMenu.Trigger
    asChild={(props) => (
      <Button
        {...props()}
        variant="ghost"
        size="sm"
        iconOnly
        aria-label=${JSON.stringify(text.moreActions)}
        startIcon={<MoreHorizontal size={16} />}
      />
    )}
  />
  <DropdownMenu.Content>
    <DropdownMenu.Item value="edit">${text.edit}</DropdownMenu.Item>
    <DropdownMenu.Item value="delete" destructive>${text.delete}</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>

<DropdownMenu.Root>
  <DropdownMenu.Trigger disabled>${text.unavailable}</DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item value="edit">${text.edit}</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>`;
}

export function dropdownMenuIconsCode(locale: Locales) {
  const text = dropdownMenuCopy[locale];
  return `import { DropdownMenu } from "@egcs/newui/actions";
import { Archive, Copy, Pencil, Trash2 } from "lucide-solid";

<DropdownMenu.Root>
  <DropdownMenu.Trigger>${text.actions}</DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Group>
      <DropdownMenu.GroupLabel>${text.groupDocument}</DropdownMenu.GroupLabel>
      <DropdownMenu.Item value="edit" icon={<Pencil size={15} />}>${text.edit}</DropdownMenu.Item>
      <DropdownMenu.Item value="duplicate" icon={<Copy size={15} />}>${text.duplicate}</DropdownMenu.Item>
      <DropdownMenu.Item value="details">${text.details}</DropdownMenu.Item>
      <DropdownMenu.Item value="archive" icon={<Archive size={15} />} disabled>
        ${text.archive}
      </DropdownMenu.Item>
    </DropdownMenu.Group>
    <DropdownMenu.Separator />
    <DropdownMenu.Group>
      <DropdownMenu.GroupLabel>${text.groupDanger}</DropdownMenu.GroupLabel>
      <DropdownMenu.Item value="delete" icon={<Trash2 size={15} />} destructive>
        ${text.delete}
      </DropdownMenu.Item>
    </DropdownMenu.Group>
  </DropdownMenu.Content>
</DropdownMenu.Root>`;
}

export function dropdownMenuSubmenusCode(locale: Locales) {
  const text = dropdownMenuCopy[locale];
  return `import { DropdownMenu } from "@egcs/newui/actions";
import { Download, FileSpreadsheet, FileText, Pencil } from "lucide-solid";

<DropdownMenu.Root>
  <DropdownMenu.Trigger>${text.actions}</DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item value="edit" icon={<Pencil size={15} />}>${text.edit}</DropdownMenu.Item>
    <DropdownMenu.SubRoot>
      <DropdownMenu.SubTrigger icon={<Download size={15} />}>${text.export}</DropdownMenu.SubTrigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item value="csv" icon={<FileSpreadsheet size={15} />}>
          ${text.exportCsv}
        </DropdownMenu.Item>
        <DropdownMenu.Item value="pdf" icon={<FileText size={15} />}>
          ${text.exportPdf}
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.SubRoot>
  </DropdownMenu.Content>
</DropdownMenu.Root>`;
}

export function dropdownMenuControlledCode(locale: Locales) {
  const text = dropdownMenuCopy[locale];
  return `const [open, setOpen] = createSignal(false);

<DropdownMenu.Root
  open={open()}
  onOpenChange={(details) => setOpen(details.open)}
  positioning={{ placement: "bottom-end" }}
>
  <DropdownMenu.Trigger>${text.actions}</DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item value="refresh" closeOnSelect={false}>
      ${text.keepOpenItem}
    </DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item value="close">${text.closeAction}</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>`;
}
