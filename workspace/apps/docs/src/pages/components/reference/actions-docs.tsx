import { componentSummaries } from "../../../i18n/component-summaries";
import {
  ContextMenuUsageExample,
  contextMenuExamples,
  contextMenuUsageCode,
} from "./actions-examples/context-menu";
import {
  DropdownMenuUsageExample,
  dropdownMenuExamples,
  dropdownMenuUsageCode,
} from "./actions-examples/dropdown-menu";
import { MenubarUsageExample, menubarExamples, menubarUsageCode } from "./actions-examples/menubar";
import type { ComponentDocumentation } from "./reference-types";

export const docs = {
  ContextMenu: {
    summary: componentSummaries.ContextMenu,
    usage: {
      "pt-BR":
        "Associe `ContextMenu.Trigger` à área alvo com `asChild` encaminhando as props recebidas. O menu abre no clique direito ou toque longo no mobile.",
      en: "Attach `ContextMenu.Trigger` to the target surface using `asChild` and forwarding its props. The menu opens on right-click or touch long-press.",
    },
    rows: [
      ["Root.defaultOpen", "boolean", "false"],
      ["Root.open / onOpenChange", "boolean / ({ open }) => void", "—"],
      ["Trigger.asChild", "(props) => JSX.Element", "—"],
      ["Item.value", "string", "—"],
      ["Item.icon", "JSX.Element", "—"],
      ["Item.disabled", "boolean", "false"],
      ["Item.destructive", "boolean", "false"],
      ["Item.closeOnSelect", "boolean", "true"],
      ["Item.onSelect", "() => void", "—"],
      ["Group / GroupLabel", "parts for grouped items", "—"],
      ["SubRoot / SubTrigger", "parts for nested submenus", "—"],
    ],
    code: contextMenuUsageCode,
    preview: ContextMenuUsageExample,
    examples: contextMenuExamples,
  },
  DropdownMenu: {
    summary: componentSummaries.DropdownMenu,
    usage: {
      "pt-BR":
        "Dê um `value` único a cada item e execute a ação em `onSelect`. Use `disabled` para ações indisponíveis e `destructive` para indicar ações destrutivas.",
      en: "Give each item a unique `value` and handle its action in `onSelect`. Use `disabled` for unavailable items and `destructive` to signal destructive actions.",
    },
    rows: [
      ["Root.defaultOpen", "boolean", "false"],
      ["Root.open / onOpenChange", "boolean / ({ open }) => void", "—"],
      ["Root.positioning", "PositioningOptions", "bottom-start"],
      ["Trigger.asChild", "(props) => JSX.Element", "—"],
      ["Trigger.disabled", "boolean", "false"],
      ["Item.value", "string", "—"],
      ["Item.icon", "JSX.Element", "—"],
      ["Item.disabled", "boolean", "false"],
      ["Item.destructive", "boolean", "false"],
      ["Item.closeOnSelect", "boolean", "true"],
      ["Item.onSelect", "() => void", "—"],
      ["Group / GroupLabel", "parts for grouped items", "—"],
      ["SubRoot / SubTrigger", "parts for nested submenus", "—"],
    ],
    code: dropdownMenuUsageCode,
    preview: DropdownMenuUsageExample,
    examples: dropdownMenuExamples,
  },
  Menubar: {
    summary: componentSummaries.Menubar,
    usage: {
      "pt-BR":
        "Nomeie a barra com `aria-label` e mantenha um `value` único por menu e por item. Use Tab para chegar à barra, as setas laterais para trocar de menu e Escape para fechar.",
      en: "Name the bar with `aria-label` and use a unique `value` for each menu and item. Tab into the bar, use the horizontal arrows to switch menus, and press Escape to dismiss.",
    },
    rows: [
      ["Root.aria-label", "string", "required"],
      ["Root.defaultOpen", "boolean", "false"],
      ["Root.open / onOpenChange", "boolean / ({ open }) => void", "—"],
      ["Root.defaultTriggerValue", "string", "—"],
      ["Root.triggerValue / onTriggerValueChange", "string | null / ({ value }) => void", "—"],
      ["Menu.value", "string", "required"],
      ["Trigger.disabled", "boolean", "false"],
      ["Item.value", "string", "required"],
      ["Item.icon", "JSX.Element", "—"],
      ["Item.disabled", "boolean", "false"],
      ["Item.destructive", "boolean", "false"],
      ["Item.closeOnSelect", "boolean", "true"],
      ["Item.onSelect", "() => void", "—"],
      ["SubRoot / SubTrigger / SubContent", "parts for nested submenus", "—"],
    ],
    code: menubarUsageCode,
    preview: MenubarUsageExample,
    examples: menubarExamples,
  },
} satisfies Record<string, ComponentDocumentation>;
