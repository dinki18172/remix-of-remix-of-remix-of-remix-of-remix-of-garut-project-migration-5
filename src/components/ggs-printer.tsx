import { useSyncExternalStore } from "react";
import { Bluetooth, BluetoothConnected, Loader2, Unplug } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bluetoothApi, ggsPrinter } from "@/lib/ggs-printer";

export function KoneksiPrinterGgs() {
  const state = useSyncExternalStore(ggsPrinter.subscribe, ggsPrinter.snapshot, ggsPrinter.serverSnapshot);
  return (
    <div className="space-y-2" data-testid="ggs-printer-connection">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:flex sm:flex-wrap">
        {state.name ? <>
          <span className="flex min-w-0 items-center gap-2 text-sm font-medium"><BluetoothConnected className="size-4 shrink-0" /><span className="break-all">{state.name}</span></span>
          <Button type="button" variant="outline" size="sm" disabled={state.printing} onClick={() => ggsPrinter.disconnect()}><Unplug />Putuskan</Button>
        </> : <Button type="button" variant="outline" disabled={state.connecting} onClick={() => void ggsPrinter.connect(bluetoothApi())}>
          {state.connecting ? <Loader2 className="animate-spin motion-reduce:animate-none" /> : <Bluetooth />}
          {state.connecting ? "Menghubungkan…" : "Hubungkan printer Bluetooth"}
        </Button>}
      </div>
      {state.message && <p role="status" className="text-sm text-muted-foreground">{state.message}</p>}
    </div>
  );
}