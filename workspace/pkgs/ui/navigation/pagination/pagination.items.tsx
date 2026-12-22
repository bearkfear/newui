import { usePaginationContext } from "@ark-ui/solid/pagination";
import { For, type JSX, Show, splitProps } from "solid-js";
import { usePaginationStyles } from "./pagination.context";
import { PaginationEllipsis, PaginationItem } from "./pagination.parts";

export type PaginationSummaryDetails = {
  page: number;
  totalPages: number;
};

export type PaginationItemsProps = Omit<JSX.HTMLAttributes<HTMLSpanElement>, "children"> & {
  /** Visible text shown when `totalPages` is zero. Defaults to `"No pages"`. */
  emptyLabel?: JSX.Element;
  /** Formats the compact summary shown below 640px. Defaults to `Page {page} of {totalPages}`. */
  formatSummary?: (details: PaginationSummaryDetails) => JSX.Element;
};

const defaultFormatSummary = ({ page, totalPages }: PaginationSummaryDetails) =>
  `Page ${page} of ${totalPages}`;

export function PaginationItems(props: PaginationItemsProps) {
  const [local, rest] = splitProps(props, ["class", "emptyLabel", "formatSummary"]);
  const api = usePaginationContext();
  const styles = usePaginationStyles();
  const summary = () =>
    (local.formatSummary ?? defaultFormatSummary)({
      page: api().page,
      totalPages: api().totalPages,
    });
  return (
    <span {...rest} class={styles().items({ class: local.class })}>
      <Show when={api().totalPages > 0} fallback={<span>{local.emptyLabel ?? "No pages"}</span>}>
        <span class={styles().pages()}>
          <For each={api().pages}>
            {(page, index) =>
              page.type === "ellipsis" ? (
                <PaginationEllipsis index={index()} />
              ) : (
                <PaginationItem type="page" value={page.value}>
                  {page.value}
                </PaginationItem>
              )
            }
          </For>
        </span>
        <span class={styles().compactSummary()}>{summary()}</span>
      </Show>
    </span>
  );
}
