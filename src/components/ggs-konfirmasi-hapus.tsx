// Every delete in GGS admin asks first; nothing is removed on the first tap.
import type { ReactNode } from "react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export function KonfirmasiHapus({ judul, keterangan, tombol = "Ya, hapus", onHapus, children }: { judul: string; keterangan: string; tombol?: string; onHapus: () => void; children: ReactNode }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent className="bg-white">
        <AlertDialogHeader><AlertDialogTitle>{judul}</AlertDialogTitle><AlertDialogDescription>{keterangan}</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>Batal</AlertDialogCancel><AlertDialogAction onClick={onHapus} className="bg-red-700 text-white hover:bg-red-800">{tombol}</AlertDialogAction></AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
