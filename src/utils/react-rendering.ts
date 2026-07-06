import type { ComponentId } from "@/types/react-rendering";

export const getRenderedComponentIds = (memoEnabled: boolean): ComponentId[] => {
  const common: ComponentId[] = [
    "app",
    "counterPanel",
    "countDisplay",
    "incrementButton",
  ];

  return memoEnabled ? common : ["app", "header", ...common.slice(1), "footer"];
};
