import { AppShell } from "@/components/layout/AppShell";
import { ReactRenderingSimulator } from "@/components/modules/react-rendering/ReactRenderingSimulator";

export default function ReactRenderingModulePage() {
  return (
    <AppShell>
      <ReactRenderingSimulator />
    </AppShell>
  );
}
