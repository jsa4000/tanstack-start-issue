import { TanStackDevtools } from "@tanstack/react-devtools";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";

const TanStackQueryDevtools = {
  name: "Tanstack Query",
  render: <ReactQueryDevtoolsPanel />,
};

const TanStackRouterDevtools = {
  name: "Tanstack Router",
  render: <TanStackRouterDevtoolsPanel />,
};

export function Devtools() {
  return (
    <TanStackDevtools
      config={{
        position: "bottom-right",
        openHotkey: ["Control", "a"],
      }}
      plugins={[TanStackRouterDevtools, TanStackQueryDevtools]}
    />
  );
}
