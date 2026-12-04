import { useEffect, useState } from "react";

/** Layar pembuka bermerek, tampil sekali per sesi lalu memudar. */
export function PembukaRaksa({ logo }: { logo: string }) {
  const [tahap, setTahap] = useState<"tampil" | "pudar" | "selesai">("tampil");

  useEffect(() => {
    if (sessionStorage.getItem("rb-pembuka") === "1") {
      setTahap("selesai");
      return;
    }
    const cepat = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t1 = window.setTimeout(() => setTahap("pudar"), cepat ? 300 : 2200);
    const t2 = window.setTimeout(() => {
      setTahap("selesai");
      sessionStorage.setItem("rb-pembuka", "1");
    }, cepat ? 500 : 2800);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (tahap === "selesai") return null;
  return (
    <div className="rb-intro" data-pudar={tahap === "pudar"} aria-hidden="true">
      <div className="rb-intro-ring" />
      <img src={logo} alt="" width={160} height={160} className="rb-intro-logo" />
      <p className="rb-intro-teks">Ngajaga Lembur · Ngaraksa Bumi</p>
      <div className="rb-intro-bar"><span /></div>
    </div>
  );
}
