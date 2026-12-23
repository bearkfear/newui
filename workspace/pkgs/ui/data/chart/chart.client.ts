import { createSignal, type JSX, onCleanup, onMount } from "solid-js";

export function useClientPlot<Props>(load: () => Promise<(props: Props) => JSX.Element>) {
  const [plot, setPlot] = createSignal<(props: Props) => JSX.Element>();
  onMount(() => {
    let active = true;
    onCleanup(() => {
      active = false;
    });
    void load().then((component) => {
      if (active) setPlot(() => component);
    });
  });
  return plot;
}
