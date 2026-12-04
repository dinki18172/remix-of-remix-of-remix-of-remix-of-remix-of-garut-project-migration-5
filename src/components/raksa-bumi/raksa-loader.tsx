import raksaBumiLogo from "@/assets/raksa-bumi-logo.jpg";
import { useLoadingMessage } from "@/hooks/use-loading-message";

/** Layar pemuatan hijau berlogo Raksa Bumi Garut, dipakai saat buka atau pindah halaman Raksa Bumi. */
export function RaksaLoader({ pudar = false }: { pudar?: boolean }) {
  const message = useLoadingMessage();
  return (
    <div className="rb-loader" data-pudar={pudar} role="status" aria-label="Memuat halaman Raksa Bumi Garut">
      <div className="rb-loader-ring" aria-hidden="true" />
      <img src={raksaBumiLogo} alt="" width={112} height={112} className="rb-loader-logo" decoding="async" />
      <p className="rb-loader-teks">Raksa Bumi Garut</p>
      <div className="rb-loader-bar" aria-hidden="true"><span /></div>
      <p className="relative z-10 mt-6 min-h-16 max-w-xs px-4 text-center text-sm leading-relaxed text-primary-foreground" aria-live="polite">{message.text}</p>
    </div>
  );
}