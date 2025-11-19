import { Button } from "../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { ArrowLeft, ExternalLink, Eye } from "lucide-react";

interface BerkasPendaftarPageProps {
  isOpen: boolean;
  onClose: () => void;
  pendaftar?: {
    id: number;
    nama: string;
    noPendaftaran: string;
    sekolah: string;
    kotaKabupaten: string;
  };
}

export function BerkasPendaftarPage({ isOpen, onClose, pendaftar }: BerkasPendaftarPageProps) {
  // Daftar dokumen yang diperlukan untuk pendaftaran
  const dokumenList = [
    { id: 1, nama: "KTP", link: null, required: true },
    { id: 2, nama: "KK (Kartu Keluarga)", link: null, required: true },
    { id: 3, nama: "Slip Gaji", link: null, required: false },
    { id: 4, nama: "Slip Gaji Ibu", link: null, required: false },
    { id: 5, nama: "Ijazah", link: null, required: true },
    { id: 6, nama: "Transkrip Nilai", link: null, required: true },
    { id: 7, nama: "Surat Keterangan Sehat", link: null, required: true },
    { id: 8, nama: "Surat Keterangan Bebas Buta Warna", link: null, required: false },
    { id: 9, nama: "Prestasi", link: null, required: false },
    { id: 10, nama: "Rapor Semester 3", link: null, required: true },
    { id: 11, nama: "Rapor Semester 4", link: null, required: true },
    { id: 12, nama: "Rapor Semester 5", link: null, required: true },
    { id: 13, nama: "Portofolio 1", link: null, required: true },
    { id: 14, nama: "Portofolio 2", link: null, required: false },
    { id: 15, nama: "KIPK (Kartu Indonesia Pintar Kuliah)", link: null, required: false },
    { id: 16, nama: "KIP (Kartu Indonesia Pintar)", link: null, required: false },
    { id: 17, nama: "DAPUR (Data Pokok Pendidikan)", link: null, required: false },
    { id: 18, nama: "Foto Kipk", link: null, required: false },
    { id: 19, nama: "Foto Kip", link: null, required: false },
    { id: 20, nama: "Foto Dapur", link: null, required: false },
    { id: 21, nama: "Foto Meteran Listrik", link: null, required: false },
    { id: 22, nama: "Surat Pernyataan", link: null, required: false },
    { id: 23, nama: "Foto Tampak Depan Rumah", link: null, required: false },
    { id: 24, nama: "Foto Sanitasi", link: null, required: false },
    { id: 25, nama: "Foto Ruang Tamu", link: null, required: false },
    { id: 26, nama: "Foto Kamar Tidur", link: null, required: false },
  ];

  const handleViewFile = (dokumen: any) => {
    if (dokumen.link) {
      window.open(dokumen.link, '_blank');
    } else {
      alert('Berkas belum diunggah oleh pendaftar');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" hideClose>
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <DialogTitle className="text-gray-700">
                Detail Berkas Camaba
              </DialogTitle>
              <DialogDescription className="sr-only">
                Detail berkas persyaratan pendaftaran calon mahasiswa baru
              </DialogDescription>
            </div>
            <Button
              variant="default"
              size="sm"
              onClick={onClose}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Kembali
            </Button>
          </div>
        </DialogHeader>

        {/* Info Pendaftar */}
        <div className="space-y-2 pb-4 border-b">
          <div className="flex gap-2">
            <span className="text-gray-600">Nomor:</span>
            <span className="text-gray-900">{pendaftar?.noPendaftaran || "-"}</span>
          </div>
          <div className="flex gap-2">
            <span className="text-gray-600">Nama:</span>
            <span className="text-gray-900">{pendaftar?.nama || "-"}</span>
          </div>
        </div>

        {/* Tabel Dokumen */}
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="text-gray-700">Dokumen</TableHead>
                <TableHead className="text-gray-700">Status</TableHead>
                <TableHead className="text-gray-700 text-center">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dokumenList.map((dokumen) => (
                <TableRow key={dokumen.id} className="hover:bg-gray-50">
                  <TableCell className="text-gray-900">
                    {dokumen.nama}
                    {dokumen.required && (
                      <span className="text-red-500 ml-1">*</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {dokumen.link ? (
                      <span className="text-green-600 text-sm">Tersedia</span>
                    ) : (
                      <span className="text-gray-400 text-sm italic">
                        Berkas tidak ditemukan
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center">
                      {dokumen.link ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleViewFile(dokumen)}
                          className="h-8 px-3"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Lihat
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="ghost"
                          disabled
                          className="h-8 px-3 text-gray-400"
                        >
                          <ExternalLink className="h-4 w-4 mr-1" />
                          Tidak Ada
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Footer Info */}
        <div className="pt-2 text-sm text-gray-500">
          <span className="text-red-500">*</span> Dokumen wajib untuk pendaftaran
        </div>
      </DialogContent>
    </Dialog>
  );
}
