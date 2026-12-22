import { Button } from "@egcs/newui/actions";
import { Field, Input, InputGroup } from "@egcs/newui/forms";
import { Search, X } from "lucide-solid";
import { createSignal, Show } from "solid-js";

export function Example(props: { locale?: "pt-BR" | "en" }) {
  const pt = () => props.locale === "pt-BR";
  const [filter, setFilter] = createSignal("newui");
  const [search, setSearch] = createSignal("");
  return (
    <div style={{ display: "grid", gap: "1rem", width: "min(100%, 26rem)" }}>
      <Field.Root>
        <Field.Label>{pt() ? "Filtrar componentes" : "Filter components"}</Field.Label>
        <InputGroup.Root size="sm">
          <InputGroup.Icon>
            <Search size={14} />
          </InputGroup.Icon>
          <Input
            type="text"
            value={filter()}
            placeholder={pt() ? "Digite para filtrar..." : "Type to filter..."}
            onInput={(event) => setFilter(event.currentTarget.value)}
          />
          <Show when={filter()}>
            <InputGroup.Action>
              <Button
                variant="ghost"
                tone="neutral"
                iconOnly
                aria-label={pt() ? "Limpar filtro" : "Clear filter"}
                onClick={() => setFilter("")}
              >
                <X size={14} />
              </Button>
            </InputGroup.Action>
          </Show>
        </InputGroup.Root>
      </Field.Root>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const query = new FormData(event.currentTarget).get("query");
          if (typeof query === "string") setSearch(query.trim());
        }}
      >
        <Field.Root>
          <Field.Label>{pt() ? "Buscar projetos" : "Find projects"}</Field.Label>
          <InputGroup.Root attached>
            <InputGroup.Icon>
              <Search size={16} />
            </InputGroup.Icon>
            <Input name="query" type="search" required />
            <InputGroup.Action>
              <Button type="submit">{pt() ? "Buscar" : "Search"}</Button>
            </InputGroup.Action>
          </InputGroup.Root>
        </Field.Root>
        <Show when={search()}>
          <p role="status">
            {pt() ? "Busca enviada" : "Search submitted"} · {search()}
          </p>
        </Show>
      </form>
    </div>
  );
}
