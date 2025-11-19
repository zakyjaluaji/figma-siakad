import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Plus, Edit, Trash2, Eye, Calendar, User as UserIcon, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "../ui/alert";

export function PengumumanPage() {
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({
    judul: "",
    konten: "",
    kategori: "umum",
    prioritas: "normal",
  });

  // Mock data pengumuman
  const pengumumanData = [
    {
      id: 1,
      judul: "Perpanjangan Waktu Pengisian KRS Semester Genap 2024/2025",
      konten: "Diberitahukan kepada seluruh mahasiswa bahwa waktu pengisian KRS diperpanjang hingga tanggal 15 November 2025...",
      kategori: "Akademik",
      prioritas: "Penting",
      tanggal: "05 Nov 2025",
      penulis: "Admin Akademik",
      dibaca: 1234,
    },
    {
      id: 2,
      judul: "Pelaksanaan Ujian Tengah Semester (UTS)",
      konten: "UTS akan dilaksanakan pada minggu ke-8 perkuliahan. Mahasiswa diwajibkan mengikuti ujian sesuai jadwal yang telah ditentukan...",
      kategori: "Akademik",
      prioritas: "Sangat Penting",
      tanggal: "03 Nov 2025",
      penulis: "Biro Akademik",
      dibaca: 2156,
    },
    {
      id: 3,
      judul: "Penerimaan Beasiswa PPA dan BBM Tahun 2025",
      konten: "Dibuka pendaftaran beasiswa PPA dan BBM untuk mahasiswa berprestasi dan kurang mampu. Silakan mengajukan permohonan...",
      kategori: "Beasiswa",
      prioritas: "Penting",
      tanggal: "01 Nov 2025",
      penulis: "Bagian Kemahasiswaan",
      dibaca: 987,
    },
    {
      id: 4,
      judul: "Workshop Seni Lukis Kontemporer",
      konten: "Fakultas Seni Rupa mengadakan workshop seni lukis kontemporer dengan narasumber Prof. Dadang Christanto...",
      kategori: "Kegiatan",
      prioritas: "Normal",
      tanggal: "28 Okt 2025",
      penulis: "Fakultas Seni Rupa",
      dibaca: 456,
    },
    {
      id: 5,
      judul: "Libur Akademik Dies Natalis ISI Surakarta",
      konten: "Dalam rangka peringatan Dies Natalis ISI Surakarta, perkuliahan akan diliburkan pada tanggal 20-22 November 2025...",
      kategori: "Umum",
      prioritas: "Normal",
      tanggal: "25 Okt 2025",
      penulis: "Rektorat",
      dibaca: 1890,
    },
  ];

  const getPrioritasBadge = (prioritas: string) => {
    switch (prioritas) {
      case "Sangat Penting":
        return <Badge className="bg-red-500 hover:bg-red-600">Sangat Penting</Badge>;
      case "Penting":
        return <Badge className="bg-orange-500 hover:bg-orange-600">Penting</Badge>;
      case "Normal":
        return <Badge className="bg-blue-500 hover:bg-blue-600">Normal</Badge>;
      default:
        return <Badge>{prioritas}</Badge>;
    }
  };

  const getKategoriBadge = (kategori: string) => {
    const colors: any = {
      Akademik: "bg-blue-100 text-blue-700 hover:bg-blue-200",
      Beasiswa: "bg-green-100 text-green-700 hover:bg-green-200",
      Kegiatan: "bg-purple-100 text-purple-700 hover:bg-purple-200",
      Umum: "bg-gray-100 text-gray-700 hover:bg-gray-200",
    };
    return <Badge className={colors[kategori] || ""}>{kategori}</Badge>;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setOpenDialog(false);
    setFormData({ judul: "", konten: "", kategori: "umum", prioritas: "normal" });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-gray-900 mb-2">Kelola Pengumuman</h2>
          <p className="text-sm text-gray-600">
            Buat dan kelola pengumuman untuk mahasiswa dan dosen
          </p>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4" />
              Buat Pengumuman
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Buat Pengumuman Baru</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="judul">Judul Pengumuman</Label>
                <Input
                  id="judul"
                  value={formData.judul}
                  onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                  placeholder="Masukkan judul pengumuman..."
                  required
                />
              </div>

              <div>
                <Label htmlFor="konten">Konten</Label>
                <Textarea
                  id="konten"
                  value={formData.konten}
                  onChange={(e) => setFormData({ ...formData, konten: e.target.value })}
                  placeholder="Tulis konten pengumuman..."
                  rows={6}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="kategori">Kategori</Label>
                  <Select
                    value={formData.kategori}
                    onValueChange={(value) => setFormData({ ...formData, kategori: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="umum">Umum</SelectItem>
                      <SelectItem value="akademik">Akademik</SelectItem>
                      <SelectItem value="beasiswa">Beasiswa</SelectItem>
                      <SelectItem value="kegiatan">Kegiatan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="prioritas">Prioritas</Label>
                  <Select
                    value={formData.prioritas}
                    onValueChange={(value) => setFormData({ ...formData, prioritas: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="penting">Penting</SelectItem>
                      <SelectItem value="sangat-penting">Sangat Penting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setOpenDialog(false)}>
                  Batal
                </Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  Publish
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Alert for important announcements */}
      <Alert className="border-blue-200 bg-blue-50">
        <AlertCircle className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-800">
          Terdapat <span className="font-semibold">2 pengumuman penting</span> yang perlu perhatian mahasiswa
        </AlertDescription>
      </Alert>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Total Pengumuman</div>
          <div className="text-gray-900">245</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Bulan Ini</div>
          <div className="text-blue-600">23</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Prioritas Tinggi</div>
          <div className="text-red-600">8</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-gray-600 mb-1">Total Dibaca</div>
          <div className="text-green-600">12,456</div>
        </Card>
      </div>

      {/* List Pengumuman */}
      <div className="space-y-4">
        {pengumumanData.map((item) => (
          <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {getPrioritasBadge(item.prioritas)}
                    {getKategoriBadge(item.kategori)}
                  </div>
                  <h3 className="text-gray-900 mb-2">{item.judul}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{item.konten}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {item.tanggal}
                  </div>
                  <div className="flex items-center gap-1">
                    <UserIcon className="w-4 h-4" />
                    {item.penulis}
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {item.dibaca.toLocaleString()} views
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button size="sm" variant="ghost" className="h-8 px-3">
                    <Eye className="w-4 h-4 mr-1" />
                    Lihat
                  </Button>
                  <Button size="sm" variant="ghost" className="h-8 px-3">
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 px-3 text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Hapus
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">Menampilkan 1-5 dari 245 pengumuman</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            Sebelumnya
          </Button>
          <Button variant="outline" size="sm">
            Selanjutnya
          </Button>
        </div>
      </div>
    </div>
  );
}
