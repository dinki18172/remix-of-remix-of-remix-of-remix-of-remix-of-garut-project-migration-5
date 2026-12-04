import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Download, LoaderCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { unduhCadanganSitus } from '@/lib/team-site-backup.functions';

/** One button that pulls every content table, the site design and the stored-file list into one JSON file. */
export default function TeamSiteBackup() {
  const unduh = useServerFn(unduhCadanganSitus);
  const [busy, setBusy] = useState(false);
  const [info, setInfo] = useState('');
  const [failed, setFailed] = useState(false);

  async function jalan() {
    setBusy(true);
    setFailed(false);
    setInfo('Menyiapkan cadangan lengkap…');
    try {
      const hasil = await unduh();
      const url = URL.createObjectURL(new Blob([hasil.json], { type: 'application/json' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = hasil.fileName;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30_000);
      setInfo(
        `Cadangan selesai: ${hasil.totalRows.toLocaleString('id-ID')} baris dari ${hasil.tables} kelompok data, ` +
          `${hasil.storedFiles} berkas tersimpan, desain situs ikut tersimpan.` +
          (hasil.complete ? '' : ` Perlu diperiksa: ${hasil.problems.join('; ')}`),
      );
      toast.success('Cadangan diunduh');
    } catch (e) {
      const pesan = e instanceof Error ? e.message : 'Unduhan gagal.';
      setFailed(true);
      setInfo(pesan);
      toast.error(pesan);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mt-4">
      <h2 className="text-xl font-semibold">Cadangan Situs</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
        Sekali tekan, seluruh isi website ikut terunduh: semua data backend, desain tampilan situs, dan daftar berkas
        yang tersimpan. Simpan berkasnya di tempat aman sebelum melakukan remix atau perubahan besar.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button onClick={jalan} disabled={busy}>
          {busy ? <LoaderCircle className="animate-spin" /> : <Download />}
          {busy ? 'Menyiapkan cadangan…' : 'Unduh Semua Data'}
        </Button>
        {info && (
          <p role="status" className={`text-sm ${failed ? 'text-destructive' : 'text-muted-foreground'}`}>
            {info}
          </p>
        )}
      </div>
    </section>
  );
}
