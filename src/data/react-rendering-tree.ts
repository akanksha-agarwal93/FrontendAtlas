import type { ComponentNode, RenderCounts } from "@/types/react-rendering";

export const reactRenderingTree: ComponentNode = {
  id: "app",
  name: "App",
  children: [
    { id: "header", name: "Header" },
    {
      id: "counterPanel",
      name: "CounterPanel",
      children: [
        { id: "countDisplay", name: "CountDisplay" },
        { id: "incrementButton", name: "IncrementButton" },
      ],
    },
    { id: "footer", name: "Footer" },
  ],
};

export const initialRenderCounts: RenderCounts = {
  app: 1,
  header: 1,
  counterPanel: 1,
  countDisplay: 1,
  incrementButton: 1,
  footer: 1,
};
