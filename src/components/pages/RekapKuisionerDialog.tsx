import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Printer } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface AspekPenilaian {
  no: number;
  aspek: string;
  score: number;
}

interface RekapKuisionerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: {
    semester: string;
    tahunAjaran: string;
    mataKuliah: string;
    prodi: string;
    dosen: string;
  };
}

export function RekapKuisionerDialog({ open, onOpenChange, data }: RekapKuisionerDialogProps) {
  // Data aspek penilaian sesuai screenshot
  const aspekPenilaian: AspekPenilaian[] = [
    {
      no: 1,
      aspek: "Dosen menjalankan rencana perkuliahan selama 1 semester dalam kontrak perkuliahan",
      score: 5.0
    },
    {
      no: 2,
      aspek: "Dosen menjelaskan tentang silabi / SAP pada awal perkuliahan untuk MK yang bersangkutan",
      score: 4.5
    },
    {
      no: 3,
      aspek: "Dosen menjelaskan manfaat pembelajaran MK yang bersangkutan",
      score: 4.5
    },
    {
      no: 4,
      aspek: "Dosen menunjukkan/memberikan buku ajar/handout/bahan ajar yang bersangkutan sesuai dengan kontrak perkuliahan (cetak/online)",
      score: 4.5
    },
    {
      no: 5,
      aspek: "Dosen menjelaskan sistem evaluasi MK yang bersangkutan di awal perkuliahan",
      score: 5.0
    },
    {
      no: 6,
      aspek: "Buku ajar handout / bahan ajar yang diberikan oleh dosen yang bersangkutan sesuai dengan silabi",
      score: 4.5
    },
    {
      no: 7,
      aspek: "Dosen memberikan buku referensi untuk MK yang bersangkutan",
      score: 4.5
    },
    {
      no: 8,
      aspek: "Dosen menguasai materi MK yang bersangkutan",
      score: 5.0
    },
    {
      no: 9,
      aspek: "Saat mengajar, dosen yang bersangkutan memberikan penjelasan yang mudah dimengerti",
      score: 5.0
    },
    {
      no: 10,
      aspek: "Dosen yang bersangkutan memberikan kesempatan mahasiswanya untuk bertanya",
      score: 5.0
    },
    {
      no: 11,
      aspek: "Dosen yang bersangkutan memberikan tanggapan terhadap pertanyaan yang diajukan mahasiswa",
      score: 5.0
    },
    {
      no: 12,
      aspek: "Dosen memotivasi mahasiswa untuk belajar secara mandiri",
      score: 4.5
    },
    {
      no: 13,
      aspek: "Dosen yang bersangkutan bersemangat dalam memberikan perkuliahan",
      score: 4.5
    },
    {
      no: 14,
      aspek: "Dosen bersangkutan memulai perkuliahan tepat waktu",
      score: 4.5
    },
    {
      no: 15,
      aspek: "Dosen bersangkutan mengakhiri perkuliahan tepat waktu",
      score: 4.5
    },
    {
      no: 16,
      aspek: "Dosen bersangkutan melakukan penilaian setiap tugas kuliah yang dikumpulkan mahasiswa",
      score: 5.0
    },
    {
      no: 17,
      aspek: "Dosen bersangkutan memberikan ujian yang sesuai dengan materi yang telah diberikan",
      score: 5.0
    },
    {
      no: 18,
      aspek: "Dosen bersangkutan memberikan penilaian secara obyektif terhadap ujian yang dilakukan",
      score: 4.5
    },
    {
      no: 19,
      aspek: "Perkuliahan dosen yang bersangkutan bermanfaat bagi saudara",
      score: 5.0
    },
    {
      no: 20,
      aspek: "Dosen,Tenaga Kependidikan, dan Pengelola dapat diandalkan dalam memberikan layanan bagi saudara",
      score: 2.0
    },
    {
      no: 21,
      aspek: "Dosen,Tenaga Kependidikan, dan Pengelola cepat tanggap dalam membantu dan memberikan jasa bagi saudara",
      score: 2.0
    },
    {
      no: 22,
      aspek: "Dosen,Tenaga Kependidikan, dan Pengelola meyakinkan dalam memberikan layanan bagi saudara",
      score: 2.0
    },
    {
      no: 23,
      aspek: "Dosen,Tenaga Kependidikan, dan Pengelola memberikan perhatian bagi saudara",
      score: 2.0
    },
    {
      no: 24,
      aspek: "Fasilitas kampus (sarana dan prasarana) cukup, mudah diakses, dan berkualitas bagi saudara",
      score: 2.0
    },
  ];

  // Hitung total dan rata-rata
  const totalScore = aspekPenilaian.reduce((sum, item) => sum + item.score, 0);
  const rataRataScore = (totalScore / aspekPenilaian.length).toFixed(1);

  const handleCetak = () => {
    toast.info("Mencetak rekap hasil kuisioner...");
    // Logic untuk print/download PDF
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!max-w-[1400px] sm:!max-w-[1400px] w-[98vw] max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">
            Rekap Hasil Kuisioner Mahasiswa
          </DialogTitle>
          <DialogDescription className="sr-only">
            Detail hasil rekap kuisioner mahasiswa untuk mata kuliah tertentu
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Info Section */}
          <div className="space-y-2 bg-gray-50 p-6 rounded-lg border">
            <div className="grid grid-cols-12 gap-3 text-sm">
              <div className="col-span-2 text-gray-700">Semester</div>
              <div className="col-span-10">: {data.semester}</div>
              
              <div className="col-span-2 text-gray-700">Tahun Ajaran</div>
              <div className="col-span-10">: {data.tahunAjaran}</div>
              
              <div className="col-span-2 text-gray-700">Matakuliah</div>
              <div className="col-span-10">: {data.mataKuliah}</div>
              
              <div className="col-span-2 text-gray-700">Prodi</div>
              <div className="col-span-10">: {data.prodi}</div>
              
              <div className="col-span-2 text-gray-700">Dosen</div>
              <div className="col-span-10">: {data.dosen}</div>
            </div>
          </div>

          {/* Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="text-center w-16">No</TableHead>
                  <TableHead>Aspek yang Dinilai</TableHead>
                  <TableHead className="text-center w-36">Rata-rata Score</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {aspekPenilaian.map((item) => (
                  <TableRow key={item.no}>
                    <TableCell className="text-center">{item.no}.</TableCell>
                    <TableCell className="py-3">{item.aspek}</TableCell>
                    <TableCell className="text-center">{item.score.toFixed(1)}</TableCell>
                  </TableRow>
                ))}
                <TableRow className="bg-gray-50">
                  <TableCell colSpan={2} className="text-center py-4">
                    <strong>Total</strong>
                  </TableCell>
                  <TableCell className="text-center py-4">
                    <strong>{totalScore.toFixed(1)}</strong>
                  </TableCell>
                </TableRow>
                <TableRow className="bg-gray-100">
                  <TableCell colSpan={2} className="text-center py-4">
                    <strong>Rata-rata Score</strong>
                  </TableCell>
                  <TableCell className="text-center py-4">
                    <strong>{rataRataScore}</strong>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>

          {/* Tombol Cetak */}
          <div className="flex justify-center">
            <Button 
              onClick={handleCetak}
              variant="outline"
              className="border-gray-400"
            >
              <Printer className="w-4 h-4 mr-2" />
              Cetak
            </Button>
          </div>

          {/* Keterangan */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-3">
            <p className="text-sm">
              <strong>Keterangan :</strong>
            </p>
            <p className="text-sm text-gray-700">
              Hasil rata-rata score diperoleh dari rekap hasil kuisioner yang dilakukan oleh mahasiswa yang mengikuti mata kuliah dosen yang bersangkutan.
            </p>
            <p className="text-sm text-gray-700">
              Penilaian mahasiswa dilakukan dengan memberikan nilai point pada setiap aspek yang dinilai dalam range 1-5, dimana tiap point memiliki keterangan sebagai berikut :
            </p>
            <div className="text-sm text-gray-700 space-y-1 ml-4">
              <p>1 = Sangat tidak baik/sangat rendah/tidak pernah</p>
              <p>2 = Tidak baik/rendah/jarang</p>
              <p>3 = Biasa/cukup/sedang/kadang-kadang</p>
              <p>4 = Baik/tinggi/sering</p>
              <p>5 = Sangat baik/sangat tinggi/selalu</p>
            </div>
            <p className="text-sm text-gray-700">
              Sehingga nilai minimal yang bisa didapat = 1, dan maksimal = 5.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
