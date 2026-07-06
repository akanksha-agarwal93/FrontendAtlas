export type ComponentId =
  | "app"
  | "header"
  | "counterPanel"
  | "countDisplay"
  | "incrementButton"
  | "footer";

export type ComponentNode = {
  id: ComponentId;
  name: string;
  children?: ComponentNode[];
};

export type RenderCounts = Record<ComponentId, number>;

export type RenderEvent = {
  id: ComponentId;
  cycle: number;
};
